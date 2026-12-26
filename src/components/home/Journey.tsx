import { ArrowRight, CalendarCheck, Check } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { JOURNEY_PROFILES } from '../../data/journeyProfiles';
import { usePointerDepth } from '../../hooks/usePointerDepth';
import { useScrollStory } from '../../hooks/useScrollStory';
import { ROUTES } from '../../lib/routes';
import JourneyScene from './JourneyScene';
import { drawJourney } from './drawJourney';

/** A pinned section: scrolling walks five people through the SkillFort gate. */
export default function Journey({ onChoosePath }: { onChoosePath: (id: string) => void }) {
  const [{ started, passed }, setReached] = useState({ started: 1, passed: 0 });
  const stage = usePointerDepth<HTMLDivElement>();
  const section = useScrollStory<HTMLElement>((progress) => {
    if (!stage.current) return;
    const next = drawJourney(stage.current, progress);
    setReached((now) => (now.started === next.started && now.passed === next.passed ? now : next));
  });

  return (
    <section className="journey" ref={section} aria-labelledby="journey-title">
      <div className="journey__stage" ref={stage}>
        <JourneyScene />
        <div className="container journey__copy">
          <h2 id="journey-title">
            Walk in as you are. <span className="gold">Walk out in IT.</span>
          </h2>
          <p className="journey__lead">Live classes, real projects and one mentor who stays with you from your resume to your offer letter.</p>
          <div className="button-row">
            <Link to={ROUTES.advisor} className="button button--primary button--gold">
              <CalendarCheck size={19} aria-hidden="true" /> Book a Free Demo
            </Link>
            <Link to={ROUTES.programs} className="button button--outline">
              Explore Programs <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="journey__wall">
          <div className="journey__progress" />
          <div className="container journey__paths">
            <p id="journey-paths">Where are you starting from?</p>
            <div className="journey__steps" role="group" aria-labelledby="journey-paths">
              {JOURNEY_PROFILES.map(({ id, label, icon: Icon }, index) => (
                <button
                  key={id}
                  type="button"
                  className="journey__step"
                  data-state={index < passed ? 'done' : index < started ? 'active' : 'waiting'}
                  onClick={() => onChoosePath(id)}
                >
                  <span className="journey__step-icon">
                    {index < passed ? <Check size={18} aria-hidden="true" /> : <Icon size={18} aria-hidden="true" />}
                  </span>
                  <span className="journey__step-label">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
