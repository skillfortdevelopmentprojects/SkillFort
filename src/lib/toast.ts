import { useSyncExternalStore } from 'react';

export interface Toast {
  id: number;
  title: string;
  text: string;
}

let toasts: Toast[] = [];
let count = 0;
const listeners = new Set<() => void>();
const set = (next: Toast[]) => {
  toasts = next;
  listeners.forEach((listener) => listener());
};

/** Shows a success pop-up. It stays while the visitor moves to another page. */
export const showToast = (title: string, text: string) => set([...toasts.slice(-1), { id: ++count, title, text }]);
export const closeToast = (id: number) => set(toasts.filter((toast) => toast.id !== id));

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
export const useToasts = () => useSyncExternalStore(subscribe, () => toasts);
