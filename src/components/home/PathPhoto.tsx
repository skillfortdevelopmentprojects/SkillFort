import { useState } from 'react';

const files = import.meta.glob<string>('../../assets/paths/*', { eager: true, import: 'default', query: '?url' });
const url = (file: string) => files[`../../assets/paths/${file}`];
const both = (name: string, type: string) => `${url(`${name}-320.${type}`)} 320w, ${url(`${name}-640.${type}`)} 640w`;

/** How wide a photo is drawn: six cards in a row, then three, then two. */
const SIZES = '(min-width: 1180px) 200px, (min-width: 640px) 24vw, 45vw';

/** A person on a transparent square. Browsers take AVIF, then WebP, then PNG, and a photo that fails falls back to the PNG. */
export default function PathPhoto({ name, role }: { name: string; role: 'before' | 'after' | 'only' }) {
  const [plain, setPlain] = useState(false);
  return (
    <picture className={`path-card__photo path-card__photo--${role}`}>
      {!plain && <source type="image/avif" srcSet={both(name, 'avif')} sizes={SIZES} />}
      {!plain && <source type="image/webp" srcSet={both(name, 'webp')} sizes={SIZES} />}
      <img src={url(`${name}.png`)} alt="" width={320} height={320} loading="lazy" decoding="async" onError={() => setPlain(true)} />
    </picture>
  );
}
