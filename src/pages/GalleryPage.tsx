import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { GalleryCategory, PageId } from '../data/schoolData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

const GALLERY_CATEGORIES: GalleryCategory[] = ['All', 'School Building', 'School Moments'];

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const { data, ui } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxError, setLightboxError] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return data.galleryItems;
    return data.galleryItems.filter((item) => item.category === selectedCategory);
  }, [data.galleryItems, selectedCategory]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setLightboxError(false);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxError(false);
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxError(false);
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  // Prevent background scrolling while the lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) {
        showNext();
      } else {
        showPrev();
      }
    }
  };

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      <PageHeader
        kicker={ui.galleryPage.kicker}
        title={ui.galleryPage.title}
        subtitle={ui.galleryPage.subtitle}
        currentLabel={ui.galleryPage.currentLabel}
        onNavigate={onNavigate}
      />

      <section className="bg-white py-14 sm:py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              {GALLERY_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#0B1F3A] text-white dark:bg-amber-500 dark:text-slate-950'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {ui.galleryPage.filterLabels[category]}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {ui.galleryPage.showingPrefix}{' '}
              <strong className="tabular-nums">{filteredItems.length}</strong>{' '}
              {ui.galleryPage.showingSuffix}
            </p>
          </div>

          {/* Responsive Masonry Grid preserving original aspect ratios */}
          <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  onClick={() => {
                    setLightboxError(false);
                    setLightboxIndex(idx);
                  }}
                  className="group relative block w-full text-left focus-visible:outline-none"
                  aria-label={`${ui.galleryPage.openViewerAriaPrefix} ${item.title}`}
                >
                  <EditorialImage
                    src={item.image}
                    alt={item.title}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    fetchPriority={idx < 3 ? 'high' : 'auto'}
                    containerClassName="min-h-[200px] w-full"
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={item.title}
                  />
                  <div className="absolute top-3 right-3 z-10 rounded-lg bg-black/55 p-2 text-white opacity-85 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                </button>
                <figcaption className="p-4">
                  <p className="text-[11px] font-medium text-[#1D4ED8] dark:text-amber-400">
                    {ui.galleryPage.filterLabels[item.category]}
                  </p>
                  <p className="mt-0.5 font-serif text-base font-bold text-[#0B1F3A] dark:text-white">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox Viewer */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="lightbox-reveal-enter fixed inset-0 z-50 flex flex-col justify-between overscroll-contain bg-slate-950/95 p-4 text-white sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-amber-400">
                {ui.galleryPage.filterLabels[activePhoto.category]}
              </p>
              <p className="truncate font-serif text-lg font-semibold text-white">
                {activePhoto.title}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs tabular-nums text-slate-300">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={ui.galleryPage.closeViewerAria}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label={ui.galleryPage.prevAria}
              className="absolute left-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:bg-black/80 sm:left-3"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {lightboxError ? (
              <div className="flex max-w-md flex-col items-center justify-center gap-3 rounded-xl border border-white/15 bg-slate-900 p-10 text-center">
                <ImageIcon className="h-8 w-8 text-slate-400" aria-hidden="true" />
                <p className="text-sm font-medium text-slate-200">{activePhoto.title}</p>
                <p className="text-xs text-slate-400">{ui.galleryPage.loadError}</p>
              </div>
            ) : (
              <img
                key={activePhoto.id}
                src={activePhoto.image}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                onError={() => setLightboxError(true)}
                className="max-h-[75vh] max-w-full rounded-lg object-contain shadow-2xl transition-opacity duration-200"
              />
            )}

            <button
              type="button"
              onClick={showNext}
              aria-label={ui.galleryPage.nextAria}
              className="absolute right-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:bg-black/80 sm:right-3"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Caption */}
          <div
            className="mx-auto max-w-2xl text-center text-sm text-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            {activePhoto.caption}
          </div>
        </div>
      )}
    </div>
  );
};
