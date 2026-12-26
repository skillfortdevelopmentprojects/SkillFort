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
  name: string;
  city: string;
  address: string;
  phone: string;
  /** Google Maps share link for the exact place. */
  map: string;
}

export const CAMPUSES: Campus[] = [
  { name: 'OMR Coding Campus', city: 'Chennai', address: '4th Floor, Alpha Block, SSPDL Alpha City, Rajiv Gandhi Salai, Navalur, Chennai 600130', phone: '+91 93449 93939', map: 'https://share.google/OsLplYMiKPGFHn87a' },
  { name: 'OMR No Coding Campus', city: 'Chennai', address: '1st Floor, 3/110, Rajiv Gandhi Salai, Navalur, Chennai 600130', phone: '+91 93449 93939', map: 'https://share.google/7tTLJ25HQt4E6Qhp1' },
  { name: 'Velachery Campus', city: 'Chennai', address: '29/1, 1st Floor, above Basics Showroom, Tansi Nagar 1st Main Road, Taramani Link Road, Velachery, Chennai 600042', phone: '+91 91599 59934', map: 'https://share.google/NkPWfQtVHTBP9Uyg5' },
  { name: 'Bangalore Campus', city: 'Bengaluru', address: 'No. 301, Third Floor, Sigma Arcade Building, next to Thulasi Theatre Road, Marathahalli, Bengaluru 560037', phone: '+91 99647 99648', map: 'https://share.google/CCbuZBM7uKm24xqBZ' },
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
