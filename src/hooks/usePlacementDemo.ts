import { useEffect, useRef, useState } from 'react';

export const DAYS = 45;
export const INTERVIEW_DAY = 38;
const COUNT_MS = 2200;
const NOTE_MS = 3200;

/**
 * Runs the example plan in the hero. It counts up to the interview day the first time it is
 * seen, then swaps notifications while it is on screen. Visitors can pause it or pick a day.
 */
export function usePlacementDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [isCalm] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [day, setDay] = useState(isCalm ? INTERVIEW_DAY : 0);
  const [isCounting, setCounting] = useState(!isCalm);
  const [isPlaying, setPlaying] = useState(!isCalm);
  const [isVisible, setVisible] = useState(false);
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setVisible(entries[entries.length - 1].isIntersecting), { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !isCounting) return;
    const start = performance.now() + 500;
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, Math.max(0, (now - start) / COUNT_MS));
      setDay(Math.round((1 - (1 - progress) ** 2) * INTERVIEW_DAY));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setCounting(false);
    });
    return () => cancelAnimationFrame(frame);
  }, [isVisible, isCounting]);

  useEffect(() => {
    if (!isVisible || !isPlaying) return;
    const timer = setInterval(() => setTurn((now) => now + 1), NOTE_MS);
    return () => clearInterval(timer);
  }, [isVisible, isPlaying]);

  return {
    ref,
    day,
    turn,
    isPlaying,
    setDay: (next: number) => {
      setCounting(false);
      setDay(next);
    },
    togglePlaying: () => setPlaying((now) => !now),
  };
}
