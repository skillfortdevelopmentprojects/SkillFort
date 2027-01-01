import { ArrowRight, BriefcaseBusiness, Building2, Clock, House, MapPin, MonitorPlay, Radio, UserRoundCheck, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import campusPhoto from '../../assets/learn-campus.webp';
import campusSmall from '../../assets/learn-campus-small.webp';
import homePhoto from '../../assets/learn-home.webp';
import homeSmall from '../../assets/learn-home-small.webp';
import { directionsHref, CAMPUSES, SITE } from '../../data/site';
import { usePointerDepth } from '../../hooks/usePointerDepth';
import { ROUTES } from '../../lib/routes';

const ONLINE = [
  { icon: Radio, text: 'Live online classes' },
  { icon: UserRoundCheck, text: 'Your own mentor' },
  { icon: BriefcaseBusiness, text: 'Real projects' },
  { icon: MonitorPlay, text: 'Free demo class first' },
];

interface VenueProps {
  icon: LucideIcon;
  title: string;
  text: string;
  photo: { large: string; small: string; alt: string };
  badge: ReactNode;
  action: ReactNode;
  children: ReactNode;
}

function Venue({ icon: Icon, title, text, photo, badge, action, children }: VenueProps) {
  const card = usePointerDepth<HTMLElement>();
  return (
    <div className="venue">
      <article className="venue__card" ref={card}>
        <div className="venue__photo">
          <img src={photo.large} srcSet={`${photo.small} 640w, ${photo.large} 1200w`} sizes="(min-width: 1240px) 600px, (min-width: 820px) 48vw, 92vw" alt={photo.alt} width={1200} height={800} loading="lazy" />
        </div>
        <div className="venue__panel">
          <p className="venue__badge">{badge}</p>
          <span className="venue__icon" aria-hidden="true"><Icon size={28} strokeWidth={1.9} /></span>
          <h3>{title}</h3>
          <p className="venue__text">{text}</p>
          <ul className="venue__list">{children}</ul>
          {action}
        </div>
      </article>
    </div>
  );
}

/** The two ways to attend: at a campus or online. */
export default function LearningPlaces() {
  return (
    <section className="section venues" aria-labelledby="campus-title">
      <div className="container">
        <div className="section-head reveal">
          <h2 id="campus-title">Visit a campus, or <span className="gold">join from home</span></h2>
          <p>Three campuses in Chennai and one in Bengaluru. Classes run from {SITE.hours}, in person and online.</p>
        </div>
        <div className="venues__pair">
          <Venue
            icon={Building2}
            title="Visit our campus"
            text="Meet the trainers and learn beside your batch. Choose a campus for directions."
            photo={{ large: campusPhoto, small: campusSmall, alt: 'Students gathered around a laptop in a lecture hall' }}
            badge={<><MapPin size={17} aria-hidden="true" /> {CAMPUSES.length} campuses</>}
            action={<Link to="#branches" className="button button--primary">Plan your visit <ArrowRight size={19} aria-hidden="true" /></Link>}
          >
            {CAMPUSES.map((campus) => (
              <li key={campus.name}>
                <a href={directionsHref(campus)} target="_blank" rel="noreferrer">
                  <MapPin size={18} aria-hidden="true" /><span>{campus.name.replace(' Campus', '')}<span className="sr-only"> campus, directions (opens in a new tab)</span></span>
                </a>
              </li>
            ))}
          </Venue>
          <Venue
            icon={House}
            title="Learn from home"
            text="Join the same courses online, from wherever you are, and keep your own routine."
            photo={{ large: homePhoto, small: homeSmall, alt: 'A learner wearing headphones, following a class on a laptop at home' }}
            badge={<><Clock size={17} aria-hidden="true" /> {'Learn Anytime. Grow Anytime.'}</>}
            action={<Link to={`${ROUTES.advisor}?mode=online`} className="button button--primary">Book a free online demo <ArrowRight size={19} aria-hidden="true" /></Link>}
          >
            {ONLINE.map(({ icon: Icon, text }) => (
              <li key={text}><Icon size={18} aria-hidden="true" /><span>{text}</span></li>
            ))}
          </Venue>
        </div>
      </div>
    </section>
  );
}
