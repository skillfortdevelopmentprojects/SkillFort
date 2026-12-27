import type { ReactNode } from 'react';
import { usePointerDepth } from '../hooks/usePointerDepth';
import PageBackdrop from './PageBackdrop';

export default function PageHero({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  const section = usePointerDepth<HTMLElement>();
  return (
    <section ref={section} className="page-hero">
      <PageBackdrop />
      <div className="container">
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
        {children}
      </div>
    </section>
  );
}
