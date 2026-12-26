import { MapPin, Phone } from 'lucide-react';
import { CAMPUSES, mapHref, telHref } from '../data/site';

export default function CampusGrid() {
  return (
    <ul className="campuses">
      {CAMPUSES.map((campus) => (
        <li key={campus.name} className="card campus reveal">
          <h3>{campus.name}</h3>
          <p className="muted">{campus.address}</p>
          <div className="campus__links">
            <a href={telHref(campus.phone)} className="text-link"><Phone size={17} aria-hidden="true" /> {campus.phone}</a>
            <a href={mapHref(campus)} className="text-link" target="_blank" rel="noreferrer">
              <MapPin size={17} aria-hidden="true" /> Directions<span className="sr-only"> to {campus.name} (opens in a new tab)</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
