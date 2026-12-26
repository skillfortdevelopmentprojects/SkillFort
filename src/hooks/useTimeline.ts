import { useEffect, useRef, useState } from 'react';

/** How far down the screen a step has to rise before it counts as reached, and before it appears. */
const REACH = 0.6;
const APPEAR = 0.84;

/**
 * Follows a list of steps as the page scrolls. Returns the step being read, marks steps with
 * data-seen once they have come into view, and writes the overall progress (0 to 1) to --fill
 * on every element marked data-fill. Only listens while the section is on screen.
 */
export function useTimeline<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const steps = [...section.querySelectorAll<HTMLElement>('[data-step]')];
    const fills = [...section.querySelectorAll<HTMLElement | SVGElement>('[data-fill]')];
    let frame = 0;

    const update = () => {
      frame = 0;
      const tops = steps.map((step) => step.getBoundingClientRect().top);
      const end = steps[steps.length - 1].getBoundingClientRect().top;
      // Never further down than one step's height, so on tall screens the next step cannot take over early.
      const line = Math.min(innerHeight * REACH, steps[0].offsetHeight);
      const progress = Math.min(1, Math.max(0, (line - tops[0]) / Math.max(1, end - tops[0])));
      for (const fill of fills) fill.style.setProperty('--fill', progress.toFixed(3));
      steps.forEach((step, index) => {
        if (tops[index] < innerHeight * APPEAR) step.dataset.seen = 'true';
      });
      setActive(Math.max(0, tops.findLastIndex((top) => top <= line + 1)));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver((entries) => {
      // Several changes can arrive together; only the newest is still true.
      const entry = entries[entries.length - 1];
      const change = entry.isIntersecting ? addEventListener : removeEventListener;
      change('scroll', schedule, { passive: true } as AddEventListenerOptions);
      change('resize', schedule);
      schedule();
    });
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    };
  }, []);

  return { ref, active };
}
