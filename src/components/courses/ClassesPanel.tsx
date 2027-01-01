import { MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CAMPUSES, directionsHref, telHref } from '../../data/site';
import { classesHref } from '../../lib/routes';

const STEPS = [
  { title: 'Contact the office', text: 'Call, visit, or send us your details.' },
  { title: 'Talk through your options', text: 'Ask about batches, fees and timings, online or at a campus.' },
  { title: 'Get your schedule', text: 'The team sets your classes around the batches available.' },
];

/** Live classes are sold by the SkillFort offices, never with a recorded course, so they get a section of their own. */
export default function ClassesPanel({ slug }: { slug?: string }) {
  return (
    <section className="classes" id="live-classes" aria-labelledby="classes-title">
      <p className="classes__tag">Optional, separate service</p>
      <h2 id="classes-title">Online and offline classes</h2>
      <p className="classes__lead">Prefer a live trainer? These classes are not part of a course purchase. The SkillFort office arranges them with you.</p>
      <ol className="classes__steps">
        {STEPS.map(({ title, text }, index) => <li key={title}><span aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}
      </ol>
      <ul className="classes__offices" aria-label="SkillFort offices">
        {CAMPUSES.map((campus) => (
          <li key={campus.id}>
            <div><strong>{campus.name}</strong><span>{campus.area}, {campus.city}</span></div>
            <p>
              <a href={telHref(campus.phone)}><Phone size={16} aria-hidden="true" /> {campus.phone}<span className="sr-only">, {campus.name}</span></a>
              <a href={directionsHref(campus)} target="_blank" rel="noreferrer"><MapPin size={16} aria-hidden="true" /> Directions<span className="sr-only"> to {campus.name}</span></a>
            </p>
          </li>
        ))}
      </ul>
      <Link to={classesHref(slug)} className="button button--primary classes__ask">Send your details</Link>
    </section>
  );
}
