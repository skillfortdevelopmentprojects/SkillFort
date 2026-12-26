import { ArrowRight } from 'lucide-react';
import { useRef, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { CAREER_PATHS } from '../../data/paths';
import { ROUTES } from '../../lib/routes';

interface PathPickerProps {
  selected: string;
  onSelect: (id: string) => void;
}

export default function PathPicker({ selected, onSelect }: PathPickerProps) {
  const tabs = useRef<HTMLDivElement>(null);
  const path = CAREER_PATHS.find(({ id }) => id === selected) ?? CAREER_PATHS[0];

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = CAREER_PATHS.indexOf(path);
    const next = CAREER_PATHS[(index + step + CAREER_PATHS.length) % CAREER_PATHS.length];
    onSelect(next.id);
    tabs.current?.querySelector<HTMLElement>(`#tab-${next.id}`)?.focus();
  };

  return (
    <section className="section" id="paths" aria-labelledby="paths-title">
      <div className="container">
        <div className="section-head">
          <h2 id="paths-title">Pick your starting point</h2>
          <p>A fresher and someone with eight years of experience need different things, so each path is built differently.</p>
        </div>
        <div className="paths">
          <div className="paths__tabs" role="tablist" aria-label="Career starting points" ref={tabs} onKeyDown={onKeyDown}>
            {CAREER_PATHS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                id={`tab-${id}`}
                type="button"
                role="tab"
                className="paths__tab"
                aria-selected={id === path.id}
                aria-controls="path-panel"
                tabIndex={id === path.id ? 0 : -1}
                onClick={() => onSelect(id)}
              >
                <Icon size={20} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <div className="paths__panel" id="path-panel" role="tabpanel" aria-labelledby={`tab-${path.id}`} tabIndex={0}>
            <div className="paths__content" key={path.id}>
              <h3>{path.approach}</h3>
              <p className="muted">{path.who}</p>
              <ol className="steps">
                {path.steps.map((step) => (
                  <li key={step.title}>
                    <strong>{step.title}</strong>
                    <span>{step.text}</span>
                  </li>
                ))}
              </ol>
              <Link to={`${ROUTES.advisor}?path=${path.id}`} className="text-link">
                Talk to an advisor about this path <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
