import { COMPANIES } from '../data/site';
import CompanyLogo from './CompanyLogo';

export default function CompanyWall() {
  return (
    <ul className="companies">
      {COMPANIES.map((company) => <li key={company.key}><CompanyLogo company={company} /></li>)}
    </ul>
  );
}
