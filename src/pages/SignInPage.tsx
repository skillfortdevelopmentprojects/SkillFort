import { Eye, EyeOff } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CAMPUSES, telHref } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { ROUTES } from '../lib/routes';

const PORTAL_URL = import.meta.env.VITE_PORTAL_URL;

export default function SignInPage() {
  usePageMeta('Sign In', 'Sign in to the SkillFort learner portal.');
  return (
    <section className="signin">
      <div className="container signin__grid">
        <div>
          <h1>Welcome back</h1>
          <p className="signin__lead">Sign in to reach your classes, projects and interview schedule.</p>
          <p className="muted">New here? <Link className="inline-link" to={ROUTES.advisor}>Talk to a career advisor</Link> to join a batch.</p>
        </div>
        {PORTAL_URL ? (
          <div className="card form">
            <h2 className="field--wide">Learner portal</h2>
            <p className="field--wide muted">Your classes live in the SkillFort learner portal. Continue there to sign in.</p>
            <a href={PORTAL_URL} className="button button--primary field--wide">Continue to the portal</a>
          </div>
        ) : (
          <SignInForm />
        )}
      </div>
    </section>
  );
}

/** Shown until VITE_PORTAL_URL is set. It checks the fields but never stores or sends the password. */
function SignInForm() {
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [offline, setOffline] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(String(data.get('email')))) found.email = 'Enter the email address you registered with.';
    if (!data.get('password')) found.password = 'Enter your password.';
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    setOffline(!firstInvalid);
    if (firstInvalid) (form.elements.namedItem(firstInvalid) as HTMLElement).focus();
  };

  return (
    <form className="card form" onSubmit={onSubmit} noValidate>
      <h2 className="field--wide">Sign in</h2>
      <div className="field field--wide">
        <label htmlFor="signin-email">Email</label>
        <input id="signin-email" name="email" type="email" autoComplete="username" aria-invalid={!!errors.email} aria-describedby={errors.email && 'signin-email-error'} />
        {errors.email && <p className="field__error" id="signin-email-error">{errors.email}</p>}
      </div>
      <div className="field field--wide">
        <label htmlFor="signin-password">Password</label>
        <div className="field__password">
          <input id="signin-password" name="password" type={visible ? 'text' : 'password'} autoComplete="current-password" aria-invalid={!!errors.password} aria-describedby={errors.password && 'signin-password-error'} />
          <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}>
            {visible ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
          </button>
        </div>
        {errors.password && <p className="field__error" id="signin-password-error">{errors.password}</p>}
      </div>
      <button type="submit" className="button button--primary field--wide">Sign In</button>
      <p className="field--wide muted">
        Forgot your password? <Link className="inline-link" to={ROUTES.contact}>Contact your campus</Link>
      </p>
      {offline && (
        <p className="field--wide notice" role="alert">
          Online sign-in is not available on this site yet, and your details were not sent anywhere. Call{' '}
          <a href={telHref(CAMPUSES[0].phone)}>{CAMPUSES[0].phone}</a> for access to your classes.
        </p>
      )}
    </form>
  );
}
