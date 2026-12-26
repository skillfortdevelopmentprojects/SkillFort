import { BriefcaseBusiness, CalendarClock, GraduationCap, Layers, RefreshCw, TrendingUp, type LucideIcon } from 'lucide-react';
import { PROGRAMS } from './programs';

export interface CareerPath {
  id: string;
  label: string;
  /** A few words for the card. */
  teaser: string;
  icon: LucideIcon;
  who: string;
  approach: string;
  steps: { title: string; text: string }[];
}

const INTERVIEWS = { title: 'Interview preparation', text: 'Practise technical, manager, client and HR rounds with senior interview specialists.' };
const JOINING = { title: 'Offer and joining', text: 'We stay with you from the offer letter to your first day.' };
const MENTOR = { title: 'Your mentor', text: 'One mentor reviews your technical level, resume and mock interviews, and helps schedule real ones.' };

export const CAREER_PATHS: CareerPath[] = [
  {
    id: 'fresher',
    label: 'Freshers',
    teaser: 'Studying now or just graduated',
    icon: GraduationCap,
    who: 'You are studying now or have just finished your degree.',
    approach: 'Start with a course, then prove it on live projects during an internship.',
    steps: [
      { title: 'Course training', text: `Choose from ${PROGRAMS.length} in-demand courses.` },
      { title: 'Internship', text: 'Work on live projects and see how a real team runs.' },
      { title: 'Stipend and pre-placement', text: 'Strong interns can earn a stipend, and may be placed in the same company.' },
      { title: 'Certificate and support', text: 'Leave with certificates, interview help and guidance on current openings.' },
    ],
  },
  {
    id: 'career-gap',
    label: 'Career Gap',
    teaser: 'Coming back after a break',
    icon: CalendarClock,
    who: 'You have a break in your career, or graduated a while ago and are still looking.',
    approach: 'Bring your technical knowledge up to date, then go to interviews with a mentor behind you.',
    steps: [
      { title: 'Training', text: 'Sixty to ninety days of training with project exposure and current tools.' },
      { title: 'Dedicated mentor', text: 'One person supports you from your resume to your offer.' },
      INTERVIEWS,
      { title: 'After you join', text: 'Support continues for six months in your new role.' },
    ],
  },
  {
    id: 'non-it',
    label: 'Non-IT to IT',
    teaser: 'Moving over from a non-IT job',
    icon: BriefcaseBusiness,
    who: 'You work in a chat, email, calling, medical, sales or other non-IT role.',
    approach: 'We map what you already do to an IT role that suits it, and fill in the missing skills.',
    steps: [
      { title: 'Role analysis', text: 'We look at your current work and match it to a suitable IT role.' },
      { title: 'Role-based training', text: 'Learn what that role needs. Already skilled? You can go straight to placement.' },
      INTERVIEWS,
      JOINING,
    ],
  },
  {
    id: 'better-package',
    label: 'Low Salary to High Salary',
    teaser: 'In IT, but paid too little',
    icon: TrendingUp,
    who: 'You work in IT and your salary has not kept up with your experience.',
    approach: 'Find out where you stand, get past interview nerves and plan the switch properly.',
    steps: [MENTOR, INTERVIEWS, JOINING],
  },
  {
    id: 'domain-change',
    label: 'Domain Change',
    teaser: 'In IT, and want a new role',
    icon: RefreshCw,
    who: 'You work in IT and want a different role, such as testing to development or support to development.',
    approach: 'Keep the experience you have and build the case for your new domain.',
    steps: [MENTOR, INTERVIEWS, JOINING],
  },
  {
    id: 'upskill',
    label: 'Upskill',
    teaser: 'Happy in IT, want newer skills',
    icon: Layers,
    who: 'You are happy in IT and want current skills, especially in AI.',
    approach: 'Join a trainer-led batch and add project work if you want hands-on proof.',
    steps: [
      { title: 'Join a batch', text: 'Enrol in the course that fits your goal.' },
      { title: 'Training', text: 'Trainer-led sessions built on practical examples.' },
      { title: 'Project exposure', text: 'Optional project-oriented training on a real project.' },
      { title: 'Certificate', text: 'Finish with a course completion certificate.' },
    ],
  },
];
