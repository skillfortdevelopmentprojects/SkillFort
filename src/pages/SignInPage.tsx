import { useState } from 'react';
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom';
import AccountForm, { type AuthView } from '../components/account/AccountForm';
import AccountOverview from '../components/account/AccountOverview';
import AuthStage from '../components/account/AuthStage';
import CoursePhoto from '../components/courses/CoursePhoto';
import { programsBySlug } from '../data/programs';
import { usePageMeta } from '../hooks/usePageMeta';
import { hasAccounts, useSession } from '../lib/account';
import { rupees } from '../lib/price';
import { ROUTES } from '../lib/routes';

const PORTAL_URL = import.meta.env.VITE_PORTAL_URL;

const VIEW_OF: Record<string, AuthView> = { [ROUTES.signUp]: 'signUp', [ROUTES.forgotPassword]: 'forgot', [ROUTES.resetPassword]: 'reset' };
const META: Record<AuthView, [string, string]> = {
  signIn: ['Sign In', 'Sign in to your SkillFort account.'],
  signUp: ['Sign Up', 'Create a SkillFort account to buy recorded video courses.'],
  forgot: ['Forgot Password', 'Get a link to choose a new SkillFort password.'],
  reset: ['New Password', 'Choose a new password for your SkillFort account.'],
  phone: ['Your Mobile Number', 'Add a mobile number to your SkillFort account.'],
};
const GOOGLE_NOTICES: Record<string, string> = {
  cancelled: 'You stopped before Google finished. Try again, or use your email.',
  failed: 'Google could not sign you in. Try again, or use your email.',
  unavailable: 'Google sign-in is not available right now. Use your email instead.',
};

/** Only pages of this site, so a link cannot send someone elsewhere after they sign in. */
function isOwnPage(next: string) {
  try {
    // Browsers read "/\site" and "/<tab>/site" as another site, so let the browser's own rules decide.
    return next.startsWith('/') && new URL(next, location.origin).origin === location.origin;
  } catch {
    return false;
  }
}

/** Sign In, Sign Up, Forgot Password and New Password. They share one page, so each can flow into the next. */
export default function SignInPage() {
  const { pathname, hash } = useLocation();
  const [params] = useSearchParams();
  const { ready, user } = useSession();
  const [email, setEmail] = useState('');

  const view = user ? 'phone' : VIEW_OF[pathname.replace(/\/$/, '')] ?? 'signIn';
  const [title, description] = META[view];
  usePageMeta(user?.phone ? 'My Account' : title, description);

  const asked = params.get('next') ?? '';
  const next = isOwnPage(asked) ? asked : '';
  const isBuying = next.startsWith(ROUTES.checkout);
  const [course] = programsBySlug([new URLSearchParams(next.split('?')[1]).get('course') ?? '']);
  const token = new URLSearchParams(hash.slice(1)).get('token') ?? '';

  if (!ready) return <div className="route-loading" role="status"><span className="sr-only">Checking your account</span></div>;
  if (user?.phone) {
    if (next || pathname !== ROUTES.signIn) return <Navigate to={next || ROUTES.signIn} replace />;
    return <AccountOverview user={user} portal={PORTAL_URL} />;
  }

  const picked = isBuying && course && (
    <div className="signin__course auth__row">
      <CoursePhoto slug={course.slug} sizes="96px" />
      <p><span>{course.name}</span>{course.price && <strong>{rupees(course.price.current)}</strong>}</p>
    </div>
  );

  return (
    <section className="signin">
      <div className="container">
        <AuthStage view={view}>
          {(shown, isSwapped) => hasAccounts ? (
            <>
              <AccountForm view={shown} next={next} token={token} notice={shown === 'signIn' ? GOOGLE_NOTICES[params.get('google') ?? ''] : undefined} email={email} onEmail={setEmail} takeFocus={isSwapped}>
                {shown === 'signIn' || shown === 'signUp' ? picked : undefined}
              </AccountForm>
              {PORTAL_URL && shown === 'signIn' && <p className="auth__portal auth__row">Classes are in the learner portal. <a className="auth__link" href={PORTAL_URL}>Continue to the portal</a></p>}
            </>
          ) : PORTAL_URL && !isBuying ? (
            <div className="auth__form">
              <h1 className="auth__row">Learner portal</h1>
              <p className="auth__lead auth__row">Your classes live in the SkillFort learner portal. Continue there to sign in.</p>
              <a href={PORTAL_URL} className="button button--primary button--gold auth__submit auth__row">Continue to the portal</a>
            </div>
          ) : (
            <div className="auth__form">
              <h1 className="auth__row">Accounts are not open yet</h1>
              {picked}
              <p className="auth__lead auth__row">You cannot sign in or pay on this site yet. Send us your details and we will enroll you by phone.</p>
              <Link to={course ? `${ROUTES.advisor}?program=${course.slug}&mode=recorded` : ROUTES.advisor} className="button button--primary button--gold auth__submit auth__row">Request enrollment</Link>
            </div>
          )}
        </AuthStage>
      </div>
    </section>
  );
}
