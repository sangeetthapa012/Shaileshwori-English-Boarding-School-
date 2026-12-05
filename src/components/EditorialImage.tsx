import React, { useLayoutEffect, useRef, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { isImageCached, markImageLoaded } from '../utils/imagePreloader';

interface EditorialImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  fallbackSrc,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority = 'auto',
}) => {
  const [activeSrc, setActiveSrc] = useState(src);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(() =>
    isImageCached(src) ? 'loaded' : 'loading'
  );
  const [instantReveal, setInstantReveal] = useState<boolean>(() => isImageCached(src));
  const imgRef = useRef<HTMLImageElement | null>(null);

  useLayoutEffect(() => {
    setActiveSrc(src);
    if (isImageCached(src)) {
      setStatus('loaded');
      setInstantReveal(true);
    } else {
      setStatus('loading');
      setInstantReveal(false);
    }
  }, [src]);

  useLayoutEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      markImageLoaded(activeSrc);
      setStatus('loaded');
      setInstantReveal(true);
    }
  }, [activeSrc]);

  const handleLoad = () => {
    markImageLoaded(activeSrc);
    setStatus('loaded');
  };

  const handleError = () => {
    if (fallbackSrc && activeSrc !== fallbackSrc) {
      setActiveSrc(fallbackSrc);
      setStatus(isImageCached(fallbackSrc) ? 'loaded' : 'loading');
      setInstantReveal(isImageCached(fallbackSrc));
      return;
    }
    setStatus('error');
  };

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${containerClassName}`}
    >
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800"
        />
      )}

      {status === 'error' ? (
        <div className="flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 px-6 text-center dark:from-slate-800 dark:to-slate-900">
          <ImageIcon className="h-7 w-7 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {fallbackLabel || alt}
          </p>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={activeSrc}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={handleLoad}
          onError={handleError}
          className={`relative z-0 ${className} ${
            instantReveal ? 'transition-none' : 'transition-opacity duration-150 ease-out'
          } ${status === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
};
