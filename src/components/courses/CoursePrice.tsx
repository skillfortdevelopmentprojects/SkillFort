import type { Program } from '../../data/programs';
import { rupees, saving } from '../../lib/price';

/** The fee, what it was before, and the discount, worked out the same way everywhere. */
export default function CoursePrice({ program: { price }, detailed }: { program: Program; detailed?: boolean }) {
  if (!price) return <p className="price"><span>Ask us for the fee</span></p>;
  const reduced = saving(price);
  return (
    <p className="price" data-detailed={detailed}>
      <strong><span className="sr-only">Price </span>{rupees(price.current)}</strong>
      {reduced && <s><span className="sr-only">Before </span>{rupees(price.original!)}</s>}
      {reduced && <b>{reduced.percent}% off</b>}
      {reduced && detailed && <span>You save {rupees(reduced.amount)}</span>}
    </p>
  );
}
