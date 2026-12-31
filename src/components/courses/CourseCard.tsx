import { BookOpen, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Program } from '../../data/programs';
import { usePointerDepth } from '../../hooks/usePointerDepth';
import { courseHref } from '../../lib/routes';
import Badge from './Badge';
import CoursePhoto from './CoursePhoto';
import CoursePrice from './CoursePrice';
import Rating from './Rating';
import { BuyButton, CartButton, WishlistButton } from './ShopButtons';

/** One course. The title opens its details page, and its link covers the card. */
export default function CourseCard({ program, id }: { program: Program; id?: string }) {
  const { slug, name, category, summary, badge, rating, weeks, lessons } = program;
  const card = usePointerDepth<HTMLElement>();
  return (
    <li id={id} className="course-slot">
      <article className="course" ref={card}>
        <div className="course__media"><CoursePhoto slug={slug} /><span className="course__modes">Online &amp; Offline</span></div>
        <div className="course__tags">{badge && <Badge badge={badge} />}<span>{category}</span></div>
        <h3><Link to={courseHref(slug)}>{name}</Link></h3>
        <p className="course__summary">{summary}</p>
        <Rating rating={rating} />
        <p className="course__facts"><span><Clock size={15} aria-hidden="true" /> {weeks} weeks</span><span><BookOpen size={15} aria-hidden="true" /> {lessons} lessons</span></p>
        <div className="course__foot">
          <CoursePrice program={program} />
          <div className="course__buttons">
            <CartButton program={program} className="course__cart" />
            <BuyButton program={program} className="course__buy" />
          </div>
        </div>
        <WishlistButton program={program} className="course__save" />
      </article>
    </li>
  );
}
