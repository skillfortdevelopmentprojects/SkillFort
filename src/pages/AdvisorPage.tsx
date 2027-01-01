import { useSearchParams } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm';
import PageHero from '../components/PageHero';
import { CAREER_PATHS } from '../data/paths';
import { PROGRAMS } from '../data/programs';
import { CAMPUSES, SITE, telHref } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

const UNSURE = 'Not sure yet';
const RECORDED = 'Recorded video course';
const ONLINE = 'Live online classes';
const OFFICES = CAMPUSES.map(({ name }) => `Offline classes, ${name}`);

export default function AdvisorPage() {
  const [params] = useSearchParams();
  const path = CAREER_PATHS.find(({ id }) => id === params.get('path'));
  const program = PROGRAMS.find(({ slug }) => slug === params.get('program'));
  const mode = params.get('mode');
  // Links shared before live classes were split from the recorded courses say "offline".
  const wantsClasses = mode === 'classes' || mode === 'offline';
  usePageMeta('Get a Career Advisor', 'Book a free demo or talk through your options with a SkillFort career advisor.');

  return (
    <>
      {wantsClasses ? (
        <PageHero title="Join online or offline classes" lead={`Classes with a live trainer${program ? ` in ${program.name}` : ''} are separate from our recorded courses. Leave your details, and the office will call you about batches, fees and your schedule.`} />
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
            subject={wantsClasses ? 'Live classes enquiry' : 'Career advisor request'}
            submitLabel={wantsClasses ? 'Request batch details' : 'Request a call'}
            messageLabel="Anything we should know?"
            selects={[
              { name: 'path', label: 'Starting point', options: [UNSURE, ...CAREER_PATHS.map(({ label }) => label)], initial: path?.label },
              { name: 'program', label: 'Course', options: [UNSURE, ...PROGRAMS.map(({ name }) => name)], initial: program?.name },
              { name: 'campus', label: 'How you would like to learn', options: wantsClasses ? [ONLINE, 'Offline classes, any campus', ...OFFICES] : [UNSURE, RECORDED, ONLINE, ...OFFICES], initial: mode === 'recorded' ? RECORDED : mode === 'online' ? ONLINE : mode === 'offline' ? 'Offline classes, any campus' : undefined },
              { name: 'time', label: 'Best time to call', options: ['Any time', 'Morning', 'Afternoon', 'Evening'] },
            ]}
          />
        </div>
      </section>
    </>
  );
}
