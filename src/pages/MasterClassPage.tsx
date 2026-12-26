import { Check } from 'lucide-react';
import { useState } from 'react';
import EnquiryForm from '../components/EnquiryForm';
import PageHero from '../components/PageHero';
import TiltCard from '../components/TiltCard';
import { MASTER_CLASSES } from '../data/masterclasses';
import { usePageMeta } from '../hooks/usePageMeta';

export default function MasterClassPage() {
  const [topic, setTopic] = useState(MASTER_CLASSES[0].title);
  usePageMeta('Free Master Class', 'Free live sessions with working trainers on Java, data analytics, testing and cloud.');

  const reserve = (title: string) => {
    setTopic(title);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('reserve')?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' });
  };

  return (
    <>
      <PageHero title="Free master class" lead="One live session with a working trainer, with time for your questions at the end. No payment, no commitment." />
      <section className="section section--tight" aria-label="Topics">
        <ul className="container card-grid card-grid--two">
          {MASTER_CLASSES.map(({ id, title, icon: Icon, level, summary, takeaways }) => (
            <TiltCard key={id}>
              <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
              <h2 className="card-title">{title}</h2>
              <p className="muted">{summary}</p>
              <ul className="checks">
                {takeaways.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}
              </ul>
              <p className="card-foot">{level}</p>
              <button type="button" className="button button--outline" onClick={() => reserve(title)}>
                Reserve a seat<span className="sr-only">: {title}</span>
              </button>
            </TiltCard>
          ))}
        </ul>
      </section>
      <section className="section section--tinted" id="reserve" aria-labelledby="reserve-title">
        <div className="container split split--form">
          <div>
            <h2 id="reserve-title">Reserve your seat</h2>
            <p className="muted split__note">Choose a topic and leave your number. We will confirm the date and send the joining link.</p>
          </div>
          <EnquiryForm
            key={topic}
            subject="Master class seat"
            submitLabel="Reserve my seat"
            messageLabel="A question for the trainer"
            selects={[{ name: 'topic', label: 'Topic', options: MASTER_CLASSES.map(({ title }) => title), initial: topic }]}
          />
        </div>
      </section>
    </>
  );
}
