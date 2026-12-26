import { BadgeCheck, CalendarCheck, Check, CirclePlay, FileCheck, Layers, MessagesSquare, Pause, Play, Star, type LucideIcon } from 'lucide-react';
import type { CSSProperties } from 'react';
import mark from '../../assets/mark.webp';
import { STATS } from '../../data/site';
import { DAYS, INTERVIEW_DAY, usePlacementDemo } from '../../hooks/usePlacementDemo';

const TASKS = [
  { icon: CirclePlay, title: 'Live class', text: 'Spring Boot · REST APIs', day: 14 },
  { icon: Layers, title: 'Real-time project', text: 'E-commerce order service', day: 28 },
  { icon: MessagesSquare, title: 'Mock interview', text: 'Technical round · Java', day: INTERVIEW_DAY },
];

const STAGES = [
  { from: DAYS, title: 'Offer received', text: 'Offer letter reviewed with your mentor' },
  { from: INTERVIEW_DAY, title: 'Interview ready', text: 'Resume reviewed · 4 mock rounds done' },
  { from: 28, title: 'Interview prep', text: 'Project done · resume in review' },
  { from: 14, title: 'Building', text: 'Classes done · project under way' },
  { from: 0, title: 'Learning', text: 'Live classes with your trainer' },
];

interface Note { icon: LucideIcon; title: string; when: string }
/** Example messages. The two cards take turns, so only one changes at a time. */
const NOTES: Note[][] = [
  [
    { icon: Check, title: 'Offer received', when: 'Just now' },
    { icon: FileCheck, title: 'Resume shortlisted', when: '2 min ago' },
    { icon: Layers, title: 'Project approved', when: '10 min ago' },
  ],
  [
    { icon: CalendarCheck, title: 'Interview scheduled', when: 'Tomorrow, 10:00 AM' },
    { icon: BadgeCheck, title: 'Mock round cleared', when: '5 min ago' },
    { icon: MessagesSquare, title: 'Mentor feedback', when: 'Just now' },
  ],
];

function taskState(day: number, due: number) {
  if (day < due) return { state: 'waiting', label: <>Day {due}</> };
  if (due === INTERVIEW_DAY && day < DAYS) return { state: 'today', label: <>Today</> };
  return { state: 'done', label: <><Check size={14} aria-hidden="true" /> Done</> };
}

/** The floating dashboard in the hero: a working example of a learner's plan, with sample notifications and our numbers. */
export default function PlacementBoard() {
  const { ref, day, setDay, turn, isPlaying, togglePlaying } = usePlacementDemo();
  const stage = STAGES.find(({ from }) => day >= from)!;

  return (
    <div className="board" ref={ref} data-playing={isPlaying}>
      <div className="board__world">
        <svg className="board__orbits" viewBox="0 0 600 600" aria-hidden="true">
          <ellipse cx="300" cy="300" rx="310" ry="112" />
          <ellipse cx="300" cy="300" rx="250" ry="128" transform="rotate(-38 300 300)" />
        </svg>
        <i className="board__orb" aria-hidden="true" />
        <i className="board__orb" aria-hidden="true" />

        <div className="plan" role="group" aria-label="Example placement plan">
          <div className="plan__top">
            <img src={mark} alt="" width={64} height={64} />
            <strong>Placement Track</strong>
            <button type="button" className="plan__live" onClick={togglePlaying} aria-label={isPlaying ? 'Pause live demo' : 'Play live demo'}>
              <i /> Live demo {isPlaying ? <Pause size={12} fill="currentColor" aria-hidden="true" /> : <Play size={12} fill="currentColor" aria-hidden="true" />}
            </button>
          </div>
          <div className="plan__progress">
            <div className="plan__ring">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="44" />
                <circle cx="50" cy="50" r="44" pathLength={1} style={{ strokeDashoffset: 1 - day / DAYS }} />
              </svg>
              <span><strong>Day {day}</strong> of {DAYS}</span>
            </div>
            <div className="plan__status">
              <span className="plan__label">Roadmap progress</span>
              <strong>{stage.title}</strong>
              <span>{stage.text}</span>
            </div>
            <input
              className="plan__range"
              type="range"
              min={0}
              max={DAYS}
              value={day}
              onChange={(event) => setDay(Number(event.target.value))}
              style={{ '--fill': `${(day / DAYS) * 100}%` } as CSSProperties}
              aria-label="Move through the 45 day plan"
              aria-valuetext={`Day ${day}, ${stage.title}`}
            />
          </div>
          <ul className="plan__tasks">
            {TASKS.map(({ icon: Icon, title, text, day: due }) => {
              const { state, label } = taskState(day, due);
              return (
                <li key={title}>
                  <button type="button" data-state={state} onClick={() => setDay(due)}>
                    <span className="plan__icon"><Icon size={19} aria-hidden="true" /></span>
                    <span><strong>{title}</strong>{text}</span>
                    <span className="plan__state" key={state}>{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {NOTES.map((notes, side) => {
          // Reaching day 45 brings the offer message straight back.
          const { icon: Icon, title, when } = side === 0 && day === DAYS ? notes[0] : notes[Math.floor((turn + side) / 2) % notes.length];
          return (
            <div key={side} className="note">
              <div className="note__card" key={title}>
                <span className="note__icon"><Icon size={18} strokeWidth={2.6} aria-hidden="true" /></span>
                <span><strong>{title}</strong>{when}</span>
              </div>
            </div>
          );
        })}

        <ul className="board__stats" aria-label="SkillFort in numbers">
          {STATS.map(({ value, label, icon: Icon }) => (
            <li key={label}>
              <span className="board__stat">
                {Icon && <span className="plan__icon"><Icon size={20} aria-hidden="true" /></span>}
                <span>
                  <strong>
                    {value}
                    {!Icon && <span className="board__stars" aria-hidden="true">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={12} fill="currentColor" />)}</span>}
                  </strong>
                  {label}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
