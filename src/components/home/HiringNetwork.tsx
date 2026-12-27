import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { COMPANIES, HIRING_COMPANIES } from '../../data/site';
import CompanyLogo from '../CompanyLogo';

/** Each lane repeats its logos this many times, enough to fill the widest screens while it loops. */
const COPIES = 3;
/** Alternating logos keeps wide and square shapes mixed in both lanes. */
const LANES = [0, 1].map((lane) => COMPANIES.filter((_, index) => index % 2 === lane));

/** Two endless rows of hiring companies: the first drifts right, the second drifts left. */
export default function HiringNetwork() {
  const section = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);

  // Nothing moves while the section is off screen, which saves battery on phones.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setVisible(entries[entries.length - 1].isIntersecting), { rootMargin: '100px' });
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} className="section section--tinted hiring" data-moving={playing && visible} aria-labelledby="companies-title">
      <div className="container">
        <div className="section-head reveal">
          <h2 id="companies-title"><span className="gold">{HIRING_COMPANIES}</span> companies in our hiring network</h2>
          <p>Startups, product firms and multinationals. These are some of them.</p>
        </div>
      </div>
      <div className="hiring__lanes">
        {LANES.map((companies, lane) => (
          <div className="lane" key={lane}>
            <div className="lane__track">
              {Array.from({ length: COPIES }, (_, copy) => (
                <ul key={copy} aria-hidden={copy > 0 || undefined}>
                  {companies.map((company) => (
                    <li key={company.key}><div className="logo-card"><CompanyLogo company={company} /></div></li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="icon-button hiring__pause" onClick={() => setPlaying((now) => !now)} aria-label={playing ? 'Pause moving logos' : 'Move logos'}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
    </section>
  );
}
