import { AtSign, Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../data/navigation';
import { SITE, telHref, whatsappHref } from '../data/site';
import { ROUTES } from '../lib/routes';
import Logo from './Logo';

const menus = NAV_ITEMS.filter((item) => item.kind === 'menu');
const links = [
  { label: 'Home', to: ROUTES.home },
  ...menus[0].children,
  ...NAV_ITEMS.filter((item) => item.kind === 'link'),
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__intro">
            <Logo />
            <p>Software training and placements across Chennai and Bengaluru. {SITE.tagline}.</p>
          </div>
          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            <ul>{menus[1].children.map(({ label, to }) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
          </nav>
          <nav aria-labelledby="footer-site">
            <h2 id="footer-site">SkillFort</h2>
            <ul>{links.map(({ label, to }) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
          </nav>
          <div className="footer__contact">
            <h2>Reach us</h2>
            <ul>
              <li><a href={telHref(SITE.phone)}><Phone size={17} aria-hidden="true" />{SITE.phone}</a></li>
              <li><a href={whatsappHref(SITE.phone)} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden="true" />WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></li>
              <li><a href={`mailto:${SITE.email}`}><Mail size={17} aria-hidden="true" />{SITE.email}</a></li>
              <li><a href={SITE.instagram} target="_blank" rel="noreferrer"><AtSign size={17} aria-hidden="true" />Instagram<span className="sr-only"> (opens in a new tab)</span></a></li>
              <li><Link to={ROUTES.contact}><Clock size={17} aria-hidden="true" />{SITE.hours}</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer__base">
          <p>© {new Date().getFullYear()} {SITE.name}</p>
          <p>Classes in Tamil, Telugu and English</p>
        </div>
      </div>
    </footer>
  );
}
