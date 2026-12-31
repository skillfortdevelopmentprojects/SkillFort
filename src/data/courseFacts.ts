/*
 * Ratings, trainers and reviews, by course slug. Fees are in fees.json, which the order server reads too. Add a course here and its card, details page, cart and search
 * results show the facts at once; anything left out stays hidden. Enter real values only, as learners rely on them.
 *
 *   'data-analyst': {
 *     rating: { average: 4.7, count: 212 },
 *     trainer: { name: 'Full name', role: 'Senior BI analyst', years: 9, about: 'What they have built and taught.' },
 *     reviews: [{ name: 'Learner name', stars: 5, text: 'What they wrote.' }],
 *   },
 */
export interface CourseFacts {
  /** Average out of 5, always together with the number of student ratings behind it. */
  rating?: { average: number; count: number };
  trainer?: { name: string; role: string; years: number; about: string };
  reviews?: { name: string; stars: number; text: string }[];
}

export const COURSE_FACTS: Record<string, CourseFacts> = {};
