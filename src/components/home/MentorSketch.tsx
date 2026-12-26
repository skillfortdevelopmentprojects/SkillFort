import { Check, Phone } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import type { SketchKind } from '../../data/mentorSteps';

const order = (index: number) => ({ '--i': index }) as CSSProperties;
const ROUNDS = ['Technical', 'Manager', 'Client', 'HR'];
const INTERVIEW_CELL = 9;

const SKETCHES: Record<SketchKind, ReactNode> = {
  resume: (
    <span className="sketch__paper">
      <b />
      {[88, 70, 94, 58].map((width, index) => <i key={width} style={{ ...order(index), width: `${width}%` }} />)}
      <span className="sketch__seal"><Check size={15} strokeWidth={3} /></span>
    </span>
  ),
  call: (
    <>
      <span className="sketch__phone"><Phone size={17} fill="currentColor" strokeWidth={0} /></span>
      <span className="sketch__wave">{[38, 70, 100, 60, 86, 48, 26].map((height, index) => <i key={index} style={{ ...order(index), height: `${height}%` }} />)}</span>
    </>
  ),
  calendar: (
    <span className="sketch__calendar">
      <b />
      {Array.from({ length: 15 }, (_, index) => <i key={index} data-on={index === INTERVIEW_CELL}>{index === INTERVIEW_CELL && <Check size={11} strokeWidth={4} />}</i>)}
    </span>
  ),
  rounds: (
    <span className="sketch__rounds">
      {ROUNDS.map((round, index) => <i key={round} style={order(index)}><Check size={11} strokeWidth={4} /> {round}</i>)}
    </span>
  ),
  offer: (
    <span className="sketch__envelope">
      <span className="sketch__letter"><b>Offer</b><i /><i /></span>
      <span className="sketch__flap" />
      <span className="sketch__seal"><Check size={15} strokeWidth={3} /></span>
    </span>
  ),
};

/** A small drawing of what happens in a step. Decorative: the text beside it says the same. */
export default function MentorSketch({ kind }: { kind: SketchKind }) {
  return <div className="sketch" data-kind={kind} aria-hidden="true">{SKETCHES[kind]}</div>;
}
