import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Program } from '../../data/programs';
import { courseHref } from '../../lib/routes';
import CoursePhoto from '../courses/CoursePhoto';
import CoursePrice from '../courses/CoursePrice';

/** A course in the cart, the wishlist or at checkout. Its buttons go in `children`. */
export default function CartLine({ program, children }: { program: Program; children?: ReactNode }) {
  const { slug, name, weeks, lessons } = program;
  return (
    <li className="cart-line">
      <div className="cart-line__photo"><div className="course__media"><CoursePhoto slug={slug} sizes="180px" /></div></div>
      <div className="cart-line__text">
        <h3><Link to={courseHref(slug)}>{name}</Link></h3>
        <p>Recorded course: {lessons} video lessons, {weeks} weeks</p>
        <CoursePrice program={program} detailed />
      </div>
      {children && <div className="cart-line__actions">{children}</div>}
    </li>
  );
}
