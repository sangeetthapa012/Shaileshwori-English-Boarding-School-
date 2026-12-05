import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { EventCategoryFilter, PageId } from '../data/schoolData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';

interface EventsPageProps {
  onNavigate: (page: PageId) => void;
}

const FILTER_OPTIONS: EventCategoryFilter[] = [
  'All Activities',
  'Annual Sports',
  'Cultural Heritage & National Days',
  'Field Visits',
  'Reading Week & Classroom Learning',
];

export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  const { data, ui } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState<EventCategoryFilter>('All Activities');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxError, setLightboxError] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const visibleGroups = useMemo(() => {
    if (selectedFilter === 'All Activities') return data.activityCategories;
    return data.activityCategories.filter((group) => group.filterKey === selectedFilter);
  }, [data.activityCategories, selectedFilter]);

  const visiblePhotos = useMemo(() => {
    if (selectedFilter === 'All Activities') return data.allActivityPhotos;
    return data.allActivityPhotos.filter((photo) => photo.categoryFilter === selectedFilter);
  }, [data.allActivityPhotos, selectedFilter]);

  const photoIndexById = useMemo(() => {
    const map = new Map<string, number>();
    visiblePhotos.forEach((photo, index) => {
      map.set(photo.id, index);
    });
    return map;
  }, [visiblePhotos]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setLightboxError(false);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxError(false);
    setLightboxIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return null;
      return (prev - 1 + visiblePhotos.length) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setLightboxError(false);
    setLightboxIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return null;
      return (prev + 1) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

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

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <div>
      <PageHeader
        kicker={ui.eventsPage.kicker}
        title={ui.eventsPage.title}
        subtitle={ui.eventsPage.subtitle}
        currentLabel={ui.eventsPage.currentLabel}
        onNavigate={onNavigate}
      />

      {/* Introductory Showcase & Category Filter Navigation */}
      <section className="bg-white py-12 sm:py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">
              {ui.eventsPage.introTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {ui.eventsPage.introBody}
            </p>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="mt-8 flex flex-col gap-4 border-y border-slate-200 py-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div
              role="tablist"
              aria-label={ui.eventsPage.filterAria}
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((filter) => {
                const active = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedFilter(filter);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#0B1F3A] text-white dark:bg-amber-500 dark:text-slate-950'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {ui.eventsPage.filterLabels[filter]}
                  </button>
                );
              })}
            </div>

            <p className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
              {ui.eventsPage.showingPrefix}{' '}
              <strong className="tabular-nums">{visiblePhotos.length}</strong>{' '}
              {visiblePhotos.length === 1
                ? ui.eventsPage.photoSingular
                : ui.eventsPage.photoPlural}
            </p>
          </div>

          {/* Categorized Activity Galleries */}
          <div className="mt-12 space-y-14">
            {visibleGroups.map((group, groupIndex) => (
              <div key={group.id} className="space-y-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                    {ui.eventsPage.categoryPrefix} · 0{groupIndex + 1}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {group.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {group.photos.map((photo) => {
                    const globalIdx = photoIndexById.get(photo.id) ?? 0;
                    const isAboveFold = globalIdx < 3;

                    return (
                      <article
                        key={photo.id}
                        className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setLightboxError(false);
                            setLightboxIndex(globalIdx);
                          }}
                          aria-label={`${ui.eventsPage.openViewerAriaPrefix} ${photo.title}`}
                          className="relative block w-full overflow-hidden text-left focus-visible:outline-none"
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden">
                            <EditorialImage
                              src={photo.image}
                              alt={photo.title}
                              loading={isAboveFold ? 'eager' : 'lazy'}
                              fetchPriority={isAboveFold ? 'high' : 'auto'}
                              containerClassName="h-full w-full"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                              fallbackLabel={photo.title}
                            />
                          </div>
                          <div className="absolute top-3 right-3 z-10 rounded-lg bg-black/55 p-2 text-white opacity-85 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100">
                            <Maximize2 className="h-4 w-4" aria-hidden="true" />
                          </div>
                        </button>

                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-amber-400">
                              {photo.categoryLabel}
                            </p>
                            <h4 className="mt-1 font-serif text-lg font-bold text-[#0B1F3A] dark:text-white">
                              {photo.title}
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {photo.caption}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Lightbox Viewer */}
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
              <p className="text-xs font-medium text-amber-400">{activePhoto.categoryLabel}</p>
              <p className="truncate font-serif text-lg font-semibold text-white">
                {activePhoto.title}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs tabular-nums text-slate-300">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={ui.eventsPage.closeViewerAria}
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
              aria-label={ui.eventsPage.prevAria}
              className="absolute left-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:bg-black/80 sm:left-3"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {lightboxError ? (
              <div className="flex max-w-md flex-col items-center justify-center gap-3 rounded-xl border border-white/15 bg-slate-900 p-10 text-center">
                <ImageIcon className="h-8 w-8 text-slate-400" aria-hidden="true" />
                <p className="text-sm font-medium text-slate-200">{activePhoto.title}</p>
                <p className="text-xs text-slate-400">{ui.eventsPage.loadError}</p>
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
              aria-label={ui.eventsPage.nextAria}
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
