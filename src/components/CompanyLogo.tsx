import type { CSSProperties } from 'react';
import type { COMPANIES } from '../data/site';

/** Drawn as a mask, so every logo keeps its own shape and takes the colour of the theme. */
export default function CompanyLogo({ company: { name, src } }: { company: (typeof COMPANIES)[number] }) {
  return <span role="img" aria-label={name} style={{ '--logo': `url("${src}")` } as CSSProperties} />;
}
