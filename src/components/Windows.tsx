/** A grid of building windows. A fixed pattern decides which are lit, so every render matches. */
export default function Windows({ columns, rows, seed = 1 }: { columns: number; rows: number; seed?: number }) {
  const cells = Array.from({ length: columns * rows }, (_, index) => {
    const noise = Math.abs(Math.sin((index + 1) * 12.9898 * seed) * 43758.5453) % 1;
    const state = noise > 0.93 ? 'window window--flicker' : noise > 0.64 ? 'window window--lit' : 'window';
    return (
      <rect
        key={index}
        className={state}
        x={(index % columns) * 40 + 5}
        y={Math.floor(index / columns) * 52 + 5}
        width={30}
        height={42}
        rx={2}
        style={noise > 0.93 ? { animationDelay: `${(index % 7) * -1.7}s` } : undefined}
      />
    );
  });
  return (
    <svg className="windows" viewBox={`0 0 ${columns * 40} ${rows * 52}`} preserveAspectRatio="none" aria-hidden="true">
      {cells}
    </svg>
  );
}
