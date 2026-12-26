import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/** The list is drawn this many times over, so there is always another card to slide to. */
export const COPIES = 3;
/** How long each card stays in front. The current dot fills over the same time. */
export const DWELL = 4000;
/** Quiet time after the last scroll event before the row counts as at rest. */
const REST = 150;

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * An endless, self-moving row built on native scrolling, so swiping works as visitors expect.
 * The row rests in the middle copy of the list: whenever it stops in another copy, it jumps
 * by exactly one list length, which looks identical.
 */
export function useCarousel(count: number) {
  const rail = useRef<HTMLUListElement>(null);
  const target = useRef<number | null>(null);
  const touching = useRef(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !calm());
  const [held, setHeld] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  /** Scroll offset that puts a card (counted across all copies) in the centre. */
  const offsetOf = useCallback((card: number) => {
    const row = rail.current!;
    const item = row.children[card] as HTMLElement;
    return item.offsetLeft + item.offsetWidth / 2 - row.clientWidth / 2;
  }, []);
  const nearest = useCallback(() => {
    const step = offsetOf(1) - offsetOf(0);
    return Math.min(count * COPIES - 1, Math.max(0, Math.round((rail.current!.scrollLeft - offsetOf(0)) / step)));
  }, [count, offsetOf]);

  /** Moves back into the middle copy without any visible change. */
  const recentre = useCallback(() => {
    const card = nearest();
    const shift = card < count ? count : card >= count * 2 ? -count : 0;
    if (!shift) return;
    rail.current!.scrollLeft += offsetOf(count) * Math.sign(shift) - offsetOf(0) * Math.sign(shift);
    if (target.current !== null) target.current += shift;
  }, [count, nearest, offsetOf]);

  const slideTo = useCallback((card: number) => {
    target.current = card;
    rail.current!.scrollTo({ left: offsetOf(card), behavior: calm() ? 'instant' : 'smooth' });
  }, [offsetOf]);

  const move = useCallback((direction: 1 | -1) => {
    recentre();
    slideTo((target.current ?? nearest()) + direction);
  }, [nearest, recentre, slideTo]);

  /** Goes to a card by the shortest way round. */
  const show = (next: number) => {
    recentre();
    const from = nearest();
    const options = Array.from({ length: COPIES }, (_, copy) => copy * count + next);
    slideTo(options.reduce((best, card) => (Math.abs(card - from) < Math.abs(best - from) ? card : best)));
  };

  useLayoutEffect(() => {
    const row = rail.current!;
    let current = 0;
    let frame = 0;
    let rest = 0;
    const settle = () => {
      if (touching.current) return;
      target.current = null;
      recentre();
    };
    const read = () => {
      frame = 0;
      current = nearest() % count;
      setIndex(current);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
      clearTimeout(rest);
      rest = window.setTimeout(settle, REST);
    };
    const onTouch = (event: TouchEvent) => {
      touching.current = event.touches.length > 0;
      setHeld(touching.current);
      if (touching.current) target.current = null;
      else onScroll();
    };
    // Keeps the same card centred when the screen changes size, and centres the first one to begin with.
    const resize = new ResizeObserver(() => {
      row.scrollLeft = offsetOf(count + current);
    });
    resize.observe(row);
    row.addEventListener('scroll', onScroll, { passive: true });
    for (const type of ['touchstart', 'touchend', 'touchcancel'] as const) row.addEventListener(type, onTouch, { passive: true });
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(rest);
      row.removeEventListener('scroll', onScroll);
      for (const type of ['touchstart', 'touchend', 'touchcancel'] as const) row.removeEventListener(type, onTouch);
    };
  }, [count, nearest, offsetOf, recentre]);

  useEffect(() => {
    const watch = (margin: string, onChange: (inside: boolean) => void) => {
      const observer = new IntersectionObserver((entries) => onChange(entries[entries.length - 1].isIntersecting), { rootMargin: margin });
      observer.observe(rail.current!);
      return observer;
    };
    const observers = [watch('0px', setVisible), watch('600px', (inside) => inside && setNear(true))];
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const running = playing && visible && !held;
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      if (!document.hidden) move(1);
    }, DWELL);
    return () => clearInterval(timer);
  }, [running, index, move]);

  return { rail, index, near, playing, running, move, show, setHeld, toggle: () => setPlaying((now) => !now) };
}
