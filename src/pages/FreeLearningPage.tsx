import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Disclosure from '../components/Disclosure';
import PageHero from '../components/PageHero';
import { LEARNING_TRACKS } from '../data/learning';
import { usePageMeta } from '../hooks/usePageMeta';
import { ROUTES } from '../lib/routes';

export default function FreeLearningPage() {
  usePageMeta('Free Learning', 'Free interview questions with clear answers on SQL, Java, Python, software testing and HR rounds.');
  return (
    <>
      <PageHero title="Free learning" lead="Common interview questions with answers you can understand and repeat in your own words. Free, with no sign-up.">
        <div className="chips">
          {LEARNING_TRACKS.map(({ id, title, icon: Icon }) => (
            <Link key={id} to={`#${id}`} className="chip"><Icon size={17} aria-hidden="true" /> {title}</Link>
          ))}
        </div>
      </PageHero>
      <section className="section section--tight" aria-label="Topics">
        <div className="container qa-groups">
          {LEARNING_TRACKS.map(({ id, title, icon: Icon, intro, questions }) => (
            <div key={id} id={id} className="split">
              <div>
                <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
                <h2>{title}</h2>
                <p className="muted split__note">{intro}</p>
              </div>
              <Disclosure items={questions} />
            </div>
          ))}
          <p className="next-link">
            Think you have it? <Link to={ROUTES.challenges} className="text-link">Test yourself with a challenge <ArrowRight size={18} aria-hidden="true" /></Link>
          </p>
        </div>
      </section>
    </>
  );
}
