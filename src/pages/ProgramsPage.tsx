import { useState } from 'react';
import AdvisorBand from '../components/AdvisorBand';
import FilterChips from '../components/FilterChips';
import PageHero from '../components/PageHero';
import ProgramCard from '../components/ProgramCard';
import { PROGRAM_CATEGORIES, PROGRAMS } from '../data/programs';
import { usePageMeta } from '../hooks/usePageMeta';

const FILTERS = ['All', ...PROGRAM_CATEGORIES] as const;

export default function ProgramsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const shown = PROGRAMS.filter(({ category }) => filter === 'All' || category === filter);
  usePageMeta('Our Programs', `${PROGRAMS.length} software courses in full stack, data, AI, cloud, security, testing, SAP and digital marketing.`);

  return (
    <>
      <PageHero title="Our programs" lead={`${PROGRAMS.length} courses, online or on campus. Filter by subject, compare the time each one takes, and ask about any that fit.`} />
      <section className="section section--tight" aria-label="Courses">
        <div className="container">
          <FilterChips label="Filter by subject" options={FILTERS} value={filter} onChange={setFilter} />
          <p className="sr-only" role="status">{shown.length} courses shown</p>
          <ul className="card-grid">
            {shown.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </ul>
        </div>
      </section>
      <AdvisorBand />
    </>
  );
}
