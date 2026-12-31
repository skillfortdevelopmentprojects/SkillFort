import { ArrowRight } from 'lucide-react';
import { useRef, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { CAREER_PATHS } from '../../data/paths';
import { useCardReveal } from '../../hooks/useCardReveal';
import { ROUTES } from '../../lib/routes';
import PathCard from './PathCard';

interface PathPickerProps {
  selected: string;
  onSelect: (id: string) => void;
}

export default function PathPicker({ selected, onSelect }: PathPickerProps) {
  const tabs = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const path = CAREER_PATHS.find(({ id }) => id === selected) ?? CAREER_PATHS[0];
  const PathIcon = path.icon;

  useCardReveal(tabs);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = CAREER_PATHS.indexOf(path);
    const next = CAREER_PATHS[(index + step + CAREER_PATHS.length) % CAREER_PATHS.length];
    onSelect(next.id);
    tabs.current?.querySelector<HTMLElement>(`#tab-${next.id}`)?.focus();
  };

  const choose = (id: string) => {
    onSelect(id);
    // On phones the plan sits below the cards, so bring it into view after a tap.
    if (panel.current && panel.current.getBoundingClientRect().top > innerHeight * 0.72) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.current.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' });
    }
  };

  return (
    <section className="section paths" id="paths" aria-labelledby="paths-title">
      <div className="container">
        <div className="section-head">
          <h2 id="paths-title">Pick your <span className="gold">starting point</span></h2>
          <p>A fresher and someone with eight years of experience need different things, so each path is built differently.</p>
        </div>
        <div className="paths__cards" role="tablist" aria-label="Career starting points" ref={tabs} onKeyDown={onKeyDown}>
          {CAREER_PATHS.map((item, index) => (
            <PathCard key={item.id} path={item} index={index} isSelected={item === path} onSelect={() => choose(item.id)} />
          ))}
        </div>
        <div className="paths__panel" id="path-panel" role="tabpanel" aria-labelledby={`tab-${path.id}`} tabIndex={0} ref={panel}>
          <div className="paths__content" key={path.id}>
            <div className="paths__intro">
              <div>
                <p className="paths__label"><PathIcon size={18} aria-hidden="true" /> {path.label}</p>
                <h3>{path.approach}</h3>
                <p className="muted">{path.who}</p>
              </div>
              <Link to={`${ROUTES.advisor}?path=${path.id}`} className="button button--primary button--gold">
                Talk to an advisor <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <ol className="steps">
              {path.steps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
