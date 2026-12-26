import { useEffect, useRef } from 'react';

/** Reports how far a tall section has scrolled past the viewport, from 0 to 1. Only listens while it is on screen. */
export function useScrollProgress<T extends HTMLElement>(onProgress: (progress: number, element: T) => void) {
  const ref = useRef<T>(null);
  const callback = useRef(onProgress);
  useEffect(() => {
    callback.current = onProgress;
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const distance = box.height - innerHeight;
      callback.current(distance > 0 ? Math.min(1, Math.max(0, -box.top / distance)) : 1, element);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        addEventListener('scroll', schedule, { passive: true });
        addEventListener('resize', schedule);
      } else {
        removeEventListener('scroll', schedule);
        removeEventListener('resize', schedule);
      }
      schedule();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    };
  }, []);

  return ref;
}
