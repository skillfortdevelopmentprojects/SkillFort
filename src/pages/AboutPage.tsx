import { Languages, MonitorPlay, SunMoon, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import AdvisorBand from '../components/AdvisorBand';
import CampusGrid from '../components/CampusGrid';
import PageHero from '../components/PageHero';
import { usePageMeta } from '../hooks/usePageMeta';
import { ROUTES } from '../lib/routes';

const FACTS = [
  { icon: MonitorPlay, title: 'Online and in person', text: 'Join from home, or come to a campus and learn beside your batch.' },
  { icon: Languages, title: 'Tamil, Telugu and English', text: 'Learn new ideas in the language you think in.' },
  { icon: SunMoon, title: '8:00 AM to 10:00 PM', text: 'Batches run early and late, so you can keep your job or finish your degree.' },
  { icon: UsersRound, title: '1,000+ placements', text: 'Freshers, career switchers and experienced professionals.' },
];

export default function AboutPage() {
  usePageMeta('About', 'SkillFort is a software training and placement institute with four campuses in Chennai and Bengaluru.');
  return (
    <>
      <PageHero title="We train people for software jobs, then help them get one" lead="SkillFort is a software training and placement institute with four campuses across Chennai and Bengaluru." />
      <section className="section">
        <div className="container split">
          <h2>Learning the skill is only half of it</h2>
          <div className="prose">
            <p>Plenty of people can code, test or query a database and still not get hired. The interview goes badly, the resume undersells them, or nobody shows them where the openings are.</p>
            <p>So we work on both halves. Trainers teach the skill with live classes and real projects. Mentors handle the other part: resume, mock interviews, scheduling, documents and the offer.</p>
            <p>Our learners include final-year students, people returning after a break and professionals who have outgrown their role. You can <Link to={ROUTES.stories}>read their stories</Link> or <Link to={ROUTES.why}>see how we work</Link>.</p>
          </div>
        </div>
      </section>
      <section className="section section--tinted" aria-labelledby="fits-title">
        <div className="container">
          <div className="section-head"><h2 id="fits-title">Built around your day</h2></div>
          <ul className="fact-grid">
            {FACTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="reveal">
                <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" aria-labelledby="campuses-title">
        <div className="container">
          <div className="section-head"><h2 id="campuses-title">Our campuses</h2></div>
          <CampusGrid />
        </div>
      </section>
      <AdvisorBand />
    </>
  );
}
