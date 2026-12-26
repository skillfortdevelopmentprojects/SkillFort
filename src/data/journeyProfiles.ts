import { CAREER_PATHS } from './paths';

const photos = import.meta.glob<string>('../assets/hero/*-{before,after}.webp', { eager: true, import: 'default' });

/** The five profiles in the journey section, in the order they arrive. `id` matches a career path. */
const PROFILES = [
  { id: 'fresher', file: 'fresher', label: 'Freshers' },
  { id: 'career-gap', file: 'career-gap', label: 'Career Gap' },
  { id: 'non-it', file: 'non-it', label: 'Non-IT to IT' },
  { id: 'better-package', file: 'better-package', label: 'Low Salary to High Salary' },
  { id: 'domain-change', file: 'domain-change', label: 'Domain Change' },
];

export const JOURNEY_PROFILES = PROFILES.map(({ id, file, label }) => ({
  id,
  label,
  icon: CAREER_PATHS.find((path) => path.id === id)!.icon,
  before: photos[`../assets/hero/${file}-before.webp`],
  after: photos[`../assets/hero/${file}-after.webp`],
}));
