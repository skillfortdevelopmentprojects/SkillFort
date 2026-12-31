import { useEffect, useSyncExternalStore } from 'react';

export interface User {
  id: number;
  name: string;
  email: string;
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

interface Session {
  ready: boolean;
  user: User | null;
}

let session: Session = { ready: !hasAccounts, user: null };
let loading = false;
const listeners = new Set<() => void>();
const setUser = (user: User | null) => {
  session = { ready: true, user };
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
    call<{ user: User | null }>('/me').then(({ user }) => setUser(user), () => setUser(null));
  }, []);
  return useSyncExternalStore(subscribe, () => session);
}

export const register = async (details: Record<'name' | 'email' | 'phone' | 'password', string>) => setUser((await call<{ user: User }>('/register', details)).user);
export const signIn = async (details: Record<'email' | 'password', string>) => setUser((await call<{ user: User }>('/login', details)).user);
export const signOut = async () => {
  await call('/logout', {});
  setUser(null);
};
export const getOrders = async () => (await call<{ orders: Order[] }>('/orders')).orders;
/** `total` is what the page showed. The server works out its own and refuses if they differ. */
export const placeOrder = async (courses: string[], total: number) => (await call<{ order: Order }>('/orders', { courses, total })).order;
