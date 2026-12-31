import { ChevronRight, Clock, Mail, MapPin, MessageCircle, Navigation, Phone, X } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import mark from '../../assets/mark.webp';
import { CAMPUSES, SITE, directionsHref, telHref, whatsappHref, type Campus } from '../../data/site';

// Leaflet and GSAP are only fetched when a visitor gets close to the map.
const BranchMap = lazy(() => import('./BranchMap'));

function BranchDetails({ branch, onClose }: { branch: Campus; onClose: () => void }) {
  return (
    <article className="branch-card">
      <button type="button" className="branch-card__close" onClick={onClose} aria-label={`Close ${branch.name} details`}>
        <X size={20} aria-hidden="true" />
      </button>
      <p className="branch-card__city"><img src={mark} alt="" width={96} height={96} /> {branch.city}</p>
      <h3>{branch.name}</h3>
      <ul>
        <li><MapPin size={19} aria-hidden="true" /><span><span className="sr-only">Address: </span>{branch.address}</span></li>
        <li><Phone size={19} aria-hidden="true" /><a href={telHref(branch.phone)}>{branch.phone}</a></li>
        <li><Mail size={19} aria-hidden="true" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
        <li>
          <Clock size={19} aria-hidden="true" />
          <div>
            <span className="sr-only">Working hours</span>
            <dl>{branch.hours.map(([days, time]) => <div key={days}><dt>{days}</dt><dd>{time}</dd></div>)}</dl>
          </div>
        </li>
      </ul>
      <div className="branch-card__actions">
        <a href={directionsHref(branch)} className="button button--primary button--gold" target="_blank" rel="noreferrer">
          <Navigation size={18} aria-hidden="true" /> Get Directions<span className="sr-only"> to {branch.name} (opens Google Maps in a new tab)</span>
        </a>
        <a href={whatsappHref(branch.phone)} className="button button--outline" target="_blank" rel="noreferrer">
          <MessageCircle size={18} aria-hidden="true" /> Contact Branch<span className="sr-only"> on WhatsApp (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

/** The four SkillFort branches on a map, with a card for the one that is chosen. SiteLayout shows it on every page. */
export default function Branches() {
  const section = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const branch = CAMPUSES.find(({ id }) => id === selected);
  const close = useCallback(() => {
    // Keeps the keyboard where the visitor was, as the card is about to go.
    if (section.current?.querySelector('.branch-card')?.contains(document.activeElement)) {
      section.current.querySelector<HTMLElement>('.branch-pick[aria-pressed="true"]')?.focus({ preventScroll: true });
    }
    setSelected(null);
  }, []);

  /** From the list, the map may still be below the screen edge, so it is brought into view. */
  const pick = (id: string) => {
    setSelected(id);
    const small = matchMedia('(max-width: 699px)').matches;
    const target = section.current?.querySelector(small ? '.branches__stage' : '.branches__frame');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    target?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: small ? 'start' : 'nearest' });
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: '900px' });
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="branches" className="section branches" ref={section} aria-labelledby="branches-title" onKeyDown={(event) => event.key === 'Escape' && close()}>
      <div className="container">
        <div className="section-head">
          <h2 id="branches-title">Find your nearest <span className="gold">SkillFort branch</span></h2>
          <p>Choose a branch to see its address, call the team or get directions.</p>
        </div>
        <div className="branches__layout">
          <ul className="branches__list">
            {CAMPUSES.map(({ id, name, area, city }) => (
              <li key={id}>
                <button type="button" className="branch-pick" aria-pressed={selected === id} onClick={() => pick(id)}>
                  <span className="branch-pick__icon"><MapPin size={22} aria-hidden="true" /></span>
                  <span className="branch-pick__text"><strong>{name.replace(' Campus', '')}</strong><span>{area}, {city}</span></span>
                  <ChevronRight className="branch-pick__arrow" size={20} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <div className="branches__stage">
            <div className="branches__frame">
              {near && (
                <Suspense fallback={null}>
                  <BranchMap section={section} selected={selected} onSelect={setSelected} onReset={close} />
                </Suspense>
              )}
            </div>
            <div className="branches__details" aria-live="polite">
              {branch && <BranchDetails key={branch.id} branch={branch} onClose={close} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
