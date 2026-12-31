import { GraduationCap, MapPin, Users, type LucideIcon } from 'lucide-react';

export const SITE = {
  name: 'SkillFort Software Training & Placements',
  tagline: 'Learn Today, Lead Tomorrow',
  phone: '+91 93449 93939',
  email: 'info@skillfortinstitute.com',
  instagram: 'https://www.instagram.com/skillfort_institute/',
  instagramHandle: '@skillfort_institute',
  hours: '8:00 AM to 10:00 PM',
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`;

export const HIRING_COMPANIES = '300+';

export const GOOGLE_RATING = '4.8';

export const STATS: { value: string; label: string; icon?: LucideIcon }[] = [
  { value: '1,000+', label: 'Placements', icon: GraduationCap },
  { value: '200+', label: 'Current learners', icon: Users },
  { value: '4', label: 'Campuses', icon: MapPin },
  { value: GOOGLE_RATING, label: 'Google rating' },
];

export interface Campus {
  id: string;
  name: string;
  /** The neighbourhood, for short labels. */
  area: string;
  city: string;
  address: string;
  phone: string;
  /** Google Maps share link for the exact place. */
  map: string;
  /** Pin position, name and id of the campus's own Google Business listing. */
  lat: number;
  lng: number;
  listing: string;
  placeId: string;
  /** Opening hours from the same listing: days, then times. Classes run longer, see SITE.hours. */
  hours: [days: string, time: string][];
}

/** Opens Google Maps with a route to the campus listing itself, not just to a street address. */
export const directionsHref = ({ listing, placeId }: Campus) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(listing)}&destination_place_id=${placeId}`;

export const CAMPUSES: Campus[] = [
  { id: 'omr-coding', name: 'OMR Coding Campus', area: 'Navalur', city: 'Chennai', address: '4th Floor, Alpha Block, SSPDL Alpha City, Rajiv Gandhi Salai, Navalur, Chennai 600130', phone: '+91 93449 93939', map: 'https://share.google/OsLplYMiKPGFHn87a', lat: 12.8421897, lng: 80.2266023, listing: 'SkillFort Development, Navalur, Chennai', placeId: 'ChIJT6S2ik9bUjoRlxrBGGpzQO0', hours: [['Mon to Fri', '10 AM to 8 PM'], ['Saturday', '10 AM to 5 PM'], ['Sunday', 'Closed']] },
  { id: 'omr-no-coding', name: 'OMR No Coding Campus', area: 'Navalur', city: 'Chennai', address: '1st Floor, 3/110, Rajiv Gandhi Salai, Navalur, Chennai 600130', phone: '+91 93449 93939', map: 'https://share.google/7tTLJ25HQt4E6Qhp1', lat: 12.8480699, lng: 80.2263296, listing: 'SkillFort Software Training & Placement, Navalur, Chennai', placeId: 'ChIJXeyP6DlbUjoR-BtjP9OTqp0', hours: [['Mon to Sat', '9 AM to 8:30 PM'], ['Wednesday', 'Closes at 8 PM'], ['Sunday', 'Closed']] },
  { id: 'velachery', name: 'Velachery Campus', area: 'Velachery', city: 'Chennai', address: '29/1, 1st Floor, above Basics Showroom, Tansi Nagar 1st Main Road, Taramani Link Road, Velachery, Chennai 600042', phone: '+91 91599 59934', map: 'https://share.google/NkPWfQtVHTBP9Uyg5', lat: 12.9773072, lng: 80.2228306, listing: 'Skillfort Velachery, Chennai', placeId: 'ChIJ2QotWyJdUjoRh_0OhICpGFw', hours: [['Mon to Sat', '10 AM to 7 PM'], ['Sunday', 'Closed']] },
  { id: 'bangalore', name: 'Bangalore Campus', area: 'Marathahalli', city: 'Bengaluru', address: 'No. 301, Third Floor, Sigma Arcade Building, next to Thulasi Theatre Road, Marathahalli, Bengaluru 560037', phone: '+91 99647 99648', map: 'https://share.google/CCbuZBM7uKm24xqBZ', lat: 12.9567553, lng: 77.6981908, listing: 'SkillFort Bengaluru, Marathahalli', placeId: 'ChIJ8V16MsUTrjsRoNYrnwUesQM', hours: [['Mon to Fri', '10 AM to 7 PM'], ['Saturday', '10 AM to 5 PM'], ['Sunday', 'Closed']] },
];

const companyImages = import.meta.glob<string>('../assets/companies/*.webp', { eager: true, import: 'default' });
const COMPANY_NAMES: Record<string, string> = {
  hcltech: 'HCLTech', hexaware: 'Hexaware', ibm: 'IBM', infosys: 'Infosys', latentview: 'LatentView', lnt: 'Larsen & Toubro',
  ltimindtree: 'LTIMindtree', paypal: 'PayPal', 'renault-nissan': 'Renault Nissan', tcs: 'TCS', techmahindra: 'Tech Mahindra',
  ust: 'UST',
};

export const COMPANIES = Object.entries(companyImages).map(([file, src]) => {
  const key = file.split('/').pop()!.replace('.webp', '');
  return { key, src, name: COMPANY_NAMES[key] ?? key[0].toUpperCase() + key.slice(1) };
});
