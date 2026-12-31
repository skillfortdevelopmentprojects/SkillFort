import { useSyncExternalStore } from 'react';
import { PROGRAMS } from '../data/programs';

/** What a visitor has collected, kept in their own browser. Courses are stored by slug, so the course data stays in one place. */
export interface Shop {
  cart: string[];
  wishlist: string[];
  /** The starting point they last picked, used for recommendations. */
  path?: string;
}

const KEY = 'skillfort-shop';
const EMPTY: Shop = { cart: [], wishlist: [] };

function read(): Shop {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    // A course may have been renamed or removed since the last visit.
    const known = (list: unknown) => (Array.isArray(list) ? PROGRAMS.filter(({ slug }) => list.includes(slug)).map(({ slug }) => slug) : []);
    return { cart: known(saved.cart), wishlist: known(saved.wishlist), path: typeof saved.path === 'string' ? saved.path : undefined };
  } catch {
    return EMPTY;
  }
}

let shop = read();
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((listener) => listener());

function save(change: Partial<Shop>) {
  shop = { ...shop, ...change };
  try {
    localStorage.setItem(KEY, JSON.stringify(shop));
  } catch {
    // Storage can be blocked. The choice still lasts for this visit.
  }
  tell();
}

// Keeps several open tabs in step.
addEventListener('storage', (event) => {
  if (event.key !== KEY && event.key !== null) return;
  shop = read();
  tell();
});

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export const getShop = () => shop;
export const useShop = () => useSyncExternalStore(subscribe, getShop);

const without = (list: string[], slug: string) => list.filter((item) => item !== slug);

export const addToCart = (slug: string) => save({ cart: [...without(shop.cart, slug), slug] });
export const removeFromCart = (slug: string) => save({ cart: without(shop.cart, slug) });
export const toggleWishlist = (slug: string) => save({ wishlist: shop.wishlist.includes(slug) ? without(shop.wishlist, slug) : [...shop.wishlist, slug] });
/** Moves a course from the cart to the wishlist. */
export const saveForLater = (slug: string) => save({ cart: without(shop.cart, slug), wishlist: [...without(shop.wishlist, slug), slug] });
export const rememberPath = (path: string) => save({ path });
