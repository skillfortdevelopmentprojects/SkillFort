import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BuyButton } from '../components/courses/ShopButtons';
import PageHero from '../components/PageHero';
import CartLine from '../components/shop/CartLine';
import OrderSummary from '../components/shop/OrderSummary';
import { programsBySlug } from '../data/programs';
import { usePageMeta } from '../hooks/usePageMeta';
import { isPriced } from '../lib/price';
import { checkoutHref, classesHref, ROUTES } from '../lib/routes';
import { addToCart, removeFromCart, saveForLater, toggleWishlist, useShop } from '../lib/shop';

export default function CartPage() {
  usePageMeta('Your cart', 'The SkillFort courses you have added to your cart and saved to your wishlist.');
  const shop = useShop();
  const cart = programsBySlug(shop.cart);
  const wishlist = programsBySlug(shop.wishlist).filter(({ slug }) => !shop.cart.includes(slug));
  const payable = cart.filter(isPriced);

  return (
    <>
      <PageHero title="Your cart" lead="Buy your courses to learn online, or ask about joining an offline batch at a campus." />
      <section className="section section--tight" aria-label="Cart and wishlist">
        <div className="container checkout">
          <div className="cart">
            <h2 className="cart__title"><ShoppingCart size={24} aria-hidden="true" /> {cart.length} {cart.length === 1 ? 'course' : 'courses'} in your cart</h2>
            {cart.length > 0 ? (
              <ul>
                {cart.map((program) => {
                  const { slug, name } = program;
                  return (
                    <CartLine key={slug} program={program}>
                      <BuyButton program={program} className="button button--outline button--small" />
                      <button type="button" className="text-link" onClick={() => saveForLater(slug)}>Save for later<span className="sr-only">: {name}</span></button>
                      <button type="button" className="text-link cart-line__remove" onClick={() => removeFromCart(slug)}><Trash2 size={17} aria-hidden="true" /> Remove<span className="sr-only"> {name}</span></button>
                    </CartLine>
                  );
                })}
              </ul>
            ) : (
              <div className="cart__empty">
                <p>Nothing here yet. Add a course and it will wait for you on this device.</p>
                <Link to={ROUTES.programs} className="button button--primary">Browse programs</Link>
              </div>
            )}
            {wishlist.length > 0 && (
              <>
                <h2 className="cart__title"><Heart size={24} aria-hidden="true" /> Your wishlist</h2>
                <ul>
                  {wishlist.map((program) => {
                    const { slug, name } = program;
                    return (
                      <CartLine key={slug} program={program}>
                        <button type="button" className="button button--outline button--small" onClick={() => addToCart(slug)}>Add to cart<span className="sr-only">: {name}</span></button>
                        <button type="button" className="text-link cart-line__remove" onClick={() => toggleWishlist(slug)}><Trash2 size={17} aria-hidden="true" /> Remove<span className="sr-only"> {name}</span></button>
                      </CartLine>
                    );
                  })}
                </ul>
              </>
            )}
          </div>
          {payable.length > 0 && (
            <OrderSummary programs={payable}>
              {payable.length < cart.length && <p className="summary__note">Courses without a fee are not in this total.</p>}
              <Link to={checkoutHref()} className="button button--primary button--gold">Proceed to checkout</Link>
              <Link to={ROUTES.programs} className="text-link">Keep browsing</Link>
              <p className="summary__note">Live classes are not included. <Link className="inline-link" to={classesHref()}>Ask about live classes</Link></p>
            </OrderSummary>
          )}
        </div>
      </section>
    </>
  );
}
