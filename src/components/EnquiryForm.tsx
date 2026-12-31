import { CircleCheck } from 'lucide-react';
import { useId, useRef, useState, type FormEvent } from 'react';
import { SITE, telHref } from '../data/site';
import { submitEnquiry, type EnquiryResult } from '../lib/enquiry';

export interface SelectField {
  name: string;
  label: string;
  options: string[];
  initial?: string;
}

interface EnquiryFormProps {
  subject: string;
  submitLabel: string;
  selects?: SelectField[];
  messageLabel: string;
  messageRequired?: boolean;
  /** Facts to send along with what the visitor typed. */
  details?: Record<string, string>;
}

type Errors = Partial<Record<string, string>>;

function validate(data: FormData, messageRequired: boolean): Errors {
  const get = (name: string) => String(data.get(name) ?? '').trim();
  const errors: Errors = {};
  if (get('name').length < 2) errors.name = 'Enter your name.';
  const digits = get('phone').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) errors.phone = 'Enter a phone number with at least 10 digits.';
  if (!/^\S+@\S+\.\S+$/.test(get('email'))) errors.email = 'Enter an email address, such as name@example.com.';
  if (messageRequired && get('message').length < 5) errors.message = 'Tell us what you would like to know.';
  return errors;
}

export default function EnquiryForm({ subject, submitLabel, selects = [], messageLabel, messageRequired = false, details }: EnquiryFormProps) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed' | EnquiryResult>('idle');

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const data = new FormData(form.current!);
    const found = validate(data, messageRequired);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      (form.current!.elements.namedItem(firstInvalid) as HTMLElement).focus();
      return;
    }
    const fields: Record<string, string> = {
      Name: String(data.get('name')),
      Phone: String(data.get('phone')),
      Email: String(data.get('email')),
    };
    for (const select of selects) fields[select.label] = String(data.get(select.name));
    Object.assign(fields, details);
    fields.Message = String(data.get('message'));

    setStatus('sending');
    try {
      setStatus(await submitEnquiry(subject, fields));
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'sent' || status === 'email-app') {
    return (
      <div className="card form-done" role="status">
        <CircleCheck size={40} aria-hidden="true" />
        <h2>{status === 'sent' ? 'We have your enquiry' : 'One more step: press send'}</h2>
        <p>
          {status === 'sent'
            ? 'An advisor will call you on the number you gave.'
            : 'Your email app should now be open with your details filled in. Send that message and it will reach our team.'}
        </p>
        <p>
          Prefer to talk? Call <a className="inline-link" href={telHref(SITE.phone)}>{SITE.phone}</a>
          {status === 'email-app' && <> or write to <a className="inline-link" href={`mailto:${SITE.email}`}>{SITE.email}</a></>}.
        </p>
        <button type="button" className="button button--outline" onClick={() => setStatus('idle')}>Back to the form</button>
      </div>
    );
  }

  const fieldProps = (name: string) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
    onChange: () => errors[name] && setErrors({ ...errors, [name]: undefined }),
  });
  const errorFor = (name: string) => errors[name] && <p className="field__error" id={`${id}-${name}-error`}>{errors[name]}</p>;

  return (
    <form ref={form} className="card form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor={`${id}-name`}>Name</label>
        <input {...fieldProps('name')} type="text" autoComplete="name" required />
        {errorFor('name')}
      </div>
      <div className="field">
        <label htmlFor={`${id}-phone`}>Phone</label>
        <input {...fieldProps('phone')} type="tel" autoComplete="tel" inputMode="tel" required />
        {errorFor('phone')}
      </div>
      <div className="field field--wide">
        <label htmlFor={`${id}-email`}>Email</label>
        <input {...fieldProps('email')} type="email" autoComplete="email" required />
        {errorFor('email')}
      </div>
      {selects.map(({ name, label, options, initial }) => (
        <div className="field" key={name}>
          <label htmlFor={`${id}-${name}`}>{label}</label>
          <select id={`${id}-${name}`} name={name} defaultValue={initial ?? options[0]}>
            {options.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>
      ))}
      <div className="field field--wide">
        <label htmlFor={`${id}-message`}>{messageLabel}{!messageRequired && <span className="muted"> (optional)</span>}</label>
        <textarea {...fieldProps('message')} rows={4} required={messageRequired} />
        {errorFor('message')}
      </div>
      {status === 'failed' && (
        <p className="field--wide field__error" role="alert">
          Your enquiry did not go through. Try again, or call us on {SITE.phone}.
        </p>
      )}
      <button type="submit" className="button button--primary field--wide" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending' : submitLabel}
      </button>
    </form>
  );
}
