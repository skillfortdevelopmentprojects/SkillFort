import { BookOpen, CalendarDays, Check, ChevronRight, GraduationCap, Star, UserRound } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Badge from '../components/courses/Badge';
import BuyCard from '../components/courses/BuyCard';
import CoursePhoto from '../components/courses/CoursePhoto';
import CourseRow from '../components/courses/CourseRow';
import Curriculum from '../components/courses/Curriculum';
import Rating from '../components/courses/Rating';
import Stars from '../components/courses/Stars';
import Disclosure from '../components/Disclosure';
import { FAQ_GROUPS } from '../data/faqs';
import { CAREER_PATHS } from '../data/paths';
import { FEES_ARE_FINAL, PROGRAMS, type Program } from '../data/programs';
import { GOOGLE_RATING, SITE } from '../data/site';
import { storiesFor } from '../data/stories';
import { SYLLABUS } from '../data/syllabus';
import { useCardReveal } from '../hooks/useCardReveal';
import { usePageMeta } from '../hooks/usePageMeta';
import { recommend, recommendedFor, related } from '../lib/recommend';
import { rupees, saving } from '../lib/price';
import { ROUTES } from '../lib/routes';
import { getShop } from '../lib/shop';

const GENERAL_QUESTIONS = ['Do I need coding experience?', 'Are classes online or in person?', 'What time are classes?', 'Can I try a class before I decide?', 'What does placement support include?', 'Will I get a certificate?'];
const COMMON = FAQ_GROUPS.flatMap(({ items }) => items).filter(({ q }) => GENERAL_QUESTIONS.includes(q));

/** Course facts for search engines. Ratings and fees are left out until there are real ones. */
const listing = ({ name, summary, weeks, rating, price }: Program) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Course',
  name,
  description: summary,
  url: location.origin + location.pathname,
  provider: { '@type': 'Organization', name: 'SkillFort', email: SITE.email },
  hasCourseInstance: { '@type': 'CourseInstance', courseMode: ['onsite', 'online'], courseWorkload: `P${weeks}W` },
  ...(rating && { aggregateRating: { '@type': 'AggregateRating', ratingValue: rating.average, ratingCount: rating.count } }),
  ...(price && FEES_ARE_FINAL && { offers: { '@type': 'Offer', price: price.current, priceCurrency: 'INR', category: 'Paid' } }),
});

function CourseDetail({ program }: { program: Program }) {
  const { slug, name, category, summary, badge, rating, weeks, lessons, level, roles, trainer, reviews, price } = program;
  const reduced = price && saving(price);
  const syllabus = SYLLABUS[slug];
  usePageMeta(`${name} Course`, `${summary} ${weeks} weeks, ${lessons} lessons, with placement support.`);
  const main = useRef<HTMLDivElement>(null);
  useCardReveal(main);

  const [saved] = useState(getShop);
  const path = saved.path ?? CAREER_PATHS[0].id;
  const same = useMemo(() => related(program), [program]);
  const forYou = useMemo(() => recommend(path, saved, PROGRAMS.length).filter((other) => other !== program && !same.includes(other)).slice(0, 8), [path, saved, program, same]);
  const stories = storiesFor(slug);
  const questions = [
    { q: `How long is the ${name} course?`, a: `${weeks} weeks, at ${syllabus.effort}. It covers ${lessons} lessons in ${syllabus.modules.length} modules, ending with a capstone project.` },
    { q: 'Which jobs does it prepare me for?', a: `${roles}.` },
    ...(price ? [{ q: `What is the fee for ${name}?`, a: `${rupees(price.current)}${reduced ? `, reduced from ${rupees(price.original!)}. You save ${rupees(reduced.amount)}` : ''}.` }] : []),
    ...COMMON,
  ];

  return (
    <article className="detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: listing(program) }} />
      <header className="detail__banner">
        <CoursePhoto slug={slug} sizes="100vw" eager />
        <div className="container">
          <div className="detail__intro">
            <nav aria-label="Breadcrumb">
              <Link to={ROUTES.programs}>Our programs</Link> <ChevronRight size={16} aria-hidden="true" /> <Link to={`${ROUTES.programs}?subject=${encodeURIComponent(category)}`}>{category}</Link>
            </nav>
            <h1>{name}</h1>
            <p className="detail__lead">{summary}</p>
            {badge && <Badge badge={badge} />}
            <Rating rating={rating} />
            <ul className="detail__facts">
              <li><CalendarDays size={19} aria-hidden="true" /> {weeks} weeks</li>
              <li><BookOpen size={19} aria-hidden="true" /> {lessons} lessons</li>
              <li><GraduationCap size={19} aria-hidden="true" /> {level}</li>
            </ul>
            <p className="detail__google"><Star size={17} fill="currentColor" aria-hidden="true" /> SkillFort is rated {GOOGLE_RATING} out of 5 on Google</p>
          </div>
        </div>
      </header>

      <div className="container detail__body">
        <BuyCard program={program} syllabus={syllabus} />
        <div className="detail__main" ref={main}>
          <section className="detail__learn" aria-labelledby="learn">
            <h2 id="learn">What you'll be able to do</h2>
            <ul>{syllabus.outcomes.map((outcome) => <li key={outcome}><Check size={20} aria-hidden="true" /> {outcome}</li>)}</ul>
          </section>
          <section aria-labelledby="about">
            <h2 id="about">About this course</h2>
            <p>{syllabus.about}</p>
            <p>Leads to roles such as {roles}.</p>
          </section>
          <section aria-labelledby="content">
            <h2 id="content">Course content</h2>
            <Curriculum modules={syllabus.modules} />
          </section>
          <section aria-labelledby="skills">
            <h2 id="skills">Skills you'll learn</h2>
            <ul className="detail__chips">{syllabus.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            <h3>Tools you'll use</h3>
            <ul className="detail__chips detail__chips--plain">{syllabus.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          </section>
          <section aria-labelledby="trainer">
            <h2 id="trainer">Your trainer</h2>
            <div className="detail__trainer">
              <span><UserRound size={30} aria-hidden="true" /></span>
              {trainer ? (
                <div><h3>{trainer.name}</h3><p><strong>{trainer.role}, {trainer.years} years of experience</strong></p><p>{trainer.about}</p></div>
              ) : (
                <div><h3>Meet your trainer first</h3><p>Sit in on a free demo, online or at a campus, and ask about their experience before you decide.</p><Link to={`${ROUTES.advisor}?program=${slug}`} className="text-link">Book a free demo</Link></div>
              )}
            </div>
          </section>
          {reviews && reviews.length > 0 && (
            <section aria-labelledby="reviews">
              <h2 id="reviews">Student reviews</h2>
              <Rating rating={rating} />
              <ul className="detail__reviews">
                {reviews.map((review) => <li key={review.name}><Stars value={review.stars} /><blockquote>{review.text}</blockquote><strong>{review.name}</strong></li>)}
              </ul>
            </section>
          )}
          {stories.length > 0 && (
            <section aria-labelledby="stories">
              <h2 id="stories">SkillFort learners in these jobs</h2>
              <ul className="detail__stories">{stories.map(({ slug: story, poster, alt }) => <li key={story}><img src={poster} alt={alt} width={384} height={384} loading="lazy" /></li>)}</ul>
              <Link to={ROUTES.stories} className="text-link">See more success stories</Link>
            </section>
          )}
          <section aria-labelledby="questions">
            <h2 id="questions">Frequently asked questions</h2>
            <Disclosure items={questions} />
          </section>
        </div>
      </div>

      <div className="section courses detail__more">
        <div className="container">
          {same.length > 0 && <CourseRow title={<>Related <span className="gold">courses</span></>} lead={`More to learn in ${category === 'AI' ? 'AI' : category.toLowerCase()}.`} programs={same} allTo={`${ROUTES.programs}?subject=${encodeURIComponent(category)}`} />}
          <CourseRow title={<>Recommended <span className="gold">for you</span></>} lead={recommendedFor(path, saved)} programs={forYou} allTo={`${ROUTES.programs}?view=recommended`} />
        </div>
      </div>
    </article>
  );
}

export default function CourseDetailPage() {
  const { slug } = useParams();
  const program = PROGRAMS.find((course) => course.slug === slug);
  // A course that has moved or never existed leads to the full list.
  if (!program) return <Navigate to={ROUTES.programs} replace />;
  return <CourseDetail key={slug} program={program} />;
}
