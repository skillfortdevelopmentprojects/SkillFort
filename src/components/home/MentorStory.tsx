import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import photo from '../../assets/mentor.webp';
import photoSmall from '../../assets/mentor-small.webp';
import { MENTOR_STEPS } from '../../data/mentorSteps';
import { usePointerDepth } from '../../hooks/usePointerDepth';
import { useTimeline } from '../../hooks/useTimeline';
import MentorSketch from './MentorSketch';

const stageId = (sketch: string) => `mentor-step-${sketch}`;

function goTo(sketch: string) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(stageId(sketch))?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
}

function StageMedia({ children }: { children: ReactNode }) {
  const media = usePointerDepth<HTMLDivElement>();
  return <div className="stage__media" ref={media}>{children}</div>;
}

/** A mentor bar stays in view while the five things they handle scroll past, one full-width step at a time. */
export default function MentorStory() {
  const { ref, active } = useTimeline<HTMLElement>();
  const scene = usePointerDepth<HTMLDivElement>();
  const activeTitle = MENTOR_STEPS[active].title;
  const stateOf = (index: number) => (index < active ? 'done' : index === active ? 'active' : 'waiting');

  return (
    <section className="mentor" ref={ref} aria-labelledby="mentor-title">
      <div className="container mentor__intro">
        <div className="reveal">
          <h2 id="mentor-title">One mentor, <span className="gold">start to finish</span></h2>
          <p className="muted">
            The 45 Days Placement Program is for people with a career gap, and for those changing role, domain or package. Your mentor handles five things with you.
          </p>
        </div>
        <div className="mentor__scene reveal" ref={scene}>
          <i className="mentor__orb" aria-hidden="true" />
          <div className="mentor__photo">
            <img src={photo} srcSet={`${photoSmall} 640w, ${photo} 1200w`} sizes="(min-width: 820px) 600px, 92vw" alt="A mentor standing beside a learner, going through their work on a laptop" width={1200} height={844} loading="lazy" />
          </div>
        </div>
      </div>

      <div className="mentor__journey">
        <div className="mentor__dock">
          <div className="container mentor__bar">
            <div className="mentor__who">
              <img className="mentor__face" src={photoSmall} alt="" width={640} height={450} loading="lazy" />
              <span className="mentor__now">Your mentor helps with<strong key={activeTitle}>{activeTitle}</strong></span>
            </div>
            <nav className="mentor__nav" aria-label="Mentor steps">
              <span className="mentor__line" aria-hidden="true"><i data-fill /></span>
              {MENTOR_STEPS.map(({ sketch, icon: Icon, title }, index) => (
                <button key={sketch} type="button" title={title} aria-label={title} aria-current={index === active ? 'step' : undefined} data-state={stateOf(index)} onClick={() => goTo(sketch)}>
                  {index < active ? <Check size={20} strokeWidth={3} aria-hidden="true" /> : <Icon size={20} aria-hidden="true" />}
                </button>
              ))}
            </nav>
            <div className="mentor__dial">
              <span className="mentor__ring">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="44" />
                  <circle cx="50" cy="50" r="44" pathLength={1} data-fill />
                </svg>
                <strong>45</strong>
              </span>
              working days
            </div>
          </div>
          <span className="mentor__progress" aria-hidden="true"><i data-fill /></span>
        </div>

        <ol className="mentor__stages">
          {MENTOR_STEPS.map(({ sketch, icon: Icon, title, text, photo: large, photoSmall: small, alt }, index) => (
            <li key={sketch} id={stageId(sketch)} className="stage" data-step data-state={stateOf(index)}>
              <div className="container stage__grid">
                <div className="stage__copy">
                  <div className="stage__step"><span className="stage__icon"><Icon size={27} aria-hidden="true" /></span>Step {index + 1} of {MENTOR_STEPS.length}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <StageMedia>
                  <div className="stage__photo">
                    <img src={large} srcSet={`${small} 640w, ${large} 1100w`} sizes="(min-width: 1240px) 620px, (min-width: 820px) 50vw, 92vw" alt={alt} width={1100} height={734} loading="lazy" />
                  </div>
                  <MentorSketch kind={sketch} />
                </StageMedia>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
