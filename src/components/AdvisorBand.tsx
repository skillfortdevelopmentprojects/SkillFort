import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE, telHref } from '../data/site';
import { ROUTES } from '../lib/routes';
import Windows from './Windows';

export default function AdvisorBand() {
  return (
    <section className="container band-wrap" aria-labelledby="band-title">
      <div className="band">
        <div className="band__copy">
          <h2 id="band-title">Not sure which way to go?</h2>
          <p>Tell a career advisor where you are today. You will get a straight answer about the course, the time it takes and what comes after.</p>
          <div className="button-row">
            <Link to={ROUTES.advisor} className="button button--ink">Get a Career Advisor</Link>
            <a href={telHref(SITE.phone)} className="button band__call"><Phone size={18} aria-hidden="true" /> {SITE.phone}</a>
          </div>
        </div>
        <div className="band__windows"><Windows columns={9} rows={6} seed={5} /></div>
      </div>
    </section>
  );
}
