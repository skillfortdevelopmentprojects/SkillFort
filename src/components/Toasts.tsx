import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { closeToast, useToasts, type Toast } from '../lib/toast';

const SHOWN_FOR = 6000;

function ToastCard({ id, title, text }: Toast) {
  const [held, setHeld] = useState(false);
  // Waits while someone is reading it with the pointer or the keyboard on it.
  useEffect(() => {
    if (held) return;
    const timer = setTimeout(() => closeToast(id), SHOWN_FOR);
    return () => clearTimeout(timer);
  }, [id, held]);

  return (
    <div className="toast" data-held={held} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <svg className="toast__mark" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <circle cx="22" cy="22" r="20" />
        <path d="M13.5 22.5l6 6 11-12.5" />
      </svg>
      <p><strong>{title}</strong> {text}</p>
      <button type="button" onClick={() => closeToast(id)} aria-label="Close message"><X size={18} aria-hidden="true" /></button>
      <i aria-hidden="true" />
    </div>
  );
}

/** The corner where success messages appear. It is always on the page, so screen readers announce what is added. */
export default function Toasts() {
  const toasts = useToasts();
  return <div className="toasts" role="status">{toasts.map((toast) => <ToastCard key={toast.id} {...toast} />)}</div>;
}
