import { Building2, Check, CirclePlay } from 'lucide-react';
import { PROGRAMS, type Program } from '../../data/programs';
import { isPriced, rupees } from '../../lib/price';
import { BuyButton } from './ShopButtons';

const PRICES = PROGRAMS.filter(isPriced).map(({ price }) => price.current);
const LOWEST = Math.min(...PRICES);
const VARIES = PRICES.some((price) => price !== LOWEST);

/** The two ways to learn, side by side: buy a recorded course here, or ask the office about live classes. Without a program it speaks for all of them. */
export default function LearningOptions({ program }: { program?: Program }) {
  const price = program ? program.price?.current : LOWEST;
  return (
    <section className="options" aria-labelledby="options-title">
      <h2 id="options-title">Two ways to learn</h2>
      <ul>
        <li className="option option--buy">
          <p className="option__tag">Option 1</p>
          <h3><CirclePlay size={24} aria-hidden="true" /> Purchase course</h3>
          <p className="option__cost">{price ? <>{!program && VARIES && <span>From</span>}<strong>{rupees(price)}</strong> {program ? 'for this course' : 'per course'}</> : 'Ask us for the price'}</p>
          <ul>
            <li><Check size={18} aria-hidden="true" /> Recorded video lessons on the LMS</li>
            <li><Check size={18} aria-hidden="true" /> Watch at your own pace, any time</li>
            <li><Check size={18} aria-hidden="true" /> Buy it here, on this website</li>
          </ul>
          {program ? <BuyButton program={program} className="button button--primary" /> : <a href="#courses" className="button button--primary">Choose a course</a>}
        </li>
        <li className="option">
          <p className="option__tag">Option 2</p>
          <h3><Building2 size={24} aria-hidden="true" /> Join online or offline classes</h3>
          <p className="option__cost">Ask the office for batches and fees</p>
          <ul>
            <li><Check size={18} aria-hidden="true" /> A trainer teaches you live</li>
            <li><Check size={18} aria-hidden="true" /> Online, or in a campus classroom</li>
            <li><Check size={18} aria-hidden="true" /> Not part of the course purchase</li>
          </ul>
          <a href="#live-classes" className="button button--outline">Contact the office</a>
        </li>
      </ul>
    </section>
  );
}
