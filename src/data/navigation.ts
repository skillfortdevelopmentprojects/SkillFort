import {
  BookOpen, CircleHelp, GraduationCap, Info, MessageSquare, Newspaper, Presentation, Trophy,
  type LucideIcon,
} from 'lucide-react';
import { ROUTES } from '../lib/routes';
import { PROGRAMS } from './programs';

export interface NavLeaf {
  label: string;
  to: string;
  icon: LucideIcon;
  description: string;
}

export type NavItem =
  | { kind: 'link'; label: string; to: string }
  | { kind: 'menu'; variant: 'list' | 'mega'; label: string; to?: string; children: NavLeaf[] };

export const NAV_ITEMS: NavItem[] = [
  {
    kind: 'menu',
    variant: 'list',
    label: 'Home',
    to: ROUTES.home,
    children: [
      { label: 'About', to: ROUTES.about, icon: Info, description: 'Who we are and where we teach' },
      { label: 'Contact', to: ROUTES.contact, icon: MessageSquare, description: 'Call, email or visit a campus' },
      { label: 'Blogs', to: ROUTES.blogs, icon: Newspaper, description: 'Career and interview advice' },
      { label: 'FAQ', to: ROUTES.faq, icon: CircleHelp, description: 'Quick answers before you join' },
    ],
  },
  {
    kind: 'menu',
    variant: 'mega',
    label: 'Explore',
    children: [
      { label: 'Free Learning', to: ROUTES.freeLearning, icon: BookOpen, description: 'Interview questions with clear answers, sorted by skill.' },
      { label: 'Free Master Class', to: ROUTES.masterClass, icon: Presentation, description: 'Sit in on a live session with a working trainer.' },
      { label: 'Challenges', to: ROUTES.challenges, icon: Trophy, description: 'Timed quizzes in aptitude, SQL, Java and Python.' },
      { label: 'Our Programs', to: ROUTES.programs, icon: GraduationCap, description: `${PROGRAMS.length} courses, from full stack to agentic AI.` },
    ],
  },
  { kind: 'link', label: 'Success Stories', to: ROUTES.stories },
  { kind: 'link', label: 'Why SkillFort', to: ROUTES.why },
];

export function isPathActive(pathname: string, to: string): boolean {
  return to === ROUTES.home ? pathname === to : pathname === to || pathname.startsWith(`${to}/`);
}

export function isItemActive(pathname: string, item: NavItem): boolean {
  if (item.to && isPathActive(pathname, item.to)) return true;
  return item.kind === 'menu' && item.children.some((child) => isPathActive(pathname, child.to));
}
