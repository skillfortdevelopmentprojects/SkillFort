import { ArrowRight, CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import student from '../../assets/student.webp';
import { useTheme } from '../../context/ThemeContext';
import { CAREER_PATHS } from '../../data/paths';
import { STATS } from '../../data/site';
import { usePointerDepth } from '../../hooks/usePointerDepth';
import { ROUTES } from '../../lib/routes';
import { LogoImage } from '../Logo';
import Windows from '../Windows';

export default function Hero({ onChoosePath }: { onChoosePath: (id: string) => void }) {
  const { theme } = useTheme();
  const stage = usePointerDepth<HTMLElement>();

  return (
    <section className="hero" ref={stage}>
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1>
            Placement in <span>45 Days</span>
          </h1>
          <p className="hero__lead">
            Live classes, real projects and one mentor who stays with you from your resume to your offer letter.
          </p>
          <div className="button-row">
            <Link to={ROUTES.advisor} className="button button--primary">
              <CalendarCheck size={19} aria-hidden="true" /> Book a Free Demo
            </Link>
            <Link to={ROUTES.programs} className="button button--outline">
              Explore Programs <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero__paths">
            <p id="hero-paths">Where are you starting from?</p>
            <div className="chips" role="group" aria-labelledby="hero-paths">
              {CAREER_PATHS.slice(0, 5).map(({ id, label, icon: Icon }) => (
                <button key={id} type="button" className="chip" onClick={() => onChoosePath(id)}>
                  <Icon size={17} aria-hidden="true" /> {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="scene">
          <div className="scene__world" aria-hidden="true">
            <div className="tower">
              <div className="tower__face tower__face--side"><Windows columns={5} rows={11} seed={3} /></div>
              <div className="tower__face tower__face--front">
                <div className="tower__sign"><LogoImage on={theme} /></div>
                <Windows columns={7} rows={10} seed={1} />
              </div>
            </div>
          </div>
          <svg className="scene__arc" viewBox="0 0 600 600" aria-hidden="true">
            <path pathLength={1} d="M150 585 C 380 580, 585 450, 580 60" />
          </svg>
          <img className="scene__student" src={student} alt="A SkillFort student in a navy hoodie, smiling and holding a laptop" width={880} height={1000} fetchPriority="high" />
        </div>
      </div>

      <dl className="container stats">
        {STATS.map(({ value, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
