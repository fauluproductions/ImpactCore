import { useState } from 'react';
import { isSafeUrl } from '../lib/firebase';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackCategory?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackCategory,
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const validSrc = src && isSafeUrl(src) ? src : '';

  if (!validSrc || failed) {
    return (
      <div
        className={`flex flex-col justify-between p-6 text-white ${className}`}
        style={{
          background:
            'linear-gradient(135deg, var(--brand-primary) 0%, #17415c 62%, var(--brand-secondary) 100%)',
        }}
        role="img"
        aria-label={alt}
      >
        <span className="text-xs tracking-wide text-white/75">
          {fallbackCategory || 'ImpactCore Programme'}
        </span>
        <span className="font-display text-lg font-medium leading-snug text-white">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={validSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
