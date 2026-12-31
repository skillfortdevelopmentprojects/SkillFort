import { useSearchParams } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm';
import PageHero from '../components/PageHero';
import { CAREER_PATHS } from '../data/paths';
import { PROGRAMS } from '../data/programs';
import { CAMPUSES, SITE, telHref } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

const UNSURE = 'Not sure yet';
const OFFLINE = 'Offline, any campus';

export default function AdvisorPage() {
  const [params] = useSearchParams();
  const path = CAREER_PATHS.find(({ id }) => id === params.get('path'));
  const program = PROGRAMS.find(({ slug }) => slug === params.get('program'));
  const isOffline = params.get('mode') === 'offline';
  usePageMeta('Get a Career Advisor', 'Book a free demo or talk through your options with a SkillFort career advisor.');

  return (
    <>
      {isOffline ? (
        <PageHero title="Join an offline batch" lead={`Learn ${program ? program.name : 'your course'} in person at a SkillFort campus. Leave your details and we will call you with batch dates and timings.`} />
      ) : (
        <PageHero title="Get a career advisor" lead="Book a free demo, or talk through your options with someone who does this every day." />
      )}
      <section className="section section--tight" aria-labelledby="advisor-title">
        <div className="container split split--form">
          <div>
            <h2 id="advisor-title">What happens next</h2>
            <ol className="next-steps">
              <li><strong>We call you</strong><span>A short conversation about your background and what you want to do.</span></li>
              <li><strong>You see a class</strong><span>Sit in on a free demo, online or at a campus.</span></li>
              <li><strong>You decide</strong><span>We explain the course, the time and the fees. Take as long as you need.</span></li>
            </ol>
            <p className="muted">In a hurry? Call <a className="inline-link" href={telHref(SITE.phone)}>{SITE.phone}</a>, {SITE.hours}.</p>
          </div>
          <EnquiryForm
            key={params.toString()}
            subject={isOffline ? 'Offline batch enquiry' : 'Career advisor request'}
            submitLabel={isOffline ? 'Request batch details' : 'Request a call'}
            messageLabel="Anything we should know?"
            selects={[
              { name: 'path', label: 'Starting point', options: [UNSURE, ...CAREER_PATHS.map(({ label }) => label)], initial: path?.label },
              { name: 'program', label: 'Course', options: [UNSURE, ...PROGRAMS.map(({ name }) => name)], initial: program?.name },
              { name: 'campus', label: 'Where you would like to learn', options: ['Online', OFFLINE, ...CAMPUSES.map(({ name }) => name)], initial: isOffline ? OFFLINE : undefined },
              { name: 'time', label: 'Best time to call', options: ['Any time', 'Morning', 'Afternoon', 'Evening'] },
            ]}
          />
        </div>
      </section>
    </>
  );
}
