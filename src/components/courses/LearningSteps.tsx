import { Hammer, MonitorPlay, ShoppingBag } from 'lucide-react';

const STEPS = [
  { icon: ShoppingBag, title: 'Buy the course', text: 'Place your order here. We call you to take the payment, then open the course for you.' },
  { icon: MonitorPlay, title: 'Watch the videos', text: 'Learn on the SkillFort LMS when it suits you. Pause and replay as you need.' },
  { icon: Hammer, title: 'Build a capstone', text: 'Every course ends with a project that uses what you learned.' },
];

/** How a recorded course works, from buying it to the final project. */
export default function LearningSteps() {
  return (
    <ol className="learning-steps">
      {STEPS.map(({ icon: Icon, title, text }) => (
        <li key={title}><span><Icon size={24} aria-hidden="true" /></span><div><h3>{title}</h3><p>{text}</p></div></li>
      ))}
    </ol>
  );
}
