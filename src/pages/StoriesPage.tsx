import { useState } from 'react';
import AdvisorBand from '../components/AdvisorBand';
import FilterChips from '../components/FilterChips';
import PageHero from '../components/PageHero';
import { STORIES, STORY_FIELDS } from '../data/stories';
import { usePageMeta } from '../hooks/usePageMeta';

const FILTERS = ['All', ...STORY_FIELDS] as const;

export default function StoriesPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const shown = STORIES.filter(({ field }) => filter === 'All' || field === filter);
  usePageMeta('Success Stories', 'Meet SkillFort learners placed at Amazon, Accenture, Deloitte, IBM, EY, PwC and more.');

  return (
    <>
      <PageHero title="Success stories" lead={`${STORIES.length} of the 1,000+ people we have placed: where they studied, the job they took and what it pays.`} />
      <section className="section section--tight" aria-label="Stories">
        <div className="container">
          <FilterChips label="Filter by type of role" options={FILTERS} value={filter} onChange={setFilter} />
          <p className="sr-only" role="status">{shown.length} stories shown</p>
          <ul className="card-grid story-grid">
            {shown.map((story, index) => (
              <li key={story.slug} className="reveal">
                <img src={story.poster} alt={story.alt} width={384} height={384} loading={index < 6 ? 'eager' : 'lazy'} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <AdvisorBand />
    </>
  );
}
