import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AdvisorBand from '../components/AdvisorBand';
import FilterChips from '../components/FilterChips';
import PageHero from '../components/PageHero';
import TiltCard from '../components/TiltCard';
import { PROGRAM_CATEGORIES, PROGRAMS } from '../data/programs';
import { usePageMeta } from '../hooks/usePageMeta';
import { ROUTES } from '../lib/routes';

const FILTERS = ['All', ...PROGRAM_CATEGORIES] as const;

export default function ProgramsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const shown = PROGRAMS.filter(({ category }) => filter === 'All' || category === filter);
  usePageMeta('Our Programs', 'Fifteen software courses in full stack, data, AI, cloud, security, testing and digital marketing.');

  return (
    <>
      <PageHero title="Our programs" lead="Fifteen courses, online or on campus. Every one starts from the fundamentals and ends with work you can show." />
      <section className="section section--tight" aria-label="Courses">
        <div className="container">
          <FilterChips label="Filter by subject" options={FILTERS} value={filter} onChange={setFilter} />
          <p className="sr-only" role="status">{shown.length} courses shown</p>
          <ul className="card-grid">
            {shown.map((program) => (
              <TiltCard key={program.slug} id={program.slug}>
                <h2 className="card-title">{program.name}</h2>
                <p className="muted">{program.summary}</p>
                <ul className="topics" aria-label="Topics">
                  {program.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
                <p className="card-foot"><strong>Leads to</strong> {program.roles}</p>
                <Link to={`${ROUTES.advisor}?program=${program.slug}`} className="text-link">
                  Ask about this course<span className="sr-only">: {program.name}</span> <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </TiltCard>
            ))}
          </ul>
        </div>
      </section>
      <AdvisorBand />
    </>
  );
}
