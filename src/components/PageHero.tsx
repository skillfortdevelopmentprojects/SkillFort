import type { ReactNode } from 'react';
import Windows from './Windows';

export default function PageHero({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="page-hero__windows"><Windows columns={12} rows={7} seed={2} /></div>
      <div className="container">
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
        {children}
      </div>
    </section>
  );
}
