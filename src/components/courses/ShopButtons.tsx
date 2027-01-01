import { Heart, ShoppingCart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import type { Program } from '../../data/programs';
import { isPriced } from '../../lib/price';
import { checkoutHref, ROUTES } from '../../lib/routes';
import { addToCart, toggleWishlist, useShop } from '../../lib/shop';

type ButtonProps = { program: Program; className: string };

export function CartButton({ program: { slug, name }, className }: ButtonProps) {
  const navigate = useNavigate();
  const inCart = useShop().cart.includes(slug);
  return (
    <button type="button" className={className} data-added={inCart} onClick={() => (inCart ? navigate(ROUTES.cart) : addToCart(slug))}>
      <ShoppingCart size={17} aria-hidden="true" /> {inCart ? 'View cart' : 'Add to cart'}<span className="sr-only">: {name}</span>
    </button>
  );
}

/** Goes to checkout, which asks visitors to sign in first. A course without a fee cannot be bought, so it leads to an advisor. */
export function BuyButton({ program, className }: ButtonProps) {
  const { slug, name } = program;
  const canBuy = isPriced(program);
  return (
    <Link to={canBuy ? checkoutHref(slug) : `${ROUTES.advisor}?program=${slug}`} className={className}>
      {canBuy ? 'Buy now' : 'Ask for price'}<span className="sr-only">: {name}</span>
    </Link>
  );
}

export function WishlistButton({ program: { slug, name }, className }: ButtonProps) {
  const isSaved = useShop().wishlist.includes(slug);
  return (
    <button type="button" className={className} aria-pressed={isSaved} aria-label={`Save ${name} to your wishlist`} onClick={() => toggleWishlist(slug)}>
      <Heart size={20} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
    </button>
  );
}
