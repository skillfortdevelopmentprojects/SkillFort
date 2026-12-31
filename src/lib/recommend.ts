import { CAREER_PATHS } from '../data/paths';
import { PROGRAMS, type Program, type ProgramCategory } from '../data/programs';
import type { Shop } from './shop';

/** Subjects that suit each starting point, best first, and whether courses should start from the basics. */
const FIT: Record<string, { subjects: ProgramCategory[]; basics: boolean }> = {
  fresher: { subjects: ['Full stack', 'Data', 'Testing'], basics: true },
  'career-gap': { subjects: ['Testing', 'Data', 'Full stack'], basics: true },
  'non-it': { subjects: ['Data', 'Testing', 'Marketing', 'Enterprise'], basics: true },
  'better-package': { subjects: ['AI', 'Cloud and security', 'Data'], basics: false },
  'domain-change': { subjects: ['Data', 'Cloud and security', 'AI'], basics: false },
  upskill: { subjects: ['AI', 'Cloud and security', 'Testing'], basics: false },
};

/** Ranks courses by the visitor's starting point and by the subjects of courses they have saved. */
export function recommend(path: string, { cart, wishlist }: Shop, count = 8): Program[] {
  const { subjects, basics } = FIT[path] ?? FIT[CAREER_PATHS[0].id];
  const liked = PROGRAMS.filter(({ slug }) => cart.includes(slug) || wishlist.includes(slug)).map(({ category }) => category);
  const score = ({ category, level }: Program) => {
    const rank = subjects.indexOf(category);
    return (rank < 0 ? 0 : (subjects.length - rank) * 2) + (level.startsWith('Beginner') === basics ? 3 : 0) + (liked.includes(category) ? 5 : 0);
  };
  return PROGRAMS.filter(({ slug }) => !cart.includes(slug))
    .map((program) => ({ program, points: score(program) }))
    .sort((a, b) => b.points - a.points)
    .slice(0, count)
    .map(({ program }) => program);
}

/** Other courses in the same subject. */
export const related = ({ slug, category }: Program) => PROGRAMS.filter((other) => other.category === category && other.slug !== slug);

/** Says in words what the recommendations are based on. */
export function recommendedFor(path: string, { cart, wishlist }: Shop) {
  const label = (CAREER_PATHS.find(({ id }) => id === path) ?? CAREER_PATHS[0]).label;
  return `Picked for your starting point, ${label}${cart.length || wishlist.length ? ', and the courses you saved' : ''}.`;
}
