import type { Program } from '../../data/programs';
import Stars from './Stars';

/** The average with its stars and the number of ratings. Shows nothing until a course has real ratings. */
export default function Rating({ rating }: { rating: Program['rating'] }) {
  if (!rating) return null;
  return (
    <p className="rating">
      <strong aria-hidden="true">{rating.average.toFixed(1)}</strong> <Stars value={rating.average} /> <span>({rating.count.toLocaleString('en-IN')} ratings)</span>
    </p>
  );
}
