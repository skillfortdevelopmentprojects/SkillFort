import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROGRAMS } from '../../data/programs';
import { ROUTES } from '../../lib/routes';
import CourseLists from '../courses/CourseLists';

/** The home page's course rows. Recommendations follow the starting point chosen further up the page. */
export default function CourseRows({ path }: { path: string }) {
  return (
    <div className="section courses" id="courses">
      <div className="container">
        <h2 className="courses__title">What to learn <span className="gold">next</span></h2>
        <CourseLists path={path} />
        <p className="courses__all">
          <Link to={ROUTES.programs} className="button button--primary button--gold">Explore All {PROGRAMS.length} Programs <ArrowRight size={19} aria-hidden="true" /></Link>
        </p>
      </div>
    </div>
  );
}
