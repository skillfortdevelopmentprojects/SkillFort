import { useEffect, useRef, type RefObject } from 'react';

/**
 * A 3D compass that answers "which way?": its needle turns towards the pointer anywhere in
 * the area around it, and towards whichever link has keyboard focus.
 */
export default function Compass({ area }: { area: RefObject<HTMLElement | null> }) {
  const compass = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const around = area.current;
    const dial = compass.current;
    if (!around || !dial || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let angle = 0;

    const pointAt = (x: number, y: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = dial.getBoundingClientRect();
        const next = (Math.atan2(x - box.left - box.width / 2, box.top + box.height / 2 - y) * 180) / Math.PI;
        // Always turn the short way round.
        angle += ((((next - angle) % 360) + 540) % 360) - 180;
        dial.style.setProperty('--angle', `${angle.toFixed(1)}deg`);
      });
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') pointAt(event.clientX, event.clientY);
    };
    const onFocus = (event: FocusEvent) => {
      const box = (event.target as HTMLElement).getBoundingClientRect();
      pointAt(box.left + box.width / 2, box.top + box.height / 2);
    };

    around.addEventListener('pointermove', onMove);
    around.addEventListener('focusin', onFocus);
    return () => {
      cancelAnimationFrame(frame);
      around.removeEventListener('pointermove', onMove);
      around.removeEventListener('focusin', onFocus);
    };
  }, [area]);

  return (
    <div className="compass" ref={compass} aria-hidden="true">
      <div className="compass__body">
        <div className="compass__dial" />
        <div className="compass__sway"><div className="compass__needle" /></div>
        <div className="compass__hub" />
      </div>
    </div>
  );
}
