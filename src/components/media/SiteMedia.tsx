import { useState } from 'react';
import { BRAND_ASSETS } from '../../data/brandAssets';

export const MEDIA_PATH = '/assets/lebbeyk/media/';
export function mediaPath(file: string): string { return MEDIA_PATH + file; }
export function alternatingTourCover(index: number): string {
  return mediaPath(index % 2 === 0 ? 'tour-makkah.webp' : 'tour-madinah.webp');
}

/** Uses the approved existing packaged brand artwork until the new WebP bundle
 * has been copied into public/assets/lebbeyk/media/. Never displays a broken image. */
export function SiteMedia({
  src, fallback = BRAND_ASSETS.makkahEditorialPhotoUrl ?? '/assets/lebbeyk/mekke.webp',
  alt, className = '', loading = 'lazy',
}: {
  src: string; fallback?: string; alt: string; className?: string; loading?: 'lazy'|'eager'
}) {
  const [current, setCurrent] = useState(src);
  const [failed, setFailed] = useState(false);
  if (current !== src && !failed) return <SiteMedia src={src} fallback={fallback} alt={alt} className={className} loading={loading} />;
  return (
    <img
      src={failed ? fallback : current}
      onError={() => { if (!failed) setFailed(true); }}
      alt={alt}
      className={className}
      loading={loading}
    />
  );
}