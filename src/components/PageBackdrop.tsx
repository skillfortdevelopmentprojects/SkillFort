import type { CSSProperties } from 'react';
import { useOnScreen } from '../hooks/useOnScreen';
import Windows from './Windows';

/** Floating 3D panes: place and size are in backdrop.css, so each screen size can arrange them. */
const SLABS = ['gold', 'navy', 'glass', 'gold', 'navy', 'glass'];
/** Specks of light: position from the right and top in %, size in px, then timing in seconds. */
const MOTES = [[6, 70, 5, 11, 0], [14, 88, 3, 13, -4], [21, 62, 4, 12, -8], [27, 92, 3, 15, -2], [33, 74, 5, 14, -10], [39, 84, 3, 12, -6], [3, 48, 3, 13, -9], [18, 40, 4, 16, -12], [44, 66, 3, 15, -7], [30, 50, 3, 14, -3]];

/** Decorative background of the page headers: a wall of windows in perspective, with floating panes in front. */
export default function PageBackdrop() {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>();
  return (
    <div ref={ref} className="backdrop" data-moving={onScreen} aria-hidden="true">
      <div className="backdrop__glow" />
      <div className="backdrop__grid"><i /></div>
      <div className="backdrop__wall"><div><Windows columns={12} rows={7} seed={2} /></div></div>
      {SLABS.map((tone, index) => (
        <div key={index} className={`slab slab--${tone}`}><div><span><i /><i /><i /></span></div></div>
      ))}
      {MOTES.map(([right, top, size, time, delay]) => (
        <b key={right} style={{ right: `${right}%`, top: `${top}%`, width: size, height: size, animationDuration: `${time}s`, animationDelay: `${delay}s` } as CSSProperties} />
      ))}
    </div>
  );
}
