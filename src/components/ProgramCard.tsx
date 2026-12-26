import { ArrowRight, BriefcaseBusiness, ChartColumn, CloudCog, Code, Megaphone, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Program, ProgramCategory } from '../data/programs';
import { ROUTES } from '../lib/routes';
import TiltCard from './TiltCard';

const ICONS: Record<ProgramCategory, LucideIcon> = {
  'Full stack': Code,
  Data: ChartColumn,
  AI: Sparkles,
  'Cloud and security': CloudCog,
  Testing: ShieldCheck,
  Enterprise: BriefcaseBusiness,
  Marketing: Megaphone,
};

/** One course, as shown on the home page and the programs page. */
export default function ProgramCard({ program, headingLevel: Heading = 'h2' }: { program: Program; headingLevel?: 'h2' | 'h3' }) {
  const Icon = ICONS[program.category];
  return (
    <TiltCard id={program.slug}>
      <div className="program__top">
        <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
        <p className="program__meta"><strong>{program.weeks} weeks</strong> {program.level}</p>
      </div>
      <Heading className="card-title">{program.name}</Heading>
      <p className="muted">{program.summary}</p>
      <ul className="topics" aria-label="Topics">
        {program.topics.map((topic) => <li key={topic}>{topic}</li>)}
      </ul>
      <p className="card-foot"><strong>Leads to</strong> {program.roles}</p>
      <Link to={`${ROUTES.advisor}?program=${program.slug}`} className="text-link">
        Ask about this course<span className="sr-only">: {program.name}</span> <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </TiltCard>
  );
}
