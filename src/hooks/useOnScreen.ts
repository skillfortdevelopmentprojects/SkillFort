import { useEffect, useRef, useState } from 'react';

/** Tells whether an element is on screen, so its animations can rest while nobody can see them. */
export function useOnScreen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setOnScreen(entries[entries.length - 1].isIntersecting), { rootMargin: '100px' });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return [ref, onScreen] as const;
}
