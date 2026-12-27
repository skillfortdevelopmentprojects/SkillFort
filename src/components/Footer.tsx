import { AtSign, Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../data/navigation';
import { SITE, telHref, whatsappHref } from '../data/site';
import { useOnScreen } from '../hooks/useOnScreen';
import { usePointerDepth } from '../hooks/usePointerDepth';
import { ROUTES } from '../lib/routes';
import Logo from './Logo';
import ParticleField from './ParticleField';

const menus = NAV_ITEMS.filter((item) => item.kind === 'menu');
const links = [
  { label: 'Home', to: ROUTES.home },
  ...menus[0].children,
  ...NAV_ITEMS.filter((item) => item.kind === 'link'),
];

const HEXAGON = '50,2 92,26 92,74 50,98 8,74 8,26';

function Hexa({ className }: { className: string }) {
  return <span className={`hexa ${className}`}><i /><i /><i /></span>;
}

export default function Footer() {
  const [footer, onScreen] = useOnScreen<HTMLElement>();
  const body = usePointerDepth<HTMLDivElement>();

  return (
    <footer ref={footer} className="footer" data-moving={onScreen}>
      <div className="footer__body" ref={body}>
        <div className="footer__scene" aria-hidden="true"><div className="footer__comb"><i /><i /><i /></div></div>
        <ParticleField active={onScreen} />
        <div className="container">
          <div className="footer__grid">
            <div className="footer__intro">
              <div className="emblem">
                <div className="emblem__plate" aria-hidden="true">
                  {[1, 2, 3].map((ring) => <svg key={ring} viewBox="0 0 100 100"><polygon points={HEXAGON} vectorEffect="non-scaling-stroke" /></svg>)}
                  <i />
                  <Hexa className="hexa--a" />
                  <Hexa className="hexa--b" />
                </div>
                <Logo />
              </div>
              <p>Empowering aspiring professionals with industry-focused software training, hands-on real-time projects, expert mentorship, and dedicated placement support. From your first lesson to your dream job, we're here to shape your career.</p>
              <p className="footer__cities">Chennai <span>|</span> Bengaluru</p>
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
      </div>
    </footer>
  );
}
