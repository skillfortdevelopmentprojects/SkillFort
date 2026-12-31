import Photo, { byName } from '../Photo';

const files = byName(import.meta.glob<string>('../../assets/paths/*', { eager: true, import: 'default', query: '?url' }));

/** How wide a photo is drawn: six cards in a row, then three, then two. */
const SIZES = '(min-width: 1180px) 200px, (min-width: 640px) 24vw, 45vw';

/** A person on a transparent square. */
export default function PathPhoto({ name, role }: { name: string; role: 'before' | 'after' | 'only' }) {
  return <Photo files={files} name={name} widths={[320, 640]} fallback="png" sizes={SIZES} height={320} alt="" className={`path-card__photo path-card__photo--${role}`} />;
}
