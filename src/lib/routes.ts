export const ROUTES = {
  home: '/',
  about: '/about',
  contact: '/contact',
  blogs: '/blogs',
  faq: '/faq',
  freeLearning: '/free-learning',
  masterClass: '/free-master-class',
  challenges: '/challenges',
  programs: '/programs',
  stories: '/success-stories',
  why: '/why-skillfort',
  signIn: '/sign-in',
  advisor: '/career-advisor',
  cart: '/cart',
  checkout: '/checkout',
} as const;

export const courseHref = (slug: string) => `${ROUTES.programs}/${slug}`;
/** Checks out one course, or the whole cart. */
export const checkoutHref = (slug?: string) => (slug ? `${ROUTES.checkout}?course=${slug}` : ROUTES.checkout);
/** Asks an office about live online or offline classes, which are separate from the recorded courses. */
export const classesHref = (slug?: string) => `${ROUTES.advisor}?${slug ? `program=${slug}&` : ''}mode=classes`;
export const signInHref = (next: string) => `${ROUTES.signIn}?next=${encodeURIComponent(next)}`;
