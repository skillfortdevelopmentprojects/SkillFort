import { CalendarDays, Check, CirclePlay, Clock, Hammer, MonitorPlay, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Program } from '../../data/programs';
import type { Syllabus } from '../../data/syllabus';
import { ROUTES } from '../../lib/routes';
import CoursePhoto from './CoursePhoto';
import CoursePrice from './CoursePrice';
import { BuyButton, CartButton, WishlistButton } from './ShopButtons';

/** The fee and buttons that stay beside the course details. It sells the recorded course only. */
export default function BuyCard({ program, syllabus }: { program: Program; syllabus: Syllabus }) {
  const { slug, name, weeks, lessons } = program;
  const [copied, setCopied] = useState(false);
  const share = async () => {
    try {
      if (navigator.share) return await navigator.share({ title: `${name} at SkillFort`, url: location.href });
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
    } catch {
      // The visitor closed the share sheet, or the browser blocks copying. Nothing to undo either way.
    }
  };

  return (
    <aside className="buy" aria-label="Buy this course">
      <div className="course__media"><CoursePhoto slug={slug} sizes="(min-width: 1000px) 380px, 92vw" eager /></div>
      <div className="buy__body">
        <CoursePrice program={program} detailed />
        <BuyButton program={program} className="button button--primary button--gold buy__now" />
        <div className="buy__row">
          <CartButton program={program} className="button button--outline" />
          <WishlistButton program={program} className="buy__save" />
        </div>
        <h2>This course includes</h2>
        <ul className="buy__includes">
          <li><CirclePlay size={18} aria-hidden="true" /> {lessons} recorded video lessons</li>
          <li><MonitorPlay size={18} aria-hidden="true" /> Watch on the SkillFort LMS</li>
          <li><CalendarDays size={18} aria-hidden="true" /> {weeks} weeks of content</li>
          <li><Clock size={18} aria-hidden="true" /> Suggested pace: {syllabus.effort}</li>
          <li><Hammer size={18} aria-hidden="true" /> Capstone project</li>
        </ul>
        <p className="buy__note">Want a live trainer instead? Online and offline classes are separate. <a className="inline-link" href="#live-classes">Contact the office</a></p>
        <div className="buy__foot">
          <Link to={`${ROUTES.advisor}?program=${slug}`} className="text-link">Ask a question</Link>
          <button type="button" className="text-link" onClick={share}>{copied ? <Check size={17} aria-hidden="true" /> : <Share2 size={17} aria-hidden="true" />} <span role="status">{copied ? 'Link copied' : 'Share'}</span></button>
        </div>
      </div>
    </aside>
  );
}
