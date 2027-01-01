import { useEffect, useRef } from 'react';

export type PanelSide = 'left' | 'right';

/** The coloured area is one shape with two long edges. Each edge is a row of points that move on their own, which makes it flow. */
const ROWS = 12;
/** Where the curved edge rests, from the top of the card to the bottom, as a share of its width. */
const REST = [0.445, 0.474, 0.49, 0.493, 0.484, 0.461, 0.425, 0.373, 0.302, 0.208, 0.1, 0.01, -0.06];
const OUT_LEFT = REST.map(() => -0.12);
const OUT_RIGHT = REST.map(() => 1.12);
const MIRRORED = REST.map((x) => 1 - x);
/** On a narrow card the panel is a band along the top with a wavy lower edge. 0 is at rest, 1 covers the card. */
const BAND = REST.map(() => 0);
const COVER = REST.map(() => 1);

const DURATION = 620;
const SPREAD = 260;
/** The card is covered at about this time, which is when the form behind it can change. */
export const COVERED_AFTER = 520;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (t: number) => Math.min(1, Math.max(0, t));

/** A smooth line through the points, as the curve part of an SVG path. */
function curve(points: [number, number][]) {
  const at = (index: number) => points[Math.min(points.length - 1, Math.max(0, index))];
  return points.slice(1).map(([x, y], i) => {
    const [[ax, ay], [bx, by], [dx, dy]] = [at(i - 1), at(i), at(i + 2)];
    return `C${[bx + (x - ax) / 6, by + (y - ay) / 6, x - (dx - bx) / 6, y - (dy - by) / 6, x, y].map((n) => n.toFixed(1)).join(' ')}`;
  }).join('');
}

/**
 * Draws the panel into an SVG path and lets it flow to the other side of the card when `side` or `view` changes.
 * The card needs the attribute data-narrow set by this hook for its one-column layout.
 */
export function useLiquidPanel(side: PanelSide, view: string) {
  const card = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const edges = useRef({ start: OUT_LEFT, end: OUT_LEFT, drop: BAND });
  /** Where the panel last came to rest. Null until it has arrived for the first time. */
  const settled = useRef<{ side: PanelSide; view: string } | null>(null);

  const draw = useRef(() => {
    // A last frame can still arrive while the page is being left.
    if (!card.current || !band.current || !path.current) return;
    const { offsetWidth: w, offsetHeight: h } = card.current;
    const { start, end, drop } = edges.current;
    const isNarrow = card.current.dataset.narrow === 'true';
    path.current.ownerSVGElement!.setAttribute('viewBox', `0 0 ${w} ${h}`);
    if (isNarrow) {
      const rest = band.current.offsetHeight;
      const line = drop.map((share, i): [number, number] => [(i / ROWS) * w, rest + Math.sin((i / ROWS) * Math.PI * 1.55 + 0.5) * 15 - 8 + share * (h - rest + 50)]);
      path.current.setAttribute('d', `M0 -2L${line[0].join(' ')}${curve(line)}L${w} -2Z`);
    } else {
      const points = (edge: number[]) => edge.map((x, i): [number, number] => [x * w, (i / ROWS) * (h + 4) - 2]);
      const [left, right] = [points(start), points(end).reverse()];
      path.current.setAttribute('d', `M${left[0].join(' ')}${curve(left)}L${right[0].join(' ')}${curve(right)}Z`);
    }
  });

  // Redraws when the card changes size, and switches between the wide and the narrow layout.
  useEffect(() => {
    const element = card.current!;
    const narrow = matchMedia('(max-width: 899px)');
    const update = () => {
      element.dataset.narrow = String(narrow.matches);
      draw.current();
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Compares with where the panel came to rest, not with where it was last sent. A move that was cut short, which React's
    // development mode does to every first one, then simply starts again.
    const before = settled.current;
    const isFirst = before === null;
    const moved = before?.side !== side;
    if (!moved && before?.view === view) return;
    settled.current = before && { side: before.side, view: '' };
    const isNarrow = card.current!.dataset.narrow === 'true';
    const rest = side === 'left' ? { start: OUT_LEFT, end: REST } : { start: MIRRORED, end: OUT_RIGHT };
    const from = { ...edges.current };
    const settle = () => {
      edges.current = { ...rest, drop: BAND };
      settled.current = { side, view };
      draw.current();
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return settle();
    if (isNarrow && isFirst) return settle();

    // Each time the wave bends a little differently.
    const phase = Math.random() * Math.PI * 2;
    const wave = REST.map((_, i) => (Math.sin(phase + i * 0.42) + 1) / 2);
    const mix = (a: number[], b: number[], time: number) => a.map((x, i) => x + (b[i] - x) * ease(clamp((time - wave[i] * SPREAD) / DURATION)));
    const total = isFirst ? DURATION + SPREAD : (DURATION + SPREAD) * 1.5;
    let begin = 0;
    let frame = requestAnimationFrame(function step(now) {
      begin ||= now;
      const time = now - begin;
      if (isNarrow) {
        edges.current = { ...rest, drop: time < COVERED_AFTER + 120 ? mix(from.drop, COVER, time * 1.4) : mix(COVER, BAND, time - COVERED_AFTER - 120) };
      } else if (side === 'left') {
        // The leading edge fills the card first, then the other edge follows it across.
        edges.current = { start: mix(from.start, OUT_LEFT, time * 1.35), end: mix(from.end, REST, isFirst ? time : time - 380), drop: BAND };
      } else {
        edges.current = { start: mix(from.start, MIRRORED, isFirst ? time : time - 380), end: mix(from.end, OUT_RIGHT, time * 1.35), drop: BAND };
      }
      draw.current();
      if (time < total + 60) frame = requestAnimationFrame(step);
      else settle();
    });
    return () => cancelAnimationFrame(frame);
  }, [side, view]);

  return { card, band, path };
}
