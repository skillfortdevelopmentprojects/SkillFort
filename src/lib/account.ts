import { useEffect, useSyncExternalStore } from 'react';

export interface User {
  id: number;
  name: string;
  email: string;
  /** Empty until someone who came through Google adds one. */
  phone: string;
}

export interface Order {
  id: number;
  total: number;
  status: string;
  created: number;
  items: { course: string; price: number; original: number }[];
}

/** The accounts server (server/api.mjs). It runs with `npm run dev`; on a live site it needs VITE_ACCOUNTS_API. */
const API = import.meta.env.VITE_ACCOUNTS_API ?? (import.meta.env.DEV ? '/api' : '');
export const hasAccounts = API !== '';

export class AccountError extends Error {
  constructor(message: string, readonly status: number, readonly field?: string) {
    super(message);
  }
}

/** What the accounts server is set up for. `resets` says where a password link goes: by email, or to the terminal on your own computer. */
export interface AccountOptions {
  google: boolean;
  resets: 'email' | 'terminal' | null;
}

interface Session {
  ready: boolean;
  user: User | null;
  options: AccountOptions;
}

let session: Session = { ready: !hasAccounts, user: null, options: { google: false, resets: null } };
let loading = false;
const listeners = new Set<() => void>();
const setUser = (user: User | null, options = session.options) => {
  session = { ready: true, user, options };
  listeners.forEach((listener) => listener());
};

async function call<T>(path: string, body?: object): Promise<T> {
  let response: Response;
  let data;
  try {
    response = await fetch(API + path, body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    data = await response.json();
  } catch {
    throw new AccountError('We could not reach the server. Check your connection and try again.', 0);
  }
  if (response.ok) return data;
  // The session ran out, or was ended in another tab.
  if (response.status === 401 && session.user) setUser(null);
  throw new AccountError(data.error, response.status, data.field);
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Who is signed in. `ready` is false until the server has answered. */
export function useSession() {
  useEffect(() => {
    if (session.ready || loading) return;
    loading = true;
    call<{ user: User | null; options: AccountOptions }>('/me').then(({ user, options }) => setUser(user, options), () => setUser(null));
  }, []);
  return useSyncExternalStore(subscribe, () => session);
}

export const register = async (details: Record<'name' | 'email' | 'phone' | 'password', string>) => setUser((await call<{ user: User }>('/register', details)).user);
export const signIn = async (details: { email: string; password: string; remember: boolean }) => setUser((await call<{ user: User }>('/login', details)).user);
/** Asks for a link to choose a new password. The answer is the same whether or not the email has an account. */
export const requestReset = async (email: string) => (await call<{ sent: 'email' | 'terminal' }>('/forgot', { email })).sent;
export const resetPassword = async (token: string, password: string) => setUser((await call<{ user: User }>('/reset', { token, password })).user);
export const savePhone = async (phone: string) => setUser((await call<{ user: User }>('/phone', { phone })).user);
/** Google's own sign-in page. It comes back to Sign In, which goes on to `next`. */
export const googleHref = (next: string, remember: boolean) => `${API}/google/start?${new URLSearchParams({ next, remember: remember ? '1' : '0' })}`;
export const signOut = async () => {
  await call('/logout', {});
  setUser(null);
};
export const getOrders = async () => (await call<{ orders: Order[] }>('/orders')).orders;
/** `total` is what the page showed. The server works out its own and refuses if they differ. */
export const placeOrder = async (courses: string[], total: number) => (await call<{ order: Order }>('/orders', { courses, total })).order;
