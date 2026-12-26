import { CalendarClock, FileText, MailCheck, MessagesSquare, PhoneCall, type LucideIcon } from 'lucide-react';
import resume from '../assets/mentor-resume.webp';
import resumeSmall from '../assets/mentor-resume-small.webp';
import call from '../assets/mentor-call.webp';
import callSmall from '../assets/mentor-call-small.webp';
import calendar from '../assets/mentor-calendar.webp';
import calendarSmall from '../assets/mentor-calendar-small.webp';
import rounds from '../assets/mentor-rounds.webp';
import roundsSmall from '../assets/mentor-rounds-small.webp';
import offer from '../assets/mentor-offer.webp';
import offerSmall from '../assets/mentor-offer-small.webp';

export type SketchKind = 'resume' | 'call' | 'calendar' | 'rounds' | 'offer';
export interface MentorStep { sketch: SketchKind; icon: LucideIcon; title: string; text: string; photo: string; photoSmall: string; alt: string }

/** The five things one mentor handles, in order. */
export const MENTOR_STEPS: MentorStep[] = [
  { sketch: 'resume', icon: FileText, title: 'Resume preparation', text: 'Your mentor rebuilds your resume around the role you want and the work you can prove.', photo: resume, photoSmall: resumeSmall, alt: 'A printed resume being read across a table' },
  { sketch: 'call', icon: PhoneCall, title: 'Screening calls', text: 'Practise the first conversation with a recruiter until you can handle it calmly.', photo: call, photoSmall: callSmall, alt: 'A candidate at a desk, talking on the phone' },
  { sketch: 'calendar', icon: CalendarClock, title: 'Interview scheduling', text: 'Interviews come through company tie-ups, referrals from placed students, job portals and HR contacts.', photo: calendar, photoSmall: calendarSmall, alt: 'A hand marking a date in a planner' },
  { sketch: 'rounds', icon: MessagesSquare, title: 'Interview preparation', text: 'Senior specialists take you through technical, manager, client and HR rounds.', photo: rounds, photoSmall: roundsSmall, alt: 'A candidate answering questions in an interview' },
  { sketch: 'offer', icon: MailCheck, title: 'Offer letter', text: 'Get help reading, comparing and accepting your offer, then support until you join.', photo: offer, photoSmall: offerSmall, alt: 'A smiling candidate shaking hands with an employer' },
];
