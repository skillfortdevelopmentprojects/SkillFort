import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import AdvisorBand from '../components/AdvisorBand';
import ClassesPanel from '../components/courses/ClassesPanel';
import CourseLists from '../components/courses/CourseLists';
import CourseCard from '../components/courses/CourseCard';
import LearningOptions from '../components/courses/LearningOptions';
import PageHero from '../components/PageHero';
import { PROGRAM_CATEGORIES, PROGRAMS, HOT_AND_NEW, TRENDING, type Program } from '../data/programs';
import { CAREER_PATHS } from '../data/paths';
import { SITE } from '../data/site';
import { useCardReveal } from '../hooks/useCardReveal';
import { usePageMeta } from '../hooks/usePageMeta';
import { recommend, recommendedFor } from '../lib/recommend';
import { courseHref } from '../lib/routes';
import { getShop } from '../lib/shop';

const VIEWS = { all: 'All programs', recommended: 'Recommended for you', trending: 'Trending courses', new: 'Hot & New courses' } as const;
type View = keyof typeof VIEWS;

const fee = ({ price }: Program) => price?.current ?? Infinity;
const SORTS: Record<string, { label: string; compare?: (a: Program, b: Program) => number }> = {
  featured: { label: 'Our order' },
  short: { label: 'Shortest first', compare: (a, b) => a.weeks - b.weeks },
  long: { label: 'Longest first', compare: (a, b) => b.weeks - a.weeks },
  name: { label: 'Name, A to Z', compare: (a, b) => a.name.replace(/^\W+/, '').localeCompare(b.name.replace(/^\W+/, '')) },
  // Offered only when the fees differ.
  ...(new Set(PROGRAMS.map(fee)).size > 1 && { price: { label: 'Lowest price', compare: (a: Program, b: Program) => fee(a) - fee(b) } }),
};

const text = ({ name, category, summary, topics, roles, level, trainer }: Program) => [name, category, summary, ...topics, roles, level, trainer?.name ?? ''].join(' ').toLowerCase();
const matches = (program: Program, words: string[]) => words.every((word) => text(program).includes(word));

/** Tells search engines what is taught here. */
const LISTING = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: PROGRAMS.map(({ slug, name, summary }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: { '@type': 'Course', name, url: new URL(courseHref(slug), location.origin).href, description: summary, provider: { '@type': 'Organization', name: 'SkillFort', email: SITE.email } },
  })),
});

export default function ProgramsPage() {
  usePageMeta('Our Programs', `${PROGRAMS.length} recorded video courses in full stack, data, AI, cloud, security, testing, SAP and digital marketing.`);
  // Every choice lives in the address, so a filtered list can be shared and survives going back.
  const [params, setParams] = useSearchParams();
  // Saved courses count from the next visit, so a card does not vanish while someone is using it.
  const [saved] = useState(getShop);
  const grid = useRef<HTMLUListElement>(null);
  const field = useRef<HTMLInputElement>(null);
  useCardReveal(grid);

  const view = (Object.keys(VIEWS) as View[]).find((key) => key === params.get('view')) ?? 'all';
  const subject = PROGRAM_CATEGORIES.find((category) => category === params.get('subject'));
  const sort = Object.keys(SORTS).find((key) => key === params.get('sort')) ?? 'featured';
  const query = params.get('q') ?? '';
  const path = saved.path ?? CAREER_PATHS[0].id;

  const set = (changes: Record<string, string | undefined>) => {
    // The address bar is up to date at once, while `params` can lag behind two quick choices and undo the first.
    const next = new URLSearchParams(location.search);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setParams(next, { replace: true, preventScrollReset: true });
  };

  // The field keeps its own text, as the address updates a moment after each key. It follows the address at other times.
  useEffect(() => {
    if (document.activeElement !== field.current) field.current!.value = query;
  }, [query]);

  // "See all" in a row further down swaps the list above it, so bring that list into view.
  const section = useRef<HTMLElement>(null);
  const shownView = useRef(view);
  useEffect(() => {
    if (shownView.current === view) return;
    shownView.current = view;
    if (section.current!.getBoundingClientRect().top < 0) section.current!.scrollIntoView();
  }, [view]);

  const found = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const pool = view === 'trending' ? TRENDING : view === 'new' ? HOT_AND_NEW : view === 'recommended' ? recommend(path, saved) : PROGRAMS;
    return pool.filter((program) => matches(program, words));
  }, [view, query, path, saved]);
  const { compare } = SORTS[sort];
  const inSubject = found.filter(({ category }) => !subject || category === subject);
  const shown = compare ? [...inSubject].sort(compare) : inSubject;
  const emptyField = () => {
    field.current!.value = '';
    field.current!.focus();
  };
  const clearSearch = () => {
    set({ q: undefined });
    emptyField();
  };
  const clear = () => {
    set({ view: undefined, subject: undefined, q: undefined });
    emptyField();
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: LISTING }} />
      <PageHero title="Our programs" lead={`Learn from ${PROGRAMS.length} courses, online or on campus. Search by skill, filter by subject, and save the ones that fit.`}>
        <form className="finder" role="search" onSubmit={(event) => event.preventDefault()}>
          <Search size={21} aria-hidden="true" />
          <input ref={field} type="search" defaultValue={query} onChange={(event) => set({ q: event.target.value || undefined })} placeholder="Search a course, skill or job" aria-label="Search courses" enterKeyHint="search" autoComplete="off" />
          {query && <button type="button" onClick={clearSearch} aria-label="Clear search"><X size={18} aria-hidden="true" /></button>}
        </form>
      </PageHero>
      <section ref={section} className="section section--tight discover" aria-labelledby="discover-title">
        <div className="container">
          <LearningOptions />
          <div className="discover__views" id="courses" role="group" aria-label="Choose a list">
            {(Object.keys(VIEWS) as View[]).map((key) => (
              <button key={key} type="button" aria-pressed={key === view} onClick={() => set({ view: key === 'all' ? undefined : key })}>{VIEWS[key]}</button>
            ))}
          </div>
          <div className="discover__subjects" role="group" aria-label="Filter by subject">
            {[undefined, ...PROGRAM_CATEGORIES].map((category) => {
              const count = category ? found.filter((program) => program.category === category).length : found.length;
              return (
                <button key={category ?? 'all'} type="button" className="chip" aria-pressed={category === subject} disabled={!count && category !== subject} onClick={() => set({ subject: category })}>
                  {category ?? 'All subjects'} <small>{count}</small>
                </button>
              );
            })}
          </div>
          {/* Someone who is searching or filtering wants the results, not the rows. */}
          {view === 'all' && !subject && !query && <div className="discover__rows"><CourseLists path={path} /></div>}
          <div className="discover__bar">
            <div>
              <h2 id="discover-title">{VIEWS[view]}</h2>
              <p role="status">{shown.length} {shown.length === 1 ? 'course' : 'courses'}{view === 'recommended' && `. ${recommendedFor(path, saved)}`}</p>
            </div>
            <label>Sort by
              <select value={sort} onChange={(event) => set({ sort: event.target.value === 'featured' ? undefined : event.target.value })}>
                {Object.entries(SORTS).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
              </select>
            </label>
          </div>
          <ul className="course-grid" ref={grid}>
            {shown.map((program) => <CourseCard key={program.slug} program={program} id={program.slug} />)}
          </ul>
          {!shown.length && (
            <div className="discover__none">
              <p><strong>No course matches that yet.</strong> Try another word, or look through everything we teach.</p>
              <button type="button" className="button button--primary" onClick={clear}>Show all programs</button>
            </div>
          )}
        </div>
      </section>
      <div className="container discover__classes"><ClassesPanel /></div>
      <AdvisorBand />
    </>
  );
}
