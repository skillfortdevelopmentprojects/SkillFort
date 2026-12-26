import { ArrowRight, ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { isItemActive, type NavItem } from '../../data/navigation';

type MenuItem = Extract<NavItem, { kind: 'menu' }>;

const HOVER_OPEN_MS = 70;
const HOVER_CLOSE_MS = 160;

/** A desktop navigation menu. Works as a simple list or as the wide mega menu. */
export default function NavMenu({ item }: { item: MenuItem }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const root = useRef<HTMLLIElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const openedAt = useRef(0);
  const active = isItemActive(pathname, item);

  const change = (next: boolean) => {
    clearTimeout(timer.current);
    if (next && !open) openedAt.current = Date.now();
    setOpen(next);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  const onHover = (event: PointerEvent, next: boolean) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => change(next), next ? HOVER_OPEN_MS : HOVER_CLOSE_MS);
  };

  // A click just after hovering should not close the menu that the hover opened.
  const onTriggerClick = () => {
    if (open && Date.now() - openedAt.current < 400) return;
    change(!open);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open) {
      change(false);
      trigger.current?.focus();
      return;
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    if (!open) change(true);
    const links = [...(root.current?.querySelectorAll<HTMLAnchorElement>('.menu-panel a') ?? [])];
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next = index === -1 ? (step > 0 ? 0 : links.length - 1) : (index + step + links.length) % links.length;
    // The panel becomes focusable once its open styles apply.
    requestAnimationFrame(() => requestAnimationFrame(() => links[next].focus()));
  };

  return (
    <li
      ref={root}
      className={`nav-item nav-item--${item.variant}`}
      data-open={open}
      data-active={active}
      onPointerEnter={(event) => onHover(event, true)}
      onPointerLeave={(event) => onHover(event, false)}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!root.current?.contains(event.relatedTarget)) change(false);
      }}
    >
      {item.to && (
        <NavLink to={item.to} end className="nav-link nav-link--split" onClick={() => change(false)}>
          {item.label}
        </NavLink>
      )}
      <button
        ref={trigger}
        type="button"
        className={item.to ? 'nav-chevron' : 'nav-link'}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={item.to ? `${item.label} menu` : undefined}
        onClick={onTriggerClick}
      >
        {!item.to && item.label}
        <ChevronDown size={16} aria-hidden="true" />
      </button>

      <div id={panelId} className={`menu-panel menu-panel--${item.variant}`}>
        <ul className="menu-surface">
          {item.children.map(({ to, icon: Icon, label, description }) => (
            <li key={to}>
              <Link to={to} className="menu-card" aria-current={pathname === to ? 'page' : undefined} onClick={() => change(false)}>
                <span className="menu-card__icon"><Icon size={20} aria-hidden="true" /></span>
                <span>
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>
                {item.variant === 'mega' && <ArrowRight className="menu-card__arrow" size={18} aria-hidden="true" />}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
