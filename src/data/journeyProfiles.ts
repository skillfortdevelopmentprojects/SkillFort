import { CAREER_PATHS } from './paths';

const photos = import.meta.glob<string>('../assets/hero/*-{before,after}.webp', { eager: true, import: 'default' });

/** The five profiles in the journey section, in the order they arrive. Each id is a career path and a photo pair. */
const IDS = ['fresher', 'career-gap', 'non-it', 'better-package', 'domain-change'];

export const JOURNEY_PROFILES = IDS.map((id) => {
  const { label, icon } = CAREER_PATHS.find((path) => path.id === id)!;
  return { id, label, icon, before: photos[`../assets/hero/${id}-before.webp`], after: photos[`../assets/hero/${id}-after.webp`] };
});
