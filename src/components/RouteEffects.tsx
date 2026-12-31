import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/** On navigation: scroll to the hash target or the top, and move focus into the new page. */
export default function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (hash) {
      previous.current = pathname;
      // The target may belong to a lazy page that has not rendered yet.
      let tries = 0;
      const timer = setInterval(() => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) target.scrollIntoView();
        if (target || ++tries > 40) clearInterval(timer);
      }, 50);
      return () => clearInterval(timer);
    }
    if (previous.current === pathname) return;
    previous.current = pathname;
    scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash, key]); // The key lets the same link work again after scrolling away.

  return null;
}
