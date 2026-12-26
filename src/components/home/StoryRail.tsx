import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { STORIES } from '../../data/stories';
import { ROUTES } from '../../lib/routes';

const FEATURED = STORIES.slice(0, 10);

export default function StoryRail() {
  const rail = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) => {
    const card = rail.current?.firstElementChild;
    if (card) rail.current?.scrollBy({ left: direction * (card.clientWidth + 24), behavior: 'smooth' });
  };

  return (
    <section className="section stories" aria-labelledby="stories-title">
      <div className="container section-head section-head--row">
        <div>
          <h2 id="stories-title">They were where you are now</h2>
          <p>Mechanical, commerce, electronics and computer science graduates, all working in software today.</p>
        </div>
        <div className="button-row">
          <button type="button" className="icon-button" onClick={() => move(-1)} aria-label="Previous stories"><ArrowLeft size={20} aria-hidden="true" /></button>
          <button type="button" className="icon-button" onClick={() => move(1)} aria-label="Next stories"><ArrowRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
      <ul className="rail" ref={rail} tabIndex={0} aria-label="Featured success stories">
        {FEATURED.map((story) => (
          <li key={story.slug}>
            <img src={story.poster} alt={story.alt} width={384} height={384} loading="lazy" />
          </li>
        ))}
      </ul>
      <div className="container">
        <Link to={ROUTES.stories} className="text-link">See all {STORIES.length} stories <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
