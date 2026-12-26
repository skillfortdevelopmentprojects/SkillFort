import { useEffect, useRef } from 'react';

/**
 * Writes the pointer position to --px and --py (from -1 to 1) on the element, so CSS
 * can turn it into tilt or parallax without re-rendering React. Does nothing on touch
 * screens or when the visitor prefers reduced motion.
 */
export function usePointerDepth<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = element.getBoundingClientRect();
        element.style.setProperty('--px', (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
        element.style.setProperty('--py', (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      element.style.setProperty('--px', '0');
      element.style.setProperty('--py', '0');
    };

    element.addEventListener('pointermove', onMove);
    element.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return ref;
}
