import { BadgeCheck, Flame, TrendingUp } from 'lucide-react';
import type { Program } from '../../data/programs';

const ICONS = { Premium: BadgeCheck, Trending: TrendingUp, 'Hot & New': Flame };

export default function Badge({ badge }: { badge: NonNullable<Program['badge']> }) {
  const Icon = ICONS[badge];
  return <span className="course__badge" data-badge={badge}><Icon size={15} aria-hidden="true" /> {badge}</span>;
}
