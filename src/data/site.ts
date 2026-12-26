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

export const STATS = [
  { value: '1,000+', label: 'Placements' },
  { value: '200+', label: 'Current learners' },
  { value: '4', label: 'Campuses' },
  { value: '4.8', label: 'Google rating' },
];

export interface Campus {
  name: string;
  city: string;
  address: string;
  phone: string;
  mapQuery: string;
}

export const CAMPUSES: Campus[] = [
  { name: 'OMR Coding Campus', city: 'Chennai', address: 'SSPDL Alpha City IT Park, Navalur, OMR, Chennai', phone: '+91 93449 93939', mapQuery: 'SkillFort SSPDL Alpha City Navalur Chennai' },
  { name: 'OMR No Coding Campus', city: 'Chennai', address: 'Navalur, OMR, Chennai', phone: '+91 87789 19785', mapQuery: 'SkillFort Navalur OMR Chennai' },
  { name: 'Velachery Campus', city: 'Chennai', address: '1st Floor, above Basics Showroom, Taramani Link Road, Tansi Nagar, Velachery, Chennai 600042 (near Vijaya Nagar Bus Stand)', phone: '+91 91599 59934', mapQuery: 'SkillFort Taramani Link Road Tansi Nagar Velachery Chennai 600042' },
  { name: 'Bangalore Campus', city: 'Bengaluru', address: 'No. 301, Third Floor, Sigma Arcade Building, next to Thulasi Theatre Road, Marathahalli, Bengaluru 560037', phone: '+91 99647 99658', mapQuery: 'SkillFort Sigma Arcade Marathahalli Bengaluru 560037' },
];

export const mapHref = (campus: Campus) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(campus.mapQuery)}`;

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
