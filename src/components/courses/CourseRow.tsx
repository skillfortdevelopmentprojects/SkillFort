import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Program } from '../../data/programs';
import { useCardReveal } from '../../hooks/useCardReveal';
import CourseCard from './CourseCard';

interface CourseRowProps {
  title: ReactNode;
  lead: string;
  programs: Program[];
  allTo: string;
}

/** A row of courses that scrolls sideways by swipe, trackpad or its two arrows. */
export default function CourseRow({ title, lead, programs, allTo }: CourseRowProps) {
  const id = useId();
  const view = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });
  useCardReveal(view);

  useEffect(() => {
    const row = rail.current!;
    const read = () => {
      const start = row.scrollLeft < 8;
      const end = row.scrollLeft > row.scrollWidth - row.clientWidth - 8;
      setEnds((now) => (now.start === start && now.end === end ? now : { start, end }));
    };
    const resize = new ResizeObserver(read);
    resize.observe(row);
    row.addEventListener('scroll', read, { passive: true });
    return () => {
      resize.disconnect();
      row.removeEventListener('scroll', read);
    };
  }, [programs]);

  /** Moves by as many cards as fit, so nothing is skipped. */
  const page = (direction: 1 | -1) => {
    const row = rail.current!;
    const [first, second] = row.children as unknown as HTMLElement[];
    const step = second ? second.offsetLeft - first.offsetLeft : row.clientWidth;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollBy({ left: direction * step * Math.max(1, Math.floor((row.clientWidth + 1) / step)), behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section className="course-row" aria-labelledby={id}>
      <div className="course-row__head">
        <div>
          <h2 id={id}>{title}</h2>
          <p>{lead}</p>
        </div>
        <Link to={allTo} className="text-link">See all<span className="sr-only"> courses like these</span> <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
      <div className="course-row__view" ref={view}>
        <ul className="course-rail" ref={rail}>
          {programs.map((program) => <CourseCard key={program.slug} program={program} />)}
        </ul>
      </div>
      {/* Dimmed rather than disabled at the ends, so keyboard focus is not lost. */}
      <button type="button" className="course-row__arrow course-row__arrow--back" aria-disabled={ends.start} onClick={() => page(-1)} aria-label="Previous courses"><ChevronLeft size={26} aria-hidden="true" /></button>
      <button type="button" className="course-row__arrow" aria-disabled={ends.end} onClick={() => page(1)} aria-label="Next courses"><ChevronRight size={26} aria-hidden="true" /></button>
    </section>
  );
}
