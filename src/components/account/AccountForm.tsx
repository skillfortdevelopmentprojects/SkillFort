import { Eye, EyeOff } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AccountError, register, signIn } from '../../lib/account';
import { ROUTES } from '../../lib/routes';

type Errors = Partial<Record<string, string>>;

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', onlyNew: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', onlyNew: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'username', onlyNew: false },
];

function validate(values: Record<string, string>, isNew: boolean): Errors {
  const errors: Errors = {};
  if (isNew && values.name.length < 2) errors.name = 'Enter your name.';
  const digits = (values.phone ?? '').replace(/\D/g, '').length;
  if (isNew && (digits < 10 || digits > 13)) errors.phone = 'Enter a phone number with at least 10 digits.';
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Enter an email address, such as name@example.com.';
  if (isNew && values.password.length < 8) errors.password = 'Use a password with at least 8 characters.';
  if (!values.password) errors.password = 'Enter your password.';
  return errors;
}

/** Signs in or creates an account. The page shows what comes next once there is a user. */
export default function AccountForm({ startNew }: { startNew: boolean }) {
  const [isNew, setIsNew] = useState(startNew);
  const [visible, setVisible] = useState(false);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, key === 'password' ? String(value) : String(value).trim()])) as Record<'name' | 'email' | 'phone' | 'password', string>;
    const show = (found: Errors) => {
      setErrors(found);
      const input = form.elements.namedItem(Object.keys(found)[0]);
      if (input instanceof HTMLElement) input.focus();
    };
    const found = validate(values, isNew);
    if (Object.keys(found).length) return show(found);
    setErrors({});
    setSending(true);
    try {
      await (isNew ? register(values) : signIn(values));
    } catch (error) {
      setSending(false);
      const { message, field } = error instanceof AccountError ? error : { message: 'Something went wrong. Try again.', field: undefined };
      show({ [field ?? 'form']: message });
    }
  };

  const choose = (next: boolean) => {
    setIsNew(next);
    setErrors({});
  };

  return (
    <form className="card form account" onSubmit={onSubmit} noValidate>
      <div className="account__switch field--wide" role="group" aria-label="Sign in or create an account">
        <button type="button" aria-pressed={!isNew} onClick={() => choose(false)}>Sign in</button>
        <button type="button" aria-pressed={isNew} onClick={() => choose(true)}>Create account</button>
      </div>
      {FIELDS.filter(({ onlyNew }) => isNew || !onlyNew).map(({ name, label, type, autoComplete }) => (
        <div className="field field--wide" key={name}>
          <label htmlFor={`account-${name}`}>{label}</label>
          <input id={`account-${name}`} name={name} type={type} autoComplete={autoComplete} aria-invalid={!!errors[name]} aria-describedby={errors[name] && `account-${name}-error`} />
          {errors[name] && <p className="field__error" id={`account-${name}-error`}>{errors[name]}</p>}
        </div>
      ))}
      <div className="field field--wide">
        <label htmlFor="account-password">Password{isNew && <span className="muted"> (at least 8 characters)</span>}</label>
        <div className="field__password">
          <input id="account-password" name="password" type={visible ? 'text' : 'password'} autoComplete={isNew ? 'new-password' : 'current-password'} aria-invalid={!!errors.password} aria-describedby={errors.password && 'account-password-error'} />
          <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}>
            {visible ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
          </button>
        </div>
        {errors.password && <p className="field__error" id="account-password-error">{errors.password}</p>}
      </div>
      {errors.form && <p className="field--wide field__error" role="alert">{errors.form}</p>}
      <button type="submit" className="button button--primary field--wide" disabled={sending}>{sending ? 'One moment' : isNew ? 'Create account' : 'Sign In'}</button>
      {!isNew && <p className="field--wide muted">Forgot your password? <Link className="inline-link" to={ROUTES.contact}>Contact your campus</Link></p>}
    </form>
  );
}
