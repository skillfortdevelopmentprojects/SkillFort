import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../lib/routes';
import { useShop } from '../../lib/shop';

export default function CartLink() {
  const { cart } = useShop();
  return (
    <Link to={ROUTES.cart} className="icon-button cart-link" aria-label={`Cart, ${cart.length} ${cart.length === 1 ? 'course' : 'courses'}`}>
      <ShoppingCart size={20} aria-hidden="true" />
      {cart.length > 0 && <span key={cart.length} aria-hidden="true">{cart.length}</span>}
    </Link>
  );
}
