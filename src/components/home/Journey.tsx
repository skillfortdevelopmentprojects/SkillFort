import { ArrowRight, CalendarCheck, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { JOURNEY_PROFILES } from '../../data/journeyProfiles';
import { usePointerDepth } from '../../hooks/usePointerDepth';
import { useScrollStory } from '../../hooks/useScrollStory';
import { ROUTES } from '../../lib/routes';
import JourneyScene from './JourneyScene';
import { drawJourney, resetJourney } from './drawJourney';

/** A pinned section: scrolling walks five people into the SkillFort building and out again as IT professionals. */
export default function Journey({ onChoosePath }: { onChoosePath: (id: string) => void }) {
  const [{ started, passed }, setReached] = useState({ started: 1, passed: 0 });
  const [lit, setLit] = useState<string | null>(null);
  const position = useRef(0);
  const stage = usePointerDepth<HTMLDivElement>();
  const section = useScrollStory<HTMLElement>((progress) => {
    position.current = progress;
    if (!stage.current) return;
    const next = drawJourney(stage.current, progress);
    setReached((now) => (now.started === next.started && now.passed === next.passed ? now : next));
  });

  // The headline changes height once its font arrives, and the people stand below it.
  useEffect(() => {
    let current = true;
    document.fonts.ready.then(() => {
      if (!current || !stage.current) return;
      resetJourney(stage.current);
      drawJourney(stage.current, position.current);
    });
    return () => {
      current = false;
    };
  }, [stage]);

  return (
    <section className="journey" ref={section} aria-labelledby="journey-title">
      <div className="journey__stage" ref={stage}>
        <JourneyScene lit={lit} onLight={setLit} onChoosePath={onChoosePath} />
        <div className="container journey__copy">
          <h2 id="journey-title">
            <span>Walk in as you are.</span>{' '}
            <span className="gold">Walk out in IT.</span>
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
                  data-lit={lit === id}
                  onClick={() => onChoosePath(id)}
                  onPointerEnter={() => setLit(id)}
                  onPointerLeave={() => setLit(null)}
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
