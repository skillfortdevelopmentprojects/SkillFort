import { createHash, randomBytes } from 'node:crypto';

/*
 * Continue with Google: the OpenID Connect code flow with PKCE. The visitor signs in on Google's own page, and this server
 * exchanges the code that comes back. Google's reply arrives directly from Google over HTTPS, so its claims can be trusted.
 */
const AUTHORIZE = 'https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN = 'https://oauth2.googleapis.com/token';
const ISSUERS = ['https://accounts.google.com', 'accounts.google.com'];

const random = () => randomBytes(32).toString('base64url');

export const googleSettings = () => {
  const { GOOGLE_CLIENT_ID: id, GOOGLE_CLIENT_SECRET: secret } = process.env;
  return id && secret ? { id, secret } : null;
};

/** The page to send the visitor to, and what has to be remembered until they come back. */
export function startGoogle({ id }, redirectUri) {
  const pending = { state: random(), nonce: random(), verifier: random() };
  const query = new URLSearchParams({
    client_id: id, redirect_uri: redirectUri, response_type: 'code', scope: 'openid email profile', state: pending.state, nonce: pending.nonce,
    code_challenge: createHash('sha256').update(pending.verifier).digest('base64url'), code_challenge_method: 'S256', prompt: 'select_account',
  });
  return { url: `${AUTHORIZE}?${query}`, pending };
}

/** Turns the code into a Google account with a confirmed email address. Throws when anything does not add up. */
export async function finishGoogle({ id, secret }, redirectUri, code, pending) {
  const response = await fetch(TOKEN, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: id, client_secret: secret, code, code_verifier: pending.verifier, grant_type: 'authorization_code', redirect_uri: redirectUri }),
    signal: AbortSignal.timeout(10_000),
  });
  const reply = await response.json();
  if (!response.ok) throw new Error(`Google refused the sign-in: ${reply.error}`);
  const claims = JSON.parse(Buffer.from(reply.id_token.split('.')[1], 'base64url').toString());
  const isValid = ISSUERS.includes(claims.iss) && claims.aud === id && claims.nonce === pending.nonce && claims.exp * 1000 > Date.now();
  if (!isValid || !claims.sub || !claims.email || claims.email_verified !== true) throw new Error('Google sent a reply that does not match this sign-in.');
  return { sub: claims.sub, email: claims.email.toLowerCase(), name: String(claims.name || claims.email.split('@')[0]).slice(0, 100) };
}
