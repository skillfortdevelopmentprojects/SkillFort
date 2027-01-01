import { ArrowLeft, LockKeyhole, Mail, MailCheck, Phone, User as UserIcon } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AccountError, register, requestReset, resetPassword, savePhone, signIn, signOut, useSession } from '../../lib/account';
import { accountHref, ROUTES } from '../../lib/routes';
import { showToast } from '../../lib/toast';
import AuthField, { type FieldProps } from './AuthField';
import GoogleButton from './GoogleButton';

export type AuthView = 'signIn' | 'signUp' | 'forgot' | 'reset' | 'phone';
type Values = Record<string, string>;
type Errors = Partial<Record<string, string>>;
type FieldName = 'name' | 'email' | 'phone' | 'password' | 'confirm';

const NAME = { name: 'name', label: 'Full name', icon: UserIcon, type: 'text', autoComplete: 'name' } as const;
const EMAIL = { name: 'email', label: 'Email address', icon: Mail, type: 'email', autoComplete: 'username' } as const;
const PHONE = { name: 'phone', label: 'Mobile number', icon: Phone, type: 'tel', autoComplete: 'tel' } as const;
const PASSWORD = { name: 'password', label: 'Password', icon: LockKeyhole, type: 'password', autoComplete: 'current-password' } as const;
const NEW_PASSWORD = { ...PASSWORD, autoComplete: 'new-password', hint: 'At least 8 characters' } as const;
const CONFIRM = { name: 'confirm', label: 'Confirm password', icon: LockKeyhole, type: 'password', autoComplete: 'new-password' } as const;

const VIEWS: Record<AuthView, { title: string; lead: string; button: string; busy: string; fields: (Omit<FieldProps, 'onCheck'> & { name: FieldName })[] }> = {
  signIn: { title: 'Sign in', lead: 'Use your email, or continue with Google.', button: 'Sign in', busy: 'Signing in', fields: [EMAIL, PASSWORD] },
  signUp: {
    title: 'Create account', lead: 'It takes about a minute.', button: 'Create account', busy: 'Creating your account',
    fields: [{ ...NAME, half: true }, { ...PHONE, half: true }, EMAIL, { ...NEW_PASSWORD, half: true }, { ...CONFIRM, half: true }],
  },
  forgot: { title: 'Forgot password?', lead: 'Enter your email and we will send you a link to choose a new one.', button: 'Send the link', busy: 'Sending', fields: [EMAIL] },
  reset: { title: 'Choose a new password', lead: 'You will be signed in, and signed out on every other device.', button: 'Save password', busy: 'Saving', fields: [NEW_PASSWORD, CONFIRM] },
  phone: { title: 'Add your mobile number', lead: 'We call this number about your courses and payments.', button: 'Save and continue', busy: 'Saving', fields: [PHONE] },
};

/** What is wrong with one field, or nothing. The server checks again. */
function problemWith(name: string, values: Values, isNew: boolean) {
  const value = values[name] ?? '';
  const digits = value.replace(/\D/g, '').length;
  switch (name) {
    case 'name': return value.length < 2 ? 'Enter your full name.' : undefined;
    case 'email': return /^\S+@\S+\.\S+$/.test(value) ? undefined : 'Enter an email address, such as name@example.com.';
    case 'phone': return digits < 10 || digits > 13 ? 'Enter a mobile number with at least 10 digits.' : undefined;
    case 'password': return !value ? 'Enter your password.' : isNew && value.length < 8 ? 'Use a password with at least 8 characters.' : undefined;
    case 'confirm': return !value ? 'Enter the password again.' : value !== values.password ? 'The two passwords are different.' : undefined;
    case 'terms': return value ? undefined : 'Agree to the Terms and Conditions to create your account.';
  }
}

/** Spaces around a name or email are a slip. In a password they are part of it. */
const valuesOf = (form: HTMLFormElement): Values =>
  Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, key === 'password' || key === 'confirm' ? String(value) : String(value).trim()]));

interface Props {
  view: AuthView;
  next: string;
  token: string;
  notice?: string;
  /** Kept by the page, so an email that was typed once follows from Sign In to Sign Up. */
  email: string;
  onEmail: (email: string) => void;
  takeFocus: boolean;
  children?: React.ReactNode;
}

/** The form of each account page. Once there is a user, the page decides what comes next. */
export default function AccountForm({ view, next, token, notice, email, onEmail, takeFocus, children }: Props) {
  const { title, lead, button, busy, fields } = VIEWS[view];
  const { options } = useSession();
  const [remember, setRemember] = useState(true);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<'email' | 'terminal' | 'demo'>();
  const [errors, setErrors] = useState<Errors>({});
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const isNew = view !== 'signIn';
  const cannotReset = view === 'forgot' && !options.resets;

  // Tells keyboard and screen reader users that the form has changed, without opening a phone's keyboard.
  useEffect(() => {
    if (takeFocus || sent) heading.current!.focus({ preventScroll: true });
  }, [takeFocus, sent]);

  const onCheck = (name: string, always: boolean) => {
    const values = valuesOf(form.current!);
    if (name === 'email') onEmail(values.email);
    setErrors((old) => {
      const found: Errors = { ...old, form: undefined };
      // While typing, only an error that is already showing gets checked. An empty field is left for the button.
      if (old[name] || (always && values[name])) found[name] = problemWith(name, values, isNew);
      if (name === 'password' && old.confirm) found.confirm = problemWith('confirm', values, isNew);
      return found;
    });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const element = event.currentTarget;
    const values = valuesOf(element);
    const show = (found: Errors) => {
      setErrors(found);
      const input = element.elements.namedItem(Object.keys(found)[0]);
      if (input instanceof HTMLElement) input.focus();
    };
    const found = Object.fromEntries([...fields.map(({ name }) => name as string), ...(view === 'signUp' ? ['terms'] : [])].map((name) => [name, problemWith(name, values, isNew)]).filter(([, problem]) => problem)) as Errors;
    if (Object.keys(found).length) return show(found);
    setErrors({});
    setSending(true);
    try {
      if (view === 'signIn') {
        await signIn({ email: values.email, password: values.password, remember });
        showToast('Login successful!', 'Welcome back to SkillFort.');
      }
      if (view === 'signUp') {
        await register(values as Record<'name' | 'email' | 'phone' | 'password', string>);
        showToast('Account created successfully!', 'Welcome to SkillFort.');
      }
      if (view === 'reset') await resetPassword(token, values.password);
      if (view === 'phone') await savePhone(values.phone);
      if (view === 'forgot') {
        setSent(await requestReset(values.email));
        setSending(false);
      }
    } catch (error) {
      setSending(false);
      const { message, field } = error instanceof AccountError ? error : { message: 'Something went wrong. Try again.', field: undefined };
      show({ [field && fields.some(({ name }) => name === field) ? field : 'form']: message });
    }
  };

  const back = <p className="auth__swap auth__row"><Link className="auth__link" to={accountHref(ROUTES.signIn, next)}><ArrowLeft size={17} aria-hidden="true" /> Back to sign in</Link></p>;

  if (sent) {
    return (
      <div className="auth__form">
        <MailCheck className="auth__done auth__row" size={46} aria-hidden="true" />
        <h1 ref={heading} tabIndex={-1} className="auth__row">{sent === 'email' ? 'Check your email' : sent === 'demo' ? 'Demo complete' : 'Your link is ready'}</h1>
        <p className="auth__lead auth__row">
          {sent === 'email'
            ? <>If <strong>{email}</strong> has an account, a link is on its way. It works for 30 minutes. Look in your spam folder too.</>
            : sent === 'demo' ? <>This is a preview, so no email was sent to <strong>{email}</strong>.</>
            : <>Email is not set up yet, so the link was printed in the terminal that runs this site. It is there if <strong>{email}</strong> has an account.</>}
        </p>
        {back}
      </div>
    );
  }

  return (
    <form ref={form} className="auth__form account" onSubmit={onSubmit} noValidate>
      <h1 ref={heading} tabIndex={-1} className="auth__row">{title}</h1>
      <p className="auth__lead auth__row">{cannotReset ? 'We cannot send password links yet. Your campus can help you get back into your account.' : children ? 'Your course is saved. You will come straight back to checkout.' : lead}</p>
      {children}
      {notice && <p className="auth__note auth__row" role="alert">{notice}</p>}
      {cannotReset ? <Link to={ROUTES.contact} className="button button--primary button--gold auth__submit auth__row">Contact your campus</Link> : (
        <>
          <div className="auth__fields">
            {fields.map((field) => <AuthField key={field.name} {...field} defaultValue={field.name === 'email' ? email : undefined} error={errors[field.name]} onCheck={onCheck} />)}
          </div>
          {view === 'signIn' && (
            <div className="auth__options auth__row">
              <label className="auth__remember"><input type="checkbox" checked={remember} onChange={() => setRemember(!remember)} /> Remember me</label>
              <Link className="auth__link" to={accountHref(ROUTES.forgotPassword, next)}>Forgot password?</Link>
            </div>
          )}
          {view === 'signUp' && (
            <div className="auth__terms auth__row">
              <label className="auth__remember"><input type="checkbox" name="terms" aria-invalid={!!errors.terms} aria-describedby={errors.terms && 'account-terms-error'} onChange={() => errors.terms && onCheck('terms', false)} /> I agree to the Terms and Conditions</label>
              {errors.terms && <p className="field__error" id="account-terms-error">{errors.terms}</p>}
            </div>
          )}
          {errors.form && <p className="auth__note auth__note--error" role="alert">{errors.form}</p>}
          <button type="submit" className="button button--primary button--gold auth__submit auth__row" disabled={sending}>{sending ? <><span className="auth__spinner" aria-hidden="true" /> {busy}</> : button}</button>
        </>
      )}
      {(view === 'signIn' || view === 'signUp') && <GoogleButton next={next} remember={view === 'signUp' || remember} />}
      {view === 'signIn' && <p className="auth__swap auth__row">New to SkillFort? <Link className="auth__link" to={accountHref(ROUTES.signUp, next)}>Create an account</Link></p>}
      {view === 'signUp' && <p className="auth__swap auth__row">Already have an account? <Link className="auth__link" to={accountHref(ROUTES.signIn, next)}>Sign in</Link></p>}
      {(view === 'forgot' || view === 'reset') && back}
      {view === 'phone' && <p className="auth__swap auth__row">Not you? <button type="button" className="auth__link" onClick={() => signOut().catch((error: Error) => setErrors({ form: error.message }))}>Sign out</button></p>}
    </form>
  );
}
