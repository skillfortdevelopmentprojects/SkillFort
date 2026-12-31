import { Award, Building2, BriefcaseBusiness, CalendarDays, Check, Clock, Languages, MapPin, MonitorPlay, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Program } from '../../data/programs';
import type { Syllabus } from '../../data/syllabus';
import { offlineHref, ROUTES } from '../../lib/routes';
import CoursePhoto from './CoursePhoto';
import CoursePrice from './CoursePrice';
import { BuyButton, CartButton, WishlistButton } from './ShopButtons';

/** The price and buttons that stay beside the course details. */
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
    <aside className="buy" aria-label="Join this course">
      <div className="course__media"><CoursePhoto slug={slug} sizes="(min-width: 1000px) 380px, 92vw" eager /></div>
      <div className="buy__body">
        <CoursePrice program={program} detailed />
        <ul className="buy__modes" aria-label="Ways to learn">
          <li><MonitorPlay size={18} aria-hidden="true" /> Online</li>
          <li><Building2 size={18} aria-hidden="true" /> Offline</li>
        </ul>
        <div className="buy__row">
          <CartButton program={program} className="button button--primary button--gold" />
          <WishlistButton program={program} className="buy__save" />
        </div>
        <BuyButton program={program} className="button button--outline" />
        <Link to={offlineHref(slug)} className="button buy__offline"><Building2 size={18} aria-hidden="true" /> Join offline batch</Link>
        <h2>This course includes</h2>
        <ul className="buy__includes">
          <li><CalendarDays size={18} aria-hidden="true" /> {weeks} weeks, {lessons} lessons</li>
          <li><Clock size={18} aria-hidden="true" /> {syllabus.effort}</li>
          <li><MapPin size={18} aria-hidden="true" /> {syllabus.mode}</li>
          <li><Languages size={18} aria-hidden="true" /> Tamil, Telugu and English</li>
          <li><BriefcaseBusiness size={18} aria-hidden="true" /> Placement support</li>
          <li><Award size={18} aria-hidden="true" /> Completion certificate</li>
        </ul>
        <div className="buy__foot">
          <Link to={`${ROUTES.advisor}?program=${slug}`} className="text-link">Book a free demo</Link>
          <button type="button" className="text-link" onClick={share}>{copied ? <Check size={17} aria-hidden="true" /> : <Share2 size={17} aria-hidden="true" />} <span role="status">{copied ? 'Link copied' : 'Share'}</span></button>
        </div>
      </div>
    </aside>
  );
}
