import { ArrowRight, ChevronDown } from 'lucide-react';
import type { CSSProperties } from 'react';
import { JOURNEY_PROFILES } from '../../data/journeyProfiles';
import type { CareerPath } from '../../data/paths';
import { usePointerDepth } from '../../hooks/usePointerDepth';
import PathPhoto from './PathPhoto';

interface PathCardProps {
  path: CareerPath;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}

/** One starting point, as a tab. Hovering or choosing it turns the person into the IT professional. */
export default function PathCard({ path: { id, label, teaser, steps, icon: Icon }, index, isSelected, onSelect }: PathCardProps) {
  const card = usePointerDepth<HTMLButtonElement>();
  const changes = JOURNEY_PROFILES.some((profile) => profile.id === id);

  return (
    <div className="path-slot" role="presentation" style={{ '--index': index } as CSSProperties}>
      <button
        ref={card}
        id={`tab-${id}`}
        type="button"
        role="tab"
        className="path-card"
        aria-selected={isSelected}
        aria-controls="path-panel"
        tabIndex={isSelected ? 0 : -1}
        onClick={onSelect}
      >
        <span className="path-card__scene" aria-hidden="true">
          <span className="path-card__people">
            <span className="path-card__disc" />
            {changes ? (
              <>
                <PathPhoto name={`${id}-before`} role="before" />
                <PathPhoto name={`${id}-after`} role="after" />
              </>
            ) : (
              <PathPhoto name={id} role="only" />
            )}
          </span>
          <span className="path-card__count">{steps.length} steps</span>
        </span>
        <span className="path-card__icon"><Icon size={21} aria-hidden="true" /></span>
        <span className="path-card__text">
          <strong>{label}</strong>
          <span>{teaser}</span>
        </span>
        <span className="path-card__more">
          {isSelected ? <>Your plan <ChevronDown size={17} aria-hidden="true" /></> : <>See plan <ArrowRight size={17} aria-hidden="true" /></>}
        </span>
      </button>
    </div>
  );
}
