import type { ReactNode } from 'react';
import { rupees, totals, type Priced } from '../../lib/price';

/** The sums for the cart and checkout. */
export default function OrderSummary({ programs, children }: { programs: Priced[]; children: ReactNode }) {
  const { subtotal, discount, total } = totals(programs);
  return (
    <section className="summary" aria-labelledby="summary-title">
      <h2 id="summary-title">Order summary</h2>
      <dl>
        <div><dt>Subtotal ({programs.length} {programs.length === 1 ? 'course' : 'courses'})</dt><dd>{rupees(subtotal)}</dd></div>
        {discount > 0 && <div className="summary__saving"><dt>Discount ({Math.round((discount / subtotal) * 100)}% off)</dt><dd>−{rupees(discount)}</dd></div>}
        <div className="summary__total"><dt>Total</dt><dd>{rupees(total)}</dd></div>
      </dl>
      {discount > 0 && <p className="summary__note">You save {rupees(discount)} on this order.</p>}
      {children}
    </section>
  );
}
