import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROGRAMS } from '../../data/programs';
import { ROUTES } from '../../lib/routes';
import TiltCard from '../TiltCard';
import CourseCard from './CourseCard';

/** The courses shown on the home page, in order. Five of them, so the "explore" tile completes the grid. */
const FEATURED = ['ai-java-full-stack', 'ai-python-full-stack', 'data-analyst', 'agentic-ai', 'devops-aws'];

const featured = FEATURED.flatMap((slug) => PROGRAMS.filter((program) => program.slug === slug));
const remaining = PROGRAMS.length - featured.length;

export default function CourseShowcase() {
  return (
    <section className="section courses" aria-labelledby="programs-title">
      <div className="container">
        <div className="section-head courses__head reveal">
          <h2 id="programs-title">{PROGRAMS.length} courses, <span className="gold">taught by people who do the work</span></h2>
        </div>
        <ul className="courses__list">
          {featured.map((program) => <CourseCard key={program.slug} program={program} />)}
          <TiltCard className="course explore">
            <p className="explore__count" aria-hidden="true">+{remaining}</p>
            <h3>{remaining} more courses</h3>
            <p className="explore__text">Data science, testing, cyber security, SAP, digital marketing and others.</p>
            <Link to={ROUTES.programs} className="button button--ink course__link">Explore All Programs <ArrowRight size={19} aria-hidden="true" /></Link>
          </TiltCard>
        </ul>
      </div>
    </section>
  );
}
