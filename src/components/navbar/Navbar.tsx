import { Menu } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../data/navigation';
import { useSession } from '../../lib/account';
import { ROUTES } from '../../lib/routes';
import CartLink from './CartLink';
import Logo from '../Logo';
import MobileDrawer from './MobileDrawer';
import NavMenu from './NavMenu';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { user } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 12);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="navbar" data-scrolled={scrolled}>
      <div className="navbar__inner">
        <Logo />
        <nav className="navbar__nav" aria-label="Main">
          <ul>
            {NAV_ITEMS.map((item) =>
              item.kind === 'menu' ? (
                <NavMenu key={item.label} item={item} />
              ) : (
                <li key={item.to} className="nav-item">
                  <NavLink to={item.to} className="nav-link">{item.label}</NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="navbar__actions">
          <CartLink />
          <ThemeToggle />
          <Link to={ROUTES.signIn} className="button button--outline button--small navbar__signin">{user ? 'My Account' : 'Sign In'}</Link>
          <Link to={ROUTES.advisor} className="button button--primary button--small navbar__cta">Get a Career Advisor</Link>
          <button type="button" className="icon-button navbar__burger" onClick={() => setDrawerOpen(true)} aria-label="Open menu" aria-haspopup="dialog">
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
      <MobileDrawer open={drawerOpen} onClose={closeDrawer} />
    </header>
  );
}
