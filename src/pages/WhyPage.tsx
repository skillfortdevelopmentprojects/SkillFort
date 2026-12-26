import { Link } from 'react-router-dom';
import AdvisorBand from '../components/AdvisorBand';
import CompanyWall from '../components/CompanyWall';
import PageHero from '../components/PageHero';
import { STORIES } from '../data/stories';
import { usePageMeta } from '../hooks/usePageMeta';
import { ROUTES } from '../lib/routes';

const REASONS = [
  { title: 'You learn by building', text: 'Classes are live, so you can stop the trainer and ask. Projects are real ones, so you have something to open and explain when an interviewer asks what you have done.' },
  { title: 'One person knows your case', text: 'You get a dedicated mentor instead of a help desk. They know your background, your weak spots and which interview is on Thursday.' },
  { title: 'Interviews are practised, round by round', text: 'Senior specialists prepare you for technical rounds L1 to L3, then for the manager, client and HR rounds that follow.' },
  { title: 'Openings come from several places', text: 'Company tie-ups, referrals from students we have placed, job portals and direct HR contacts.' },
  { title: 'We do not stop at the offer', text: 'You get help with documents, background checks and joining. On the career-gap path, support continues for six months after you start.' },
];
const highest = STORIES[0];

export default function WhyPage() {
  usePageMeta('Why SkillFort', 'Live classes, real projects, a dedicated mentor and interview preparation, round by round.');
  return (
    <>
      <PageHero title="Why learners choose SkillFort" lead="A course gives you knowledge. Getting hired takes a project, a mentor and a lot of practice too." />
      <section className="section">
        <div className="container split split--sticky">
          <div>
            <h2>What you get that a video course cannot give you</h2>
            <p className="muted split__note">
              The highest package among our published stories is {highest.lpa} LPA: {highest.name}, {highest.role} at {highest.company}. <Link className="inline-link" to={ROUTES.stories}>See the rest</Link>
            </p>
          </div>
          <ul className="reasons">
            {REASONS.map(({ title, text }) => (
              <li key={title} className="reveal"><h3>{title}</h3><p className="muted">{text}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--tinted" aria-labelledby="network-title">
        <div className="container">
          <div className="section-head"><h2 id="network-title">Companies in our hiring network</h2></div>
          <CompanyWall />
        </div>
      </section>
      <div className="section-gap" />
      <AdvisorBand />
    </>
  );
}
