import { useState } from 'react';
import { Car } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'eager',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-surface-container-high via-charcoal to-obsidian flex flex-col items-center justify-center gap-2 px-4 text-center"
      >
        <div className="w-11 h-11 rounded border border-outline-variant bg-surface-container flex items-center justify-center text-champagne-gold">
          <Car className="w-5 h-5" aria-hidden="true" />
        </div>
        {fallbackLabel ? (
          <span className="text-xs text-slate-muted font-medium">{fallbackLabel}</span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
