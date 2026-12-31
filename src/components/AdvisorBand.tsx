import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CAREER_PATHS, type CareerPath } from '../data/paths';
import { SITE, telHref } from '../data/site';
import { useOnScreen } from '../hooks/useOnScreen';
import { usePointerDepth } from '../hooks/usePointerDepth';
import { useScrollEntrance } from '../hooks/useScrollEntrance';
import { ROUTES } from '../lib/routes';
import Compass from './Compass';

/** Glowing dots: across %, down %, size in px, seconds per drift. Kept away from a regular grid on purpose. */
const SPARKS = [
  [4, 22, 5, 9], [11, 78, 4, 12], [19, 10, 3, 10], [27, 90, 6, 13], [36, 16, 4, 11], [44, 70, 3, 9],
  [51, 30, 5, 14], [58, 92, 4, 10], [66, 8, 6, 12], [75, 54, 3, 11], [84, 88, 5, 13], [91, 14, 4, 9], [97, 62, 5, 12],
];

function Cube({ className }: { className: string }) {
  return <div className={`cube ${className}`}><div>{Array.from({ length: 6 }, (_, face) => <i key={face} />)}</div></div>;
}

const loadAnimation = () => import('./animateGuide').then((module) => module.animateGuide);

/** A glass card that leans towards the pointer, with a light that follows it. */
function PathCard({ path: { id, label, icon: Icon } }: { path: CareerPath }) {
  const card = usePointerDepth<HTMLLIElement>();
  return (
    <li ref={card}>
      <Link to={`${ROUTES.advisor}?path=${id}`}>
        <span><Icon size={21} aria-hidden="true" /></span>{label}
        <ArrowUpRight className="guide__arrow" size={17} aria-hidden="true" />
      </Link>
    </li>
  );
}

/** On most pages: help for visitors who have not decided yet. */
export default function AdvisorBand() {
  const [section, onScreen] = useOnScreen<HTMLElement>();
  const panel = usePointerDepth<HTMLDivElement>();
  useScrollEntrance(section, loadAnimation);

  return (
    <section ref={section} className="container guide" data-moving={onScreen} aria-labelledby="guide-title">
      <div className="guide__panel" ref={panel}>
        <div className="guide__scene" aria-hidden="true">
          <div className="guide__light" />
          <div className="guide__light guide__light--cool" />
          <div className="guide__lines" />
          <Cube className="cube--large" />
          <Cube className="cube--small" />
          <div className="guide__ball" />
          {SPARKS.map(([x, y, size, time]) => (
            <b key={x} style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, '--time': `${time}s` } as CSSProperties} />
          ))}
        </div>
        <div className="guide__copy">
          <h2 id="guide-title">Not sure <span className="gold">which way to go?</span></h2>
          <p>Tell a career advisor where you are today. You will get a straight answer about the course, the time it takes and what comes after.</p>
          <div className="button-row">
            <Link to={ROUTES.advisor} className="button button--primary guide__cta">Talk to our career expert <ArrowRight size={19} aria-hidden="true" /></Link>
            <a href={telHref(SITE.phone)} className="button button--outline"><Phone size={18} aria-hidden="true" /> {SITE.phone}</a>
          </div>
        </div>
        <div className="guide__stage">
          <Compass area={panel} />
          <ul className="guide__paths" aria-label="Ask about your situation">
            {CAREER_PATHS.map((path) => <PathCard key={path.id} path={path} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}
