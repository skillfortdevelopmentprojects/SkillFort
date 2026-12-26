import { CalendarClock, FileText, MailCheck, MessagesSquare, PhoneCall } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const SUPPORT = [
  { icon: FileText, title: 'Resume preparation', text: 'Your mentor rebuilds your resume around the role you want and the work you can prove.' },
  { icon: PhoneCall, title: 'Screening calls', text: 'Practise the first conversation with a recruiter until you can handle it calmly.' },
  { icon: CalendarClock, title: 'Interview scheduling', text: 'Interviews come through company tie-ups, referrals from placed students, job portals and HR contacts.' },
  { icon: MessagesSquare, title: 'Interview preparation', text: 'Senior specialists take you through technical, manager, client and HR rounds.' },
  { icon: MailCheck, title: 'Offer letter', text: 'Get help reading, comparing and accepting your offer, then support until you join.' },
];
const DAYS = 45;

export default function PlacementTrack() {
  const [litDays, setLitDays] = useState(0);
  const section = useScrollProgress<HTMLElement>((progress, element) => {
    // Whole steps keep every card readable at rest; CSS transitions animate between them.
    element.style.setProperty('--step', String(Math.min(SUPPORT.length - 1, Math.floor(progress * SUPPORT.length))));
    setLitDays(Math.round(progress * DAYS));
  });

  return (
    <section className="track" ref={section} aria-labelledby="track-title">
      <div className="track__stage">
        <div className="container track__grid">
          <div className="track__intro">
            <h2 id="track-title">One mentor, start to finish</h2>
            <p className="muted">
              The 45 Days Placement Program is for people with a career gap, and for those changing role, domain or package. Your mentor handles five things with you.
            </p>
            <svg className="dial" viewBox="0 0 240 240" role="img" aria-label="45 working days">
              {Array.from({ length: DAYS }, (_, day) => (
                <line key={day} x1="120" y1="10" x2="120" y2="30" transform={`rotate(${(day * 360) / DAYS} 120 120)`} data-lit={day < litDays} />
              ))}
              <text x="120" y="128" className="dial__number">45</text>
              <text x="120" y="154" className="dial__label">working days</text>
            </svg>
          </div>
          <ol className="deck">
            {SUPPORT.map(({ icon: Icon, title, text }, index) => (
              <li key={title} style={{ '--index': index } as CSSProperties}>
                <span className="icon-tile"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
