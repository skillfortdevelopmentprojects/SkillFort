import { programsBySlug } from '../../data/programs';
import type { Order } from '../../lib/account';
import { rupees } from '../../lib/price';

const day = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' });

export default function OrderList({ orders }: { orders: Order[] }) {
  return (
    <ul className="orders">
      {orders.map(({ id, created, status, total, items }) => (
        <li key={id}>
          <div className="orders__head"><strong>Order {id}</strong><span>{day.format(created)}</span><em>{status[0].toUpperCase() + status.slice(1)}</em></div>
          <dl>
            {items.map(({ course, price }) => <div key={course}><dt>{programsBySlug([course])[0]?.name ?? course}</dt><dd>{rupees(price)}</dd></div>)}
            <div className="orders__total"><dt>Total</dt><dd>{rupees(total)}</dd></div>
          </dl>
        </li>
      ))}
    </ul>
  );
}
