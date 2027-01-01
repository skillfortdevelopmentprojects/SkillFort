import { Link, Navigate, useSearchParams } from 'react-router-dom';
import AccountForm from '../components/account/AccountForm';
import AccountOverview from '../components/account/AccountOverview';
import CartLine from '../components/shop/CartLine';
import { programsBySlug } from '../data/programs';
import { usePageMeta } from '../hooks/usePageMeta';
import { hasAccounts, useSession } from '../lib/account';
import { ROUTES } from '../lib/routes';

const PORTAL_URL = import.meta.env.VITE_PORTAL_URL;

/** Only pages of this site, so a link cannot send someone elsewhere after they sign in. */
function isOwnPage(next: string) {
  try {
    // Browsers read "/\site" and "/<tab>/site" as another site, so let the browser's own rules decide.
    return next.startsWith('/') && new URL(next, location.origin).origin === location.origin;
  } catch {
    return false;
  }
}

export default function SignInPage() {
  usePageMeta('Sign In', 'Sign in to your SkillFort account, or create one to buy a course.');
  const [params] = useSearchParams();
  const { ready, user } = useSession();
  const asked = params.get('next') ?? '';
  const next = isOwnPage(asked) ? asked : '';
  const isBuying = next.startsWith(ROUTES.checkout);
  const [course] = programsBySlug([new URLSearchParams(next.split('?')[1]).get('course') ?? '']);

  if (!ready) return <div className="route-loading" role="status"><span className="sr-only">Checking your account</span></div>;
  if (user) return next ? <Navigate to={next} replace /> : <AccountOverview user={user} portal={PORTAL_URL} />;

  return (
    <section className="signin">
      <div className="container signin__grid">
        <div>
          <h1>{isBuying ? 'Sign in to buy' : 'Welcome back'}</h1>
          {isBuying ? (
            <>
              <p className="signin__lead">{hasAccounts ? 'New here? Create an account in a minute. You will come straight back to checkout.' : 'Your course is still selected.'}</p>
              {course && <h2 className="sr-only">Your selected course</h2>}
              {course && <ul className="signin__course"><CartLine program={course} /></ul>}
            </>
          ) : (
            <>
              <p className="signin__lead">Sign in to reach your classes, projects and interview schedule.</p>
              <p className="muted">Not sure where to start? <Link className="inline-link" to={ROUTES.advisor}>Talk to a career advisor</Link>.</p>
            </>
          )}
        </div>
        <div>
          {hasAccounts && <AccountForm startNew={isBuying} />}
          {PORTAL_URL && (
            <div className="card form signin__portal">
              <h2 className="field--wide">Learner portal</h2>
              <p className="field--wide muted">Your classes live in the SkillFort learner portal. Continue there to sign in.</p>
              <a href={PORTAL_URL} className="button button--primary field--wide">Continue to the portal</a>
            </div>
          )}
          {!hasAccounts && (isBuying || !PORTAL_URL) && (
            <div className="card form">
              <h2 className="field--wide">Accounts are not open yet</h2>
              <p className="field--wide muted">You cannot sign in or pay on this site yet. Send us your details and we will enroll you by phone.</p>
              <Link to={course ? `${ROUTES.advisor}?program=${course.slug}&mode=recorded` : ROUTES.advisor} className="button button--primary field--wide">Request enrollment</Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
