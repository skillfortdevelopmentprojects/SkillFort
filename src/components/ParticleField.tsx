import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

/** Most dots ever drawn. Wider screens space them further apart instead of adding more. */
const MOST = 1900;
/** Resting frame rate. It rises to the screen's own rate while someone interacts. */
const CALM_FRAME = 1000 / 30;
const LEVELS = 5;

interface Dot { x: number; y: number; homeX: number; homeY: number; vx: number; vy: number; size: number }

/**
 * A field of golden dots that fills its parent. The dots move away from the mouse or a
 * finger anywhere over the parent, then drift home. Purely decorative, and it lets every
 * click through. Rests while `active` is false; still when reduced motion is preferred.
 */
export default function ParticleField({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const running = useRef(active);
  const wake = useRef<() => void>(undefined);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current!;
    const area = canvas.parentElement!;
    const context = canvas.getContext('2d')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0, near: false };
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let reach = 0;
    let frame = 0;
    let last = 0;
    let stirred = 0;
    let lift = 0;

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      // Dots are sorted into a few brightness levels, so the colour changes only a few times a frame.
      const levels: Dot[][] = Array.from({ length: LEVELS }, () => []);
      for (const dot of dots) {
        const moved = Math.min(1, Math.hypot(dot.x - dot.homeX, dot.y - dot.homeY) / 26);
        // A slow band of light travels across the resting dots.
        const wave = calm ? 0.3 : Math.max(0, Math.sin(dot.homeX / 190 + dot.homeY / 140 - time / 1500)) ** 3 * 0.45;
        levels[Math.min(LEVELS - 1, Math.floor(Math.max(moved, wave) * LEVELS))].push(dot);
      }
      levels.forEach((level, index) => {
        const glow = index / (LEVELS - 1);
        context.globalAlpha = 0.2 + glow * 0.7;
        const grow = 1 + glow * 0.7;
        for (const { x, y, size } of level) context.fillRect(x - (size * grow) / 2, y - (size * grow) / 2, size * grow, size * grow);
      });
    };

    const tick = (time: number) => {
      frame = 0;
      if (!running.current || document.hidden) return;
      frame = requestAnimationFrame(tick);
      const busy = pointer.near || stirred > 0.15;
      if (!busy && time - last < CALM_FRAME) return;
      const pace = Math.min(50, time - last || 16) / 16.7;
      last = time;
      if (busy) {
        const drag = 0.84 ** pace;
        stirred = 0;
        for (const dot of dots) {
          let pushX = 0;
          let pushY = 0;
          if (pointer.near) {
            const dx = dot.x - pointer.x;
            const dy = dot.y - pointer.y;
            const distance = Math.hypot(dx, dy) || 1;
            if (distance < reach) {
              const push = ((1 - distance / reach) * 4.6) / distance;
              pushX = dx * push;
              pushY = dy * push;
            }
          }
          dot.vx = (dot.vx + ((dot.homeX - dot.x) * 0.03 + pushX) * pace) * drag;
          dot.vy = (dot.vy + ((dot.homeY - dot.y) * 0.03 + pushY) * pace) * drag;
          dot.x += dot.vx * pace;
          dot.y += dot.vy * pace;
          stirred = Math.max(stirred, Math.abs(dot.x - dot.homeX), Math.abs(dot.y - dot.homeY));
        }
      }
      draw(time);
    };
    const start = () => {
      if (!calm && !frame && dots.length) frame = requestAnimationFrame(tick);
    };
    wake.current = start;

    const fit = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const small = width < 700;
      const ratio = Math.min(small ? 1.5 : 2, devicePixelRatio);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.fillStyle = getComputedStyle(canvas).color;
      reach = small ? 74 : 125;
      const gap = Math.max(small ? 24 : 21, Math.sqrt((width * height) / MOST));
      dots = [];
      for (let row = 0, y = gap / 2; y < height; row++, y += gap) {
        for (let x = row % 2 ? gap : gap / 2; x < width; x += gap) {
          dots.push({ x, y, homeX: x, homeY: y, vx: 0, vy: 0, size: 1.5 + ((x * 7 + y * 13) % 10) / 9 });
        }
      }
      draw(0);
      start();
    };

    const pointAt = ({ clientX, clientY }: { clientX: number; clientY: number }) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = clientX - box.left;
      pointer.y = clientY - box.top;
      pointer.near = true;
      clearTimeout(lift);
    };
    const leave = () => { pointer.near = false; };
    const onMouse = (event: PointerEvent) => event.pointerType === 'mouse' && pointAt(event);
    // Touch events keep arriving while the page scrolls, unlike pointer events, and never block it.
    const onTouch = (event: TouchEvent) => pointAt(event.touches[0]);
    // A quick tap still shows its ripple.
    const onLift = () => { lift = window.setTimeout(leave, 260); };

    area.addEventListener('pointermove', onMouse);
    area.addEventListener('pointerleave', leave);
    area.addEventListener('touchstart', onTouch, { passive: true });
    area.addEventListener('touchmove', onTouch, { passive: true });
    area.addEventListener('touchend', onLift);
    area.addEventListener('touchcancel', onLift);
    document.addEventListener('visibilitychange', start);
    const resize = new ResizeObserver(fit);
    resize.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(lift);
      resize.disconnect();
      area.removeEventListener('pointermove', onMouse);
      area.removeEventListener('pointerleave', leave);
      area.removeEventListener('touchstart', onTouch);
      area.removeEventListener('touchmove', onTouch);
      area.removeEventListener('touchend', onLift);
      area.removeEventListener('touchcancel', onLift);
      document.removeEventListener('visibilitychange', start);
    };
  }, [theme]);

  useEffect(() => {
    running.current = active;
    if (active) wake.current?.();
  }, [active]);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
