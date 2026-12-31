import { ChevronDown, CirclePlay } from 'lucide-react';
import { useState } from 'react';
import type { Syllabus } from '../../data/syllabus';

const count = (amount: number) => `${amount} ${amount === 1 ? 'lesson' : 'lessons'}`;

/** The course content, module by module. The first module starts open. */
export default function Curriculum({ modules }: { modules: Syllabus['modules'] }) {
  const [open, setOpen] = useState(() => modules.map((_, index) => index === 0));
  const allOpen = open.every(Boolean);
  return (
    <>
      <div className="modules__bar">
        <p>{modules.length} modules, {count(modules.reduce((sum, { lessons }) => sum + lessons.length, 0))}</p>
        <button type="button" className="text-link" onClick={() => setOpen(modules.map(() => !allOpen))}>{allOpen ? 'Close all modules' : 'Expand all modules'}</button>
      </div>
      <div className="modules">
        {modules.map(({ title, lessons }, index) => (
          <details
            key={title}
            open={open[index]}
            onToggle={(event) => {
              const isOpen = event.currentTarget.open;
              setOpen((now) => (now[index] === isOpen ? now : now.map((value, at) => (at === index ? isOpen : value))));
            }}
          >
            <summary><ChevronDown size={20} aria-hidden="true" /><strong>{title}</strong><span>{count(lessons.length)}</span></summary>
            <ul>{lessons.map((lesson) => <li key={lesson}><CirclePlay size={18} aria-hidden="true" /> {lesson}</li>)}</ul>
          </details>
        ))}
      </div>
    </>
  );
}
