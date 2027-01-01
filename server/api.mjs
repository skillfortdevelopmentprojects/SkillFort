import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { promisify } from 'node:util';
import { finishGoogle, googleSettings, startGoogle } from './google.mjs';
import { canMail, sendResetLink } from './mail.mjs';

/*
 * Accounts and orders. Passwords are stored as salted scrypt hashes, sessions live in a cookie that page scripts cannot
 * read, and fees always come from fees.json, never from the browser.
 */
const DAY = 86_400_000;
const SESSION = 30 * DAY;
/** Without "Remember me" the cookie goes when the browser closes, and the session ends after a day at the latest. */
const SHORT_SESSION = DAY;
const RESET_MINUTES = 30;
const COOKIE = 'skillfort_session';
const GOOGLE_COOKIE = 'skillfort_google';
/** Matches no password. Checking it takes as long as checking a real one. */
const NO_PASSWORD = `${'0'.repeat(32)}:${'0'.repeat(128)}`;
const FEES = resolve(process.env.FEES_FILE ?? 'src/data/fees.json');

const hash = promisify(scrypt);
const digest = (token) => createHash('sha256').update(token).digest('hex');

class Refusal extends Error {
  constructor(status, message, field) {
    super(message);
    Object.assign(this, { status, field });
  }
}

async function hashPassword(password, salt = randomBytes(16)) {
  return `${salt.toString('hex')}:${(await hash(password, salt, 64)).toString('hex')}`;
}

async function isPassword(password, stored) {
  const [salt, key] = stored.split(':').map((part) => Buffer.from(part, 'hex'));
  return timingSafeEqual(await hash(password, salt, 64), key);
}

function openDatabase(file) {
  if (file !== ':memory:') mkdirSync(dirname(resolve(file)), { recursive: true });
  // Waits for another process that is using the file, instead of failing at once.
  const db = new DatabaseSync(file, { timeout: 5000 });
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, phone TEXT NOT NULL, password TEXT NOT NULL, created INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), total INTEGER NOT NULL, status TEXT NOT NULL, created INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS order_items (
      order_id INTEGER NOT NULL REFERENCES orders(id), user_id INTEGER NOT NULL, course TEXT NOT NULL, price INTEGER NOT NULL, original INTEGER NOT NULL,
      UNIQUE (user_id, course)
    );
    CREATE TABLE IF NOT EXISTS resets (
      token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires INTEGER NOT NULL
    );
  `);
  // Databases from before Google sign-in and password resets lack these columns.
  const columns = db.prepare('PRAGMA table_info(users)').all().map(({ name }) => name);
  if (!columns.includes('google')) db.exec('ALTER TABLE users ADD COLUMN google TEXT');
  if (!columns.includes('verified')) db.exec('ALTER TABLE users ADD COLUMN verified INTEGER NOT NULL DEFAULT 0');
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS users_google ON users (google)');
  return db;
}

/** Counts attempts in memory, so passwords cannot be guessed at speed. */
function limiter(max, span) {
  const seen = new Map();
  return {
    check(key) {
      const now = Date.now();
      if (seen.size > 5000) for (const [old, { until }] of seen) if (until < now) seen.delete(old);
      const entry = seen.get(key);
      if (entry && entry.until > now && entry.count >= max) throw new Refusal(429, 'Too many attempts. Wait a few minutes and try again.');
    },
    add(key) {
      const now = Date.now();
      const entry = seen.get(key);
      if (entry && entry.until > now) entry.count += 1;
      else seen.set(key, { count: 1, until: now + span });
    },
    clear: (key) => seen.delete(key),
  };
}

async function readJson(request) {
  // Browsers cannot send this type from another site without asking first, which blocks forged requests.
  if (!request.headers['content-type']?.startsWith('application/json')) throw new Refusal(415, 'Send JSON.');
  let text = '';
  for await (const chunk of request) {
    text += chunk;
    if (text.length > 10_000) throw new Refusal(413, 'That is too much data.');
  }
  try {
    const body = JSON.parse(text);
    if (body && typeof body === 'object') return body;
  } catch {
    // Falls through to the refusal below.
  }
  throw new Refusal(400, 'That request could not be read.');
}

const textOf = (value) => (typeof value === 'string' ? value.trim() : '');

function phoneFrom(value) {
  const phone = textOf(value);
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13 || phone.length > 30) throw new Refusal(400, 'Enter a mobile number with at least 10 digits.', 'phone');
  return phone;
}

function passwordFrom(value) {
  const password = typeof value === 'string' ? value : '';
  if (password.length < 8 || password.length > 200) throw new Refusal(400, 'Use a password with at least 8 characters.', 'password');
  return password;
}

/** With `printLinks`, reset links go to the terminal when no email is set up. Only for your own computer. */
export function createApi({ database = process.env.DATABASE_FILE ?? '.data/skillfort.db', printLinks = false } = {}) {
  const db = openDatabase(database);
  const logins = limiter(8, 15 * 60_000);
  const signUps = limiter(20, 60 * 60_000);
  const resetsByEmail = limiter(4, 60 * 60_000);
  const resetsByAddress = limiter(20, 60 * 60_000);
  const behindProxy = process.env.TRUST_PROXY === '1';
  const siteOrigins = (process.env.SITE_ORIGIN ?? '').split(',').filter(Boolean).map((origin) => new URL(origin.trim()).origin);
  const siteHosts = siteOrigins.map((origin) => new URL(origin).host);

  const publicUser = ({ id, name, email, phone }) => ({ id, name, email, phone });
  const addressOf = (request) => (behindProxy && request.headers['x-forwarded-for']?.split(',').at(-1).trim()) || request.socket.remoteAddress;
  const cookieOf = (request, name) => request.headers.cookie?.split(/;\s*/).find((pair) => pair.startsWith(`${name}=`))?.slice(name.length + 1);
  const tokenOf = (request) => cookieOf(request, COOKIE);

  function userOf(request) {
    const token = tokenOf(request);
    return token && db.prepare('SELECT users.* FROM sessions JOIN users ON users.id = user_id WHERE token = ? AND expires > ?').get(digest(token), Date.now());
  }

  /** Links in emails and for Google use the site's own address. The Host header is only trusted on your own computer, because anyone can write it. */
  function originOf(request) {
    const { host = '' } = request.headers;
    const own = siteOrigins.find((origin) => new URL(origin).host === host) ?? siteOrigins[0];
    return own ?? (/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) ? `http://${host}` : null);
  }

  /** What this server is set up for, so the page only offers what works. */
  const optionsOf = (request) => {
    const origin = originOf(request);
    return { google: Boolean(origin && googleSettings()), resets: origin && canMail() ? 'email' : origin && printLinks ? 'terminal' : null };
  };

  /** Without `seconds` the cookie lasts until the browser closes. */
  function setCookie(request, response, name, value, seconds) {
    const secure = request.socket.encrypted || (behindProxy && request.headers['x-forwarded-proto'] === 'https');
    response.appendHeader('Set-Cookie', `${name}=${value}; Path=/; HttpOnly; SameSite=Lax${seconds === undefined ? '' : `; Max-Age=${seconds}`}${secure ? '; Secure' : ''}`);
  }

  function startSession(request, response, user, remember = true) {
    const token = randomBytes(32).toString('base64url');
    db.prepare('DELETE FROM sessions WHERE expires < ?').run(Date.now());
    db.prepare('INSERT INTO sessions VALUES (?, ?, ?)').run(digest(token), user.id, Date.now() + (remember ? SESSION : SHORT_SESSION));
    setCookie(request, response, COOKIE, token, remember ? SESSION / 1000 : undefined);
    return { user: publicUser(user) };
  }

  /** The account for a Google sign-in: the one linked before, the one with the same email, or a new one. */
  function googleUser({ sub, email, name }) {
    const linked = db.prepare('SELECT * FROM users WHERE google = ?').get(sub);
    if (linked) return linked;
    const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (existing?.google) throw new Error('This email belongs to an account with another Google sign-in.');
    if (existing) {
      // Nobody had proved that this email was theirs. Google just did, so a password or session from someone else must not stay.
      if (!existing.verified) {
        db.prepare('DELETE FROM sessions WHERE user_id = ?').run(existing.id);
        db.prepare("UPDATE users SET password = '' WHERE id = ?").run(existing.id);
      }
      db.prepare('UPDATE users SET google = ?, verified = 1 WHERE id = ?').run(sub, existing.id);
      return existing;
    }
    const { lastInsertRowid } = db.prepare("INSERT INTO users (name, email, phone, password, created, google, verified) VALUES (?, ?, '', '', ?, ?, 1)").run(name, email, Date.now(), sub);
    return { id: Number(lastInsertRowid), name, email, phone: '' };
  }

  function ordersOf(user, id) {
    const orders = db.prepare(`SELECT id, total, status, created FROM orders WHERE user_id = ? ${id ? 'AND id = ?' : ''} ORDER BY id DESC`).all(...(id ? [user.id, id] : [user.id]));
    return orders.map((order) => ({ ...order, items: db.prepare('SELECT course, price, original FROM order_items WHERE order_id = ?').all(order.id) }));
  }

  const routes = {
    'GET /me': (request) => ({ user: publicUserOrNull(userOf(request)), options: optionsOf(request) }),

    'POST /register': async (request, response) => {
      const body = await readJson(request);
      const [name, email] = [textOf(body.name), textOf(body.email).toLowerCase()];
      if (name.length < 2 || name.length > 100) throw new Refusal(400, 'Enter your name.', 'name');
      const phone = phoneFrom(body.phone);
      if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 200) throw new Refusal(400, 'Enter an email address, such as name@example.com.', 'email');
      const password = passwordFrom(body.password);
      const address = addressOf(request);
      signUps.check(address);
      signUps.add(address);
      const secret = await hashPassword(password);
      const { changes, lastInsertRowid } = db.prepare('INSERT OR IGNORE INTO users (name, email, phone, password, created) VALUES (?, ?, ?, ?, ?)').run(name, email, phone, secret, Date.now());
      if (!changes) throw new Refusal(409, 'There is already an account with this email. Sign in instead.', 'email');
      return startSession(request, response, { id: Number(lastInsertRowid), name, email, phone });
    },

    'POST /login': async (request, response) => {
      const body = await readJson(request);
      const email = textOf(body.email).toLowerCase();
      const key = `${addressOf(request)} ${email}`;
      logins.check(key);
      // Counted before the slow password check, so many guesses at once do not slip through.
      logins.add(key);
      const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
      // An unknown email takes just as long, so the reply time does not reveal who has an account.
      const isRight = await isPassword(typeof body.password === 'string' ? body.password.slice(0, 200) : '', user?.password || NO_PASSWORD);
      if (!user || !isRight) throw new Refusal(401, 'That email and password do not match.');
      logins.clear(key);
      return startSession(request, response, user, body.remember !== false);
    },

    'POST /forgot': async (request) => {
      const email = textOf((await readJson(request)).email).toLowerCase();
      const { resets } = optionsOf(request);
      if (!resets) throw new Refusal(503, 'Password reset by email is not set up yet. Contact your campus.');
      if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 200) throw new Refusal(400, 'Enter an email address, such as name@example.com.', 'email');
      const address = addressOf(request);
      for (const [limit, key] of [[resetsByAddress, address], [resetsByEmail, email]]) {
        limit.check(key);
        limit.add(key);
      }
      const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
      if (user) {
        const token = randomBytes(32).toString('base64url');
        db.prepare('DELETE FROM resets WHERE expires < ?').run(Date.now());
        db.prepare('INSERT INTO resets VALUES (?, ?, ?)').run(digest(token), user.id, Date.now() + RESET_MINUTES * 60_000);
        // After the #, so the token never reaches a server log or another site.
        const link = `${originOf(request)}/reset-password#token=${token}`;
        // Not awaited: a slower reply would reveal that the account exists.
        if (resets === 'email') sendResetLink(user, link, RESET_MINUTES).catch((error) => console.error('A password reset email was not sent:', error.message));
        else console.log(`\nPassword reset link for ${email}:\n${link}\n`);
      }
      return { sent: resets };
    },

    'POST /reset': async (request, response) => {
      const body = await readJson(request);
      const password = passwordFrom(body.password);
      const address = addressOf(request);
      resetsByAddress.check(address);
      resetsByAddress.add(address);
      const secret = await hashPassword(password);
      // Deleting first means a link that is used twice at once still works only once.
      const used = db.prepare('DELETE FROM resets WHERE token = ? AND expires > ? RETURNING user_id').get(digest(textOf(body.token)), Date.now());
      if (!used) throw new Refusal(400, 'This link has expired or was already used. Ask for a new one.');
      // Whoever had the old password is signed out everywhere.
      db.prepare('DELETE FROM resets WHERE user_id = ?').run(used.user_id);
      db.prepare('DELETE FROM sessions WHERE user_id = ?').run(used.user_id);
      db.prepare('UPDATE users SET password = ?, verified = 1 WHERE id = ?').run(secret, used.user_id);
      return startSession(request, response, db.prepare('SELECT * FROM users WHERE id = ?').get(used.user_id));
    },

    'POST /phone': async (request) => {
      const user = signedIn(request);
      const phone = phoneFrom((await readJson(request)).phone);
      db.prepare('UPDATE users SET phone = ? WHERE id = ?').run(phone, user.id);
      return { user: publicUser({ ...user, phone }) };
    },

    'GET /google/start': (request, response) => {
      const google = googleSettings();
      const origin = originOf(request);
      const query = new URL(request.url, 'http://x').searchParams;
      const next = query.get('next') ?? '';
      if (!google || !origin) return { redirect: signInPage('unavailable', next) };
      const { url, pending } = startGoogle(google, `${origin}/api/google/callback`);
      setCookie(request, response, GOOGLE_COOKIE, encodeURIComponent(JSON.stringify({ ...pending, next, remember: query.get('remember') !== '0' })), 600);
      return { redirect: url };
    },

    'GET /google/callback': async (request, response) => {
      const google = googleSettings();
      const origin = originOf(request);
      const query = new URL(request.url, 'http://x').searchParams;
      const pending = pendingGoogle(request);
      setCookie(request, response, GOOGLE_COOKIE, '', 0);
      if (!google || !origin || !pending.state || query.get('state') !== pending.state) return { redirect: signInPage('failed', pending.next) };
      if (query.get('error')) return { redirect: signInPage(query.get('error') === 'access_denied' ? 'cancelled' : 'failed', pending.next) };
      try {
        const user = googleUser(await finishGoogle(google, `${origin}/api/google/callback`, query.get('code') ?? '', pending));
        startSession(request, response, user, pending.remember);
        // The Sign In page checks `next` and asks for a mobile number if there is none yet.
        return { redirect: signInPage('', pending.next) };
      } catch (error) {
        console.error('Google sign-in failed:', error.message);
        return { redirect: signInPage('failed', pending.next) };
      }
    },

    'POST /logout': (request, response) => {
      const token = tokenOf(request);
      if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(digest(token));
      setCookie(request, response, COOKIE, '', 0);
      return { user: null };
    },

    'GET /orders': (request) => ({ orders: ordersOf(signedIn(request)) }),

    'POST /orders': async (request) => {
      const user = signedIn(request);
      // The team calls to take the payment. Google accounts start without a number.
      if (!user.phone) throw new Refusal(409, 'Add your mobile number before you order.', 'phone');
      const { courses, total: shownTotal } = await readJson(request);
      const fees = JSON.parse(readFileSync(FEES, 'utf8')).courses;
      const slugs = Array.isArray(courses) ? [...new Set(courses)] : [];
      if (!slugs.length || !slugs.every((slug) => typeof slug === 'string' && Object.hasOwn(fees, slug))) throw new Refusal(400, 'Choose at least one course that is on sale.');
      const total = slugs.reduce((sum, slug) => sum + fees[slug].current, 0);
      if (total !== shownTotal) throw new Refusal(409, 'A fee has changed since this page opened. Reload to see the new total.');

      db.exec('BEGIN IMMEDIATE');
      try {
        const id = Number(db.prepare('INSERT INTO orders (user_id, total, status, created) VALUES (?, ?, ?, ?)').run(user.id, total, 'payment due', Date.now()).lastInsertRowid);
        for (const slug of slugs) {
          const { changes } = db.prepare('INSERT OR IGNORE INTO order_items VALUES (?, ?, ?, ?, ?)').run(id, user.id, slug, fees[slug].current, fees[slug].original ?? fees[slug].current);
          if (!changes) throw new Refusal(409, slugs.length > 1 ? 'You have already ordered one of these courses. See My Account for your orders.' : 'You have already ordered this course. See My Account for your orders.');
        }
        db.exec('COMMIT');
        const [order] = ordersOf(user, id);
        tellTeam(order, user);
        return { order };
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
  };

  function signInPage(problem, next) {
    const query = new URLSearchParams({ ...(problem && { google: problem }), ...(next && { next: String(next) }) }).toString();
    return `/sign-in${query && `?${query}`}`;
  }

  function pendingGoogle(request) {
    try {
      return JSON.parse(decodeURIComponent(cookieOf(request, GOOGLE_COOKIE) ?? '')) ?? {};
    } catch {
      return {};
    }
  }

  function publicUserOrNull(user) {
    return user ? publicUser(user) : null;
  }

  function signedIn(request) {
    const user = userOf(request);
    if (!user) throw new Refusal(401, 'Sign in to continue.');
    return user;
  }

  /** The order is already saved, so a failed message must not fail the order. */
  function tellTeam(order, user) {
    if (!process.env.ORDER_WEBHOOK_URL) return;
    fetch(process.env.ORDER_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ subject: `Course order ${order.id}`, ...order, customer: publicUser(user) }) })
      .catch((error) => console.error(`Order ${order.id} was saved, but the team was not told:`, error.message));
  }

  function checkOrigin(request) {
    const { origin, host } = request.headers;
    if (request.method === 'GET' || !origin) return;
    if (!URL.canParse(origin) || ![host, ...siteHosts].includes(new URL(origin).host)) throw new Refusal(403, 'This request came from another site.');
  }

  /** Handles a request whose address no longer has the /api prefix. */
  return async function api(request, response) {
    let status = 200;
    let body;
    try {
      checkOrigin(request);
      const route = routes[`${request.method} ${request.url.split('?')[0].replace(/\/$/, '')}`];
      if (!route) throw new Refusal(404, 'Not found.');
      body = await route(request, response);
    } catch (error) {
      const isRefusal = error instanceof Refusal;
      if (!isRefusal) console.error(error);
      status = isRefusal ? error.status : 500;
      body = { error: isRefusal ? error.message : 'Something went wrong on our side. Try again in a moment.', field: error.field };
    }
    if (body.redirect) {
      response.writeHead(302, { Location: body.redirect, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' }).end();
      return;
    }
    response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    response.end(JSON.stringify(body));
  };
}
