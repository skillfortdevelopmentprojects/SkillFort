import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getOrders, signOut, type Order, type User } from '../../lib/account';
import { ROUTES } from '../../lib/routes';
import OrderList from '../shop/OrderList';

/** What a signed-in learner sees: their orders and a way out. */
export default function AccountOverview({ user, portal }: { user: User; portal?: string }) {
  const [orders, setOrders] = useState<Order[]>();
  const [error, setError] = useState('');
  useEffect(() => {
    getOrders().then(setOrders, (failure: Error) => setError(failure.message));
  }, []);

  return (
    <section className="section my-account">
      <div className="container">
        <h1>{user.name ? `Hello, ${user.name}` : 'Your account'}</h1>
        <p className="muted">{[user.email, user.phone].filter(Boolean).join(', ')}</p>
        <div className="button-row">
          {portal && <a href={portal} className="button button--primary">Go to the learner portal</a>}
          <button type="button" className="button button--outline" onClick={() => signOut().catch((failure: Error) => setError(failure.message))}>Sign out</button>
        </div>
        <h2>Your orders</h2>
        {error && <p className="field__error" role="alert">{error}</p>}
        {orders && orders.length > 0 && <OrderList orders={orders} />}
        {orders && !orders.length && <p>You have not ordered a course yet. <Link className="inline-link" to={ROUTES.programs}>Browse programs</Link></p>}
      </div>
    </section>
  );
}
