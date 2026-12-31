import { ChevronDown, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { isItemActive, NAV_ITEMS, type NavItem } from '../../data/navigation';
import { useSession } from '../../lib/account';
import { ROUTES } from '../../lib/routes';
import Logo from '../Logo';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
}

/** Slide-in navigation. A native modal dialog supplies focus trapping, Escape and an inert page behind it. */
export default function MobileDrawer({ open, onClose }: DrawerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { user } = useSession();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  // Leave the drawer if the window grows into the desktop layout.
  useEffect(() => {
    const desktop = matchMedia('(min-width: 1100px)');
    const onChange = () => desktop.matches && onClose();
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, [onClose]);

  return (
    <dialog
      ref={dialog}
      className="drawer"
      aria-label="Site navigation"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <div className="drawer__body">
        <div className="drawer__top">
          <Logo onNavigate={onClose} />
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close menu">
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="drawer__list">
            {NAV_ITEMS.map((item) =>
              item.kind === 'menu' ? (
                <DrawerSection key={item.label} item={item} onNavigate={onClose} />
              ) : (
                <li key={item.to}>
                  <NavLink to={item.to} className="drawer__row" onClick={onClose}>{item.label}</NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="drawer__actions">
          <Link to={ROUTES.advisor} className="button button--primary" onClick={onClose}>Get a Career Advisor</Link>
          <Link to={ROUTES.signIn} className="button button--outline" onClick={onClose}>{user ? 'My Account' : 'Sign In'}</Link>
        </div>
      </div>
    </dialog>
  );
}

function DrawerSection({ item, onNavigate }: { item: Extract<NavItem, { kind: 'menu' }>; onNavigate: () => void }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const id = useId();
  const links = item.to ? [{ label: item.label, to: item.to, icon: null }, ...item.children] : item.children;

  return (
    <li>
      <button
        type="button"
        className="drawer__row"
        data-active={isItemActive(pathname, item)}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {item.label}
        <ChevronDown size={20} aria-hidden="true" />
      </button>
      <div id={id} className="drawer__fold" data-open={open} inert={!open}>
        <ul>
          {links.map(({ label, to, icon: Icon }) => (
            <li key={to}>
              <NavLink to={to} end className="drawer__link" onClick={onNavigate}>
                {Icon && <Icon size={18} aria-hidden="true" />}
                {Icon ? label : 'Home page'}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
