import { useMemo, useState } from 'react';
import { HOT_AND_NEW, TRENDING } from '../../data/programs';
import { recommend, recommendedFor } from '../../lib/recommend';
import { ROUTES } from '../../lib/routes';
import { getShop } from '../../lib/shop';
import CourseRow from './CourseRow';

/** The three rows shown on both the home page and the programs page. */
export default function CourseLists({ path }: { path: string }) {
  // Saved courses count from the next visit, so a card does not vanish while someone is using it.
  const [saved] = useState(getShop);
  const forYou = useMemo(() => recommend(path, saved), [path, saved]);
  return (
    <>
      <CourseRow title={<>Recommended <span className="gold">for you</span></>} lead={recommendedFor(path, saved)} programs={forYou} allTo={`${ROUTES.programs}?view=recommended`} />
      <CourseRow title={<>Trending <span className="gold">courses</span></>} lead="Development, data, cloud, security and marketing." programs={TRENDING} allTo={`${ROUTES.programs}?view=trending`} />
      <CourseRow title={<>Hot &amp; New <span className="gold">courses</span></>} lead="AI, automation and cloud data skills to add to what you already know." programs={HOT_AND_NEW} allTo={`${ROUTES.programs}?view=new`} />
    </>
  );
}
