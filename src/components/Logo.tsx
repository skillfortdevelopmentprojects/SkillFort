import { Link } from 'react-router-dom';
import logoOnDark from '../assets/logo-on-dark.webp';
import logoOnLight from '../assets/logo-on-light.webp';
import { useTheme } from '../context/ThemeContext';
import { ROUTES } from '../lib/routes';

export function LogoImage({ on }: { on: 'dark' | 'light' }) {
  return <img src={on === 'dark' ? logoOnDark : logoOnLight} alt="SkillFort" width={819} height={144} />;
}

export default function Logo({ onNavigate }: { onNavigate?: () => void }) {
  const { theme } = useTheme();
  return (
    <Link to={ROUTES.home} className="logo" aria-label="SkillFort home" onClick={onNavigate}>
      <LogoImage on={theme} />
    </Link>
  );
}
