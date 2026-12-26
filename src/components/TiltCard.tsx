import type { ReactNode } from 'react';
import { usePointerDepth } from '../hooks/usePointerDepth';

/** A list item whose card leans gently towards the pointer. */
export default function TiltCard({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  const ref = usePointerDepth<HTMLDivElement>();
  return (
    <li id={id} className="reveal">
      <div ref={ref} className={`card tilt ${className}`}>{children}</div>
    </li>
  );
}
