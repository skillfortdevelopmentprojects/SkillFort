import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { usePageMeta } from '../hooks/usePageMeta';
import { ROUTES } from '../lib/routes';

export default function NotFoundPage() {
  usePageMeta('Page not found', 'This page does not exist.');
  return (
    <PageHero title="We could not find that page" lead="The link may be old, or the address may have a typo.">
      <div className="button-row">
        <Link to={ROUTES.home} className="button button--primary">Go to the home page</Link>
        <Link to={ROUTES.programs} className="button button--outline">See our programs</Link>
      </div>
    </PageHero>
  );
}
