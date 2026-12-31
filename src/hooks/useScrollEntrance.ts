import { useEffect, type RefObject } from 'react';

type Animate = (element: HTMLElement) => () => void;

/** Fetches a section's scroll animation when the visitor gets close, and removes it with the section. `load` must be a constant. */
export function useScrollEntrance(ref: RefObject<HTMLElement | null>, load: () => Promise<Animate>) {
  useEffect(() => {
    const element = ref.current!;
    let stop: (() => void) | undefined;
    let gone = false;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      // Without the animation the section is simply there, so a failed download needs no handling.
      load().then((animate) => { if (!gone) stop = animate(element); }, () => {});
    }, { rootMargin: '900px' });
    observer.observe(element);
    return () => {
      gone = true;
      observer.disconnect();
      stop?.();
    };
  }, [ref, load]);
}
