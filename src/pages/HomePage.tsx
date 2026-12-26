import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AdvisorBand from '../components/AdvisorBand';
import CampusGrid from '../components/CampusGrid';
import CompanyWall from '../components/CompanyWall';
import Hero from '../components/home/Hero';
import PathPicker from '../components/home/PathPicker';
import PlacementTrack from '../components/home/PlacementTrack';
import StoryRail from '../components/home/StoryRail';
import { CAREER_PATHS } from '../data/paths';
import { PROGRAM_CATEGORIES, PROGRAMS } from '../data/programs';
import { usePageMeta } from '../hooks/usePageMeta';
import { ROUTES } from '../lib/routes';

export default function HomePage() {
  const [path, setPath] = useState(CAREER_PATHS[0].id);
  usePageMeta(
    'SkillFort | Software Training & Placements',
    'SkillFort trains freshers, career-gap candidates and working professionals for software careers, with live classes, real projects, a dedicated mentor and placement support.',
  );

  const choosePath = (id: string) => {
    setPath(id);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('paths')?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' });
    document.getElementById(`tab-${id}`)?.focus({ preventScroll: true });
  };

  return (
    <>
      <Hero onChoosePath={choosePath} />
      <PathPicker selected={path} onSelect={setPath} />
      <PlacementTrack />

      <section className="section" aria-labelledby="programs-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <h2 id="programs-title">Fifteen courses, taught by people who do the work</h2>
            </div>
            <Link to={ROUTES.programs} className="text-link">Compare all programs <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <dl className="course-index">
            {PROGRAM_CATEGORIES.map((category) => (
              <div key={category} className="reveal">
                <dt>{category}</dt>
                <dd className="chips">
                  {PROGRAMS.filter((program) => program.category === category).map((program) => (
                    <Link key={program.slug} to={`${ROUTES.programs}#${program.slug}`} className="chip">{program.name}</Link>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <StoryRail />

      <section className="section section--tinted" aria-labelledby="companies-title">
        <div className="container">
          <div className="section-head"><h2 id="companies-title">Companies in our hiring network</h2></div>
          <CompanyWall />
        </div>
      </section>

      <section className="section" aria-labelledby="campus-title">
        <div className="container">
          <div className="section-head">
            <h2 id="campus-title">Visit a campus, or join from home</h2>
            <p>Three campuses in Chennai and one in Bengaluru. Classes run from 8:00 AM to 10:00 PM, in person and online.</p>
          </div>
          <CampusGrid />
        </div>
      </section>

      <AdvisorBand />
    </>
  );
}
