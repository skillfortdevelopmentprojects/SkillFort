import { Star } from 'lucide-react';

const FIVE = [0, 1, 2, 3, 4];

/** Five stars, filled to the exact average. */
export default function Stars({ value }: { value: number }) {
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
      <span>{FIVE.map((star) => <Star key={star} size={15} aria-hidden="true" />)}</span>
      <span style={{ width: `${(value / 5) * 100}%` }}>{FIVE.map((star) => <Star key={star} size={15} fill="currentColor" aria-hidden="true" />)}</span>
    </span>
  );
}
