import { useEffect, useRef } from 'react';

/** Must match the media query that pins the section in journey.css. */
export const STORY_MOTION = '(prefers-reduced-motion: no-preference) and (min-height: 540px)';

/**
 * Drives a pinned section. `draw` receives the scroll progress from 0 to 1, eased so that
 * a mouse wheel moves the scene as smoothly as a trackpad. Frames are only requested while
 * the scene is still settling. When motion is not wanted, it draws the finished scene once.
 */
export function useScrollStory<T extends HTMLElement>(draw: (progress: number) => void) {
  const ref = useRef<T>(null);
  const callback = useRef(draw);
  useEffect(() => {
    callback.current = draw;
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = matchMedia(STORY_MOTION);
    let frame = 0;
    let last = 0;
    let current = -1;

    const target = () => {
      if (!motion.matches) return 1;
      const box = element.getBoundingClientRect();
      const distance = box.height - innerHeight;
      return distance > 0 ? Math.min(1, Math.max(0, -box.top / distance)) : 1;
    };
    const tick = (now: number) => {
      const goal = target();
      const elapsed = Math.min(64, now - last) / 1000;
      last = now;
      current += (goal - current) * (1 - Math.exp(-elapsed * 9));
      const settled = Math.abs(goal - current) < 0.0004;
      if (settled) current = goal;
      callback.current(current);
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const reset = () => {
      current = target();
      callback.current(current);
    };

    reset();
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', reset);
    motion.addEventListener('change', reset);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', wake);
      removeEventListener('resize', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return ref;
}
