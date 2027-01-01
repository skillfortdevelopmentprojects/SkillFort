import { useEffect, useState, type ReactNode } from 'react';
import { COVERED_AFTER, useLiquidPanel } from '../../hooks/useLiquidPanel';
import { usePointerDepth } from '../../hooks/usePointerDepth';
import { LogoImage } from '../Logo';
import type { AuthView } from './AccountForm';
import Orb from './Orb';

const WELCOME: Record<AuthView, { title: string; text: string }> = {
  signIn: { title: 'Welcome back', text: 'Pick up where you left off. Your courses and orders are in your account.' },
  signUp: { title: 'Start learning', text: 'One account for every recorded course you buy, to watch at your own pace.' },
  forgot: { title: 'It happens', text: 'A new password takes two minutes. Your courses and orders stay as they are.' },
  reset: { title: 'Almost there', text: 'Choose a password that you do not use anywhere else.' },
  phone: { title: 'One last step', text: 'Your account is ready. We only need a number to reach you on.' },
};

/**
 * The card of the account pages: a liquid navy panel with the welcome on one side and the form on the other. When the view
 * changes, the panel flows across the card, and the form changes while it is covered.
 */
export default function AuthStage({ view, children }: { view: AuthView; children: (shown: AuthView, isSwapped: boolean) => ReactNode }) {
  const [shown, setShown] = useState(view);
  const [isSwapped, setIsSwapped] = useState(false);
  const { card, band, path } = useLiquidPanel(view === 'signUp' ? 'right' : 'left', view);
  const scene = usePointerDepth<HTMLDivElement>();

  useEffect(() => {
    if (view === shown) return;
    const timer = setTimeout(() => {
      setShown(view);
      setIsSwapped(true);
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : COVERED_AFTER);
    return () => clearTimeout(timer);
  }, [view, shown]);

  const { title, text } = WELCOME[shown];
  return (
    <div ref={scene} className="auth">
      <div ref={card} className="auth__card" data-side={view === 'signUp' ? 'right' : 'left'} data-shown={shown === 'signUp' ? 'right' : 'left'} data-leaving={view !== shown}>
        <svg className="auth__liquid" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="auth-liquid" x1="0" y1="0" x2="0.5" y2="1">
              <stop offset="0" stopColor="#2f477a" /><stop offset="0.55" stopColor="#1b2b4e" /><stop offset="1" stopColor="#0f1a33" />
            </linearGradient>
          </defs>
          <path ref={path} fill="url(#auth-liquid)" />
        </svg>
        <div className="auth__orbs" aria-hidden="true"><Orb name="large" /><Orb name="small" /><Orb name="middle" /></div>
        <div ref={band} className="auth__welcome" key={`welcome-${shown}`}>
          <LogoImage on="dark" />
          <p className="auth__title auth__row">{title}</p>
          <p className="auth__row">{text}</p>
        </div>
        <div className="auth__side" key={shown}>{children(shown, isSwapped)}</div>
      </div>
    </div>
  );
}
