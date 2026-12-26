import AdvisorBand from '../components/AdvisorBand';
import Disclosure from '../components/Disclosure';
import PageHero from '../components/PageHero';
import { FAQ_GROUPS } from '../data/faqs';
import { usePageMeta } from '../hooks/usePageMeta';

export default function FaqPage() {
  usePageMeta('FAQ', 'Answers about joining SkillFort, class timings, languages, placement support and certificates.');
  return (
    <>
      <PageHero title="Frequently asked questions" lead="What people usually ask us before they join." />
      <section className="section section--tight" aria-label="Questions">
        <div className="container qa-groups">
          {FAQ_GROUPS.map(({ title, items }) => (
            <div key={title} className="split"><h2>{title}</h2><Disclosure items={items} /></div>
          ))}
        </div>
      </section>
      <AdvisorBand />
    </>
  );
}
