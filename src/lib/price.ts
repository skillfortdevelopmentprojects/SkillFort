import type { Price, Program } from '../data/programs';

export const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

/** What a price takes off, in rupees and as a whole percentage. Null when there is no real reduction. */
export function saving({ current, original }: Price) {
  if (original === undefined || original <= current) return null;
  return { amount: original - current, percent: Math.round((1 - current / original) * 100) };
}

export type Priced = Program & { price: Price };
export const isPriced = (program: Program): program is Priced => program.price !== undefined;

export function totals(programs: Priced[]) {
  const total = programs.reduce((sum, { price }) => sum + price.current, 0);
  const subtotal = programs.reduce((sum, { price }) => sum + Math.max(price.original ?? 0, price.current), 0);
  return { subtotal, discount: subtotal - total, total };
}
