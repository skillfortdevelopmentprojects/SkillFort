import { useState } from 'react';
import AdvisorBand from '../components/AdvisorBand';
import CampusGrid from '../components/CampusGrid';
import CompanyWall from '../components/CompanyWall';
import CourseShowcase from '../components/home/CourseShowcase';
import Hero from '../components/home/Hero';
import Journey from '../components/home/Journey';
import PathPicker from '../components/home/PathPicker';
import MentorStory from '../components/home/MentorStory';
import StoryRail from '../components/home/StoryRail';
import { CAREER_PATHS } from '../data/paths';
import { HIRING_COMPANIES } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  const [path, setPath] = useState(CAREER_PATHS[0].id);
  usePageMeta(
    'SkillFort | Software Training & Placements',
    'SkillFort trains freshers, career-gap candidates and working professionals for software careers, with live classes, real projects, a dedicated mentor and placement support.',
  );

  const choosePath = (id: string) => {
    setPath(id);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Small screens go straight to the plan, as the chosen card may be further down the grid.
    const target = innerWidth < 1000 ? 'path-panel' : 'paths';
    document.getElementById(target)?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' });
    document.getElementById(`tab-${id}`)?.focus({ preventScroll: true });
  };

  return (
    <>
      <Hero onChoosePath={choosePath} />
      <Journey onChoosePath={choosePath} />
      <PathPicker selected={path} onSelect={setPath} />
      <MentorStory />
      <CourseShowcase />

      <StoryRail />

      <section className="section section--tinted" aria-labelledby="companies-title">
        <div className="container">
          <div className="section-head">
            <h2 id="companies-title">{HIRING_COMPANIES} companies in our hiring network</h2>
            <p>Startups, product firms and multinationals. These are some of them.</p>
          </div>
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
