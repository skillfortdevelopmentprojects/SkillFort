import { CircleCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import CartLine from '../components/shop/CartLine';
import OrderList from '../components/shop/OrderList';
import OrderSummary from '../components/shop/OrderSummary';
import { programsBySlug } from '../data/programs';
import { usePageMeta } from '../hooks/usePageMeta';
import { AccountError, isDemo, placeOrder, useSession, type Order } from '../lib/account';
import { submitEnquiry } from '../lib/enquiry';
import { isPriced, rupees, totals } from '../lib/price';
import { accountHref, classesHref, ROUTES } from '../lib/routes';
import { removeFromCart, useShop } from '../lib/shop';

function OrderPlaced({ order, phone }: { order: Order; phone: string }) {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    scrollTo({ top: 0, behavior: 'instant' });
    title.current!.focus({ preventScroll: true });
  }, []);
  return (
    <section className="section placed">
      <div className="container">
        <CircleCheck size={56} aria-hidden="true" />
        <h1 ref={title} tabIndex={-1}>Order placed</h1>
        <p>Your order number is <strong>{order.id}</strong>. We will call you on {phone} to take the payment and open your lessons on the LMS.</p>
        <OrderList orders={[order]} />
        <div className="button-row">
          <Link to={ROUTES.signIn} className="button button--primary">See my orders</Link>
          <Link to={ROUTES.programs} className="button button--outline">Browse programs</Link>
        </div>
      </div>
    </section>
  );
}

/** Buys one course (?course=slug) or the whole cart. The server checks the fees again before it saves the order. */
export default function CheckoutPage() {
  usePageMeta('Checkout', 'Review your SkillFort courses and place your order.');
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();
  const { cart } = useShop();
  const { ready, user } = useSession();
  const [order, setOrder] = useState<Order>();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [requested, setRequested] = useState('');

  const single = params.get('course');
  const programs = programsBySlug(single ? [single] : cart).filter(isPriced);

  if (order && user) return <OrderPlaced order={order} phone={user.phone} />;
  if (!programs.length) return <Navigate to={single ? ROUTES.programs : ROUTES.cart} replace />;
  if (!ready) return <div className="route-loading" role="status"><span className="sr-only">Loading checkout</span></div>;
  // Comes back here, with the same course, once the visitor has an account and a number the team can call.
  if (!user || (!isDemo && !user.phone)) return <Navigate to={accountHref(user ? ROUTES.signIn : ROUTES.signUp, pathname + search)} replace />;

  const onPlace = async () => {
    setSending(true);
    setError('');
    try {
      if (isDemo) {
        // Nothing can save an order without the accounts server, so the team gets it the way they get every enquiry.
        const result = await submitEnquiry('Course order', { Name: user.name, Email: user.email, Phone: user.phone, Courses: programs.map(({ name }) => name).join(', '), Total: rupees(totals(programs).total) });
        setRequested(result === 'sent' ? 'We have your order. Our team will contact you to take the payment and open your lessons.' : 'Your email app should open with your order in it. Send that email to finish, and our team will contact you.');
        setSending(false);
        return;
      }
      const placed = await placeOrder(programs.map(({ slug }) => slug), totals(programs).total);
      setOrder(placed);
      placed.items.forEach(({ course }) => removeFromCart(course));
    } catch (failure) {
      setError(failure instanceof AccountError ? failure.message : 'Your order did not go through. Try again.');
      setSending(false);
    }
  };

  return (
    <>
      <PageHero title="Checkout" lead="Check your courses and details, then place your order." />
      <section className="section section--tight" aria-label="Your order">
        <div className="container checkout">
          <div className="cart">
            <h2 className="cart__title">Your courses</h2>
            <ul>{programs.map((program) => <CartLine key={program.slug} program={program} />)}</ul>
            <h2 className="cart__title">Your details</h2>
            <dl className="checkout__who">
              {user.name && <div><dt>Name</dt><dd>{user.name}</dd></div>}
              {user.phone && <div><dt>Phone</dt><dd>{user.phone}</dd></div>}
              <div><dt>Email</dt><dd>{user.email}</dd></div>
              <div><dt>Learning</dt><dd>Recorded video lessons on the SkillFort LMS. Live classes are not included. <Link className="inline-link" to={classesHref(programs[0].slug)}>Ask about live classes</Link></dd></div>
            </dl>
          </div>
          <OrderSummary programs={programs}>
            <p className="summary__note">After you place the order, we {isDemo ? 'contact you' : `call you on ${user.phone}`} to take the payment and open your lessons.</p>
            {error && <p className="field__error" role="alert">{error}</p>}
            {requested && <p className="summary__note" role="status"><strong>{requested}</strong></p>}
            <button type="button" className="button button--primary button--gold" onClick={onPlace} disabled={sending}>{sending ? 'Placing order' : 'Place order'}</button>
            <Link to={ROUTES.cart} className="text-link">Back to cart</Link>
          </OrderSummary>
        </div>
      </section>
    </>
  );
}
