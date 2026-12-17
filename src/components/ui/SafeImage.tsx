import { useState } from 'react';
import type { DentalIconName } from '../../types';
import { cn } from '../../utils/cn';
import { DentalIcon } from './DentalIcon';

interface SafeImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  fallbackIcon?: DentalIconName;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  width,
  height,
  className,
  fallbackIcon = 'tooth',
  loading = 'lazy',
  fetchPriority,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center bg-teal-50 text-teal border border-teal/15',
          className
        )}
      >
        <DentalIcon name={fallbackIcon} size={36} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      {...(fetchPriority && fetchPriority !== 'auto' ? { fetchPriority } : {})}
      onError={() => setHasError(true)}
      className={cn('object-cover', className)}
    />
  );
}
