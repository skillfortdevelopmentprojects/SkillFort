import { useState } from 'react';

interface PhotoProps {
  /** Maps "name-400.avif" to its address in the build. */
  files: Record<string, string>;
  name: string;
  widths: [number, number];
  /** The one format every browser can show. */
  fallback: 'png' | 'jpg';
  sizes: string;
  height: number;
  alt: string;
  className?: string;
  /** For a photo at the top of a page, which should not wait. */
  eager?: boolean;
}

/** Collects the files of an import.meta.glob by file name. */
export const byName = (glob: Record<string, string>) => Object.fromEntries(Object.entries(glob).map(([path, url]) => [path.split('/').pop()!, url]));

/** Browsers take AVIF, then WebP, then the fallback. A photo that fails to load also drops to the fallback. */
export default function Photo({ files, name, widths, fallback, sizes, height, alt, className, eager }: PhotoProps) {
  const [plain, setPlain] = useState(false);
  const source = (type: string) => (
    <source type={`image/${type}`} srcSet={widths.map((width) => `${files[`${name}-${width}.${type}`]} ${width}w`).join(', ')} sizes={sizes} />
  );
  return (
    <picture className={className}>
      {!plain && source('avif')}
      {!plain && source('webp')}
      <img src={files[`${name}.${fallback}`]} alt={alt} width={widths[0]} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setPlain(true)} />
    </picture>
  );
}
