import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { courseDays, type Program } from '../../data/programs';
import { ROUTES } from '../../lib/routes';
import TiltCard from '../TiltCard';

/** One course on the home page. The whole card opens the advisor form with that course chosen. */
export default function CourseCard({ program }: { program: Program }) {
  const { slug, name, category, summary, topics, roles, lessons } = program;
  return (
    <TiltCard className="course">
      <p className="course__stat"><strong>{lessons}</strong> lessons</p>
      <p className="course__stat course__stat--days"><strong>{courseDays(program)}</strong> days</p>
      <div className="course__body">
        <p className="course__category">{category}</p>
        <h3>{name}</h3>
        <p className="course__summary">{summary}</p>
        <ul className="course__topics" aria-label="Topics">{topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
        <p className="course__roles"><span>Leads to</span> {roles}</p>
        <Link to={`${ROUTES.advisor}?program=${slug}`} className="text-link course__link">
          Ask about this course<span className="sr-only">: {name}</span> <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </TiltCard>
  );
}
