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
  signUp: '/sign-up',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  advisor: '/career-advisor',
  cart: '/cart',
  checkout: '/checkout',
} as const;

export const courseHref = (slug: string) => `${ROUTES.programs}/${slug}`;
/** Checks out one course, or the whole cart. */
export const checkoutHref = (slug?: string) => (slug ? `${ROUTES.checkout}?course=${slug}` : ROUTES.checkout);
/** Asks an office about live online or offline classes, which are separate from the recorded courses. */
export const classesHref = (slug?: string) => `${ROUTES.advisor}?${slug ? `program=${slug}&` : ''}mode=classes`;
/** Keeps the page to return to while moving between the account pages. */
export const accountHref = (route: string, next: string) => (next ? `${route}?next=${encodeURIComponent(next)}` : route);
