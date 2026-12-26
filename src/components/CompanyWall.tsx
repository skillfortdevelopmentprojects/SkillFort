import type { CSSProperties } from 'react';
import { COMPANIES } from '../data/site';

export default function CompanyWall() {
  return (
    <ul className="companies">
      {COMPANIES.map(({ key, name, src }) => (
        <li key={key}>
          <span role="img" aria-label={name} style={{ '--logo': `url("${src}")` } as CSSProperties} />
        </li>
      ))}
    </ul>
  );
}
