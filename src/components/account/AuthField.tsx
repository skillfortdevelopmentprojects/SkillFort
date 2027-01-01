import { Eye, EyeOff, type LucideIcon } from 'lucide-react';
import { useState } from 'react';

export interface FieldProps {
  name: string;
  label: string;
  icon: LucideIcon;
  type: 'text' | 'tel' | 'email' | 'password';
  autoComplete: string;
  defaultValue?: string;
  hint?: string;
  error?: string;
  half?: boolean;
  onCheck: (name: string, always: boolean) => void;
}

/** An input whose label moves up when there is something in it. Passwords get a button to show them. */
export default function AuthField({ name, label, icon: Icon, type, autoComplete, defaultValue, hint, error, half, onCheck }: FieldProps) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const id = `account-${name}`;
  const note = error ? `${id}-error` : hint && `${id}-hint`;
  return (
    <div className={`auth-field auth__row${half ? ' auth-field--half' : ''}`}>
      <div className="auth-field__box" data-password={isPassword}>
        <Icon size={19} aria-hidden="true" />
        {/* The placeholder is a space, so CSS can tell an empty field from a filled one. */}
        <input
          id={id} name={name} type={isPassword && visible ? 'text' : type} autoComplete={autoComplete} defaultValue={defaultValue} placeholder=" "
          autoCapitalize={type === 'text' ? 'words' : 'none'} spellCheck={false} required aria-invalid={!!error} aria-describedby={note}
          onInput={() => onCheck(name, false)} onBlur={() => onCheck(name, true)}
        />
        <label htmlFor={id}>{label}</label>
        {isPassword && (
          <button type="button" onClick={() => setVisible(!visible)} aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}>
            {visible ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
          </button>
        )}
      </div>
      {error ? <p className="field__error" id={`${id}-error`}>{error}</p> : hint && <p className="auth-field__hint" id={`${id}-hint`}>{hint}</p>}
    </div>
  );
}
