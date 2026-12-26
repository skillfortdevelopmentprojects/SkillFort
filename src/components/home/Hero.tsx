import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { JOURNEY_PROFILES } from '../../data/journeyProfiles';
import { GOOGLE_RATING, HIRING_COMPANIES, SITE } from '../../data/site';
import { usePointerDepth } from '../../hooks/usePointerDepth';
import { ROUTES } from '../../lib/routes';
import PlacementBoard from './PlacementBoard';

const [TODAY, TOMORROW] = SITE.tagline.split(', ');
// Initials of placed learners from the success stories: Adharsh Keerthan, Vignesh Elangovan, Praveen Kumar.
const INITIALS = ['AK', 'VE', 'PK'];

export default function Hero({ onChoosePath }: { onChoosePath: (id: string) => void }) {
  const hero = usePointerDepth<HTMLElement>();

  return (
    <section className="hero" ref={hero}>
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__badge">
            <Sparkles size={16} aria-hidden="true" /> Your Upskilling Partner
            <span><Star size={14} fill="currentColor" aria-hidden="true" /> {GOOGLE_RATING} on Google</span>
          </p>
          <h1>
            Placement in{' '}
            <span className="hero__days">
              <span className="gold">45 Days</span>
              <svg className="hero__spark" viewBox="0 0 40 38" aria-hidden="true">
                <path pathLength={1} d="M4 30 18 5M18 34l7-12M29 25l6-10" />
              </svg>
            </span>
          </h1>
          <p className="hero__tagline">{TODAY}, <span className="gold">{TOMORROW}.</span></p>
          <p className="hero__lead">
            SkillFort helps freshers, career-gap candidates and working professionals switch to IT with live classes, real-time projects, 1:1 mentorship and placement support until the offer letter.
          </p>
          <div className="hero__paths" role="group" aria-label="Choose your starting point">
            {JOURNEY_PROFILES.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" className="hero__path" onClick={() => onChoosePath(id)}>
                <Icon size={17} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <div className="button-row">
            <Link to={ROUTES.advisor} className="button button--primary button--gold">
              Book a Free Demo <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <Link to={ROUTES.programs} className="button button--outline">Explore Programs</Link>
          </div>
          <Link to={ROUTES.stories} className="hero__proof">
            <span className="hero__faces" aria-hidden="true">
              {INITIALS.map((initials) => <span key={initials}>{initials}</span>)}
              <span>1k+</span>
            </span>
            <span>
              <strong>1,000+ learners placed</strong>
              <span className="muted">200+ current learners · {HIRING_COMPANIES} hiring companies</span>
            </span>
          </Link>
        </div>
        <PlacementBoard />
      </div>
    </section>
  );
}
