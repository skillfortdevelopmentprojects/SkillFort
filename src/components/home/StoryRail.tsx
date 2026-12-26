import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import type { CSSProperties, FocusEvent } from 'react';
import { Link } from 'react-router-dom';
import { STORIES, type Story } from '../../data/stories';
import { COPIES, DWELL, useCarousel } from '../../hooks/useCarousel';
import { usePointerDepth } from '../../hooks/usePointerDepth';
import { ROUTES } from '../../lib/routes';

const FEATURED = STORIES.slice(0, 10);

interface StoryCardProps {
  story: Story & { poster: string; alt: string };
  current: boolean;
  /** The extra copies only make the row endless, so screen readers skip them. */
  copy: boolean;
  near: boolean;
}

function StoryCard({ story, current, copy, near }: StoryCardProps) {
  const card = usePointerDepth<HTMLDivElement>();
  return (
    <li className="poster" aria-hidden={copy || undefined} data-current={current}>
      <div className="poster__turn">
        <div className="poster__card" ref={card}>
          <img src={story.poster} alt={copy ? '' : story.alt} width={384} height={384} loading={near ? 'eager' : 'lazy'} draggable={false} />
        </div>
      </div>
    </li>
  );
}

/** Success stories that slide by themselves, and pause while someone is looking or swiping. */
export default function StoryRail() {
  const { rail, index, near, playing, running, move, show, setHeld, toggle } = useCarousel(FEATURED.length);
  // Only keyboard focus pauses the row; a mouse click on an arrow should not stop it for good.
  const onFocus = (event: FocusEvent) => setHeld(event.target.matches(':focus-visible'));

  return (
    <section className="section stories" aria-labelledby="stories-title" style={{ '--dwell': `${DWELL}ms` } as CSSProperties}>
      <div className="container section-head reveal">
        <h2 id="stories-title">They were where <span className="gold">you are now</span></h2>
        <p>Mechanical, commerce, electronics and computer science graduates, all working in software today.</p>
      </div>
      <div onFocus={onFocus} onBlur={() => setHeld(false)}>
        <ul
          className="rail"
          ref={rail}
          tabIndex={0}
          aria-label="Featured success stories"
          onPointerEnter={(event) => event.pointerType === 'mouse' && setHeld(true)}
          onPointerLeave={(event) => event.pointerType === 'mouse' && setHeld(false)}
        >
          {Array.from({ length: COPIES }, (_, copy) =>
            FEATURED.map((story, position) => (
              <StoryCard key={`${copy}-${story.slug}`} story={story} current={position === index} copy={copy !== 1} near={near} />
            )),
          )}
        </ul>
        <div className="container stories__controls">
          <button type="button" className="icon-button" onClick={() => move(-1)} aria-label="Previous stories"><ArrowLeft size={20} aria-hidden="true" /></button>
          <div className="dots" role="group" aria-label="Choose a story">
            {FEATURED.map(({ slug, name }, position) => (
              <button key={slug} type="button" aria-label={name} aria-current={position === index || undefined} onClick={() => show(position)}>
                <i>{position === index && running && <b />}</i>
              </button>
            ))}
          </div>
          <button type="button" className="icon-button" onClick={() => move(1)} aria-label="Next stories"><ArrowRight size={20} aria-hidden="true" /></button>
          <button type="button" className="icon-button stories__pause" onClick={toggle} aria-label={playing ? 'Pause sliding' : 'Start sliding'}>
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div className="container stories__all">
        <Link to={ROUTES.stories} className="text-link">See all 1000+ stories <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
