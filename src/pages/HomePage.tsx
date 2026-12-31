import { useState } from 'react';
import AdvisorBand from '../components/AdvisorBand';
import CourseRows from '../components/home/CourseRows';
import Hero from '../components/home/Hero';
import HiringNetwork from '../components/home/HiringNetwork';
import Journey from '../components/home/Journey';
import LearningPlaces from '../components/home/LearningPlaces';
import PathPicker from '../components/home/PathPicker';
import MentorStory from '../components/home/MentorStory';
import StoryRail from '../components/home/StoryRail';
import { CAREER_PATHS } from '../data/paths';
import { usePageMeta } from '../hooks/usePageMeta';
import { getShop, rememberPath } from '../lib/shop';

export default function HomePage() {
  const [path, setPath] = useState(() => getShop().path ?? CAREER_PATHS[0].id);
  usePageMeta(
    'SkillFort | Software Training & Placements',
    'SkillFort trains freshers, career-gap candidates and working professionals for software careers, with live classes, real projects, a dedicated mentor and placement support.',
  );

  const selectPath = (id: string) => {
    setPath(id);
    rememberPath(id);
  };
  const choosePath = (id: string) => {
    selectPath(id);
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
      <PathPicker selected={path} onSelect={selectPath} />
      <MentorStory />
      <CourseRows path={path} />

      <StoryRail />

      <HiringNetwork />

      <AdvisorBand />

      <LearningPlaces />
    </>
  );
}
