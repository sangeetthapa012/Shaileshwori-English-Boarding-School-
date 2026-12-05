import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Image as ImageIcon,
  Maximize2,
  Monitor,
  Presentation,
  X,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LearningFacilityItem } from '../data/schoolData';
import { EditorialImage } from './EditorialImage';

const FACILITY_ICONS: Record<
  LearningFacilityItem['id'],
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  'computer-lab': Monitor,
  'smart-classroom': Presentation,
  'science-lab': FlaskConical,
};

export const LearningFacilitiesSection: React.FC = () => {
  const { data, ui } = useLanguage();
  const facilities = data.learningFacilities;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxError, setLightboxError] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setLightboxError(false);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxError(false);
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + facilities.length) % facilities.length;
    });
  }, [facilities.length]);

  const showNext = useCallback(() => {
    setLightboxError(false);
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % facilities.length;
    });
  }, [facilities.length]);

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

  const activeFacility = lightboxIndex !== null ? facilities[lightboxIndex] : null;

  return (
    <section
      id="our-learning-facilities"
      aria-labelledby="our-learning-facilities-heading"
      className="bg-white py-16 sm:py-20 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading & Short Introduction */}
        <div className="max-w-3xl border-b border-slate-200 pb-8 dark:border-slate-800">
          <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
            {ui.learningFacilities.kicker}
          </p>
          <h2
            id="our-learning-facilities-heading"
            className="mt-2 font-serif text-3xl font-bold tracking-tight text-balance text-[#0B1F3A] sm:text-4xl dark:text-white"
          >
            {ui.learningFacilities.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {ui.learningFacilities.intro}
          </p>
        </div>

        {/* Responsive 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility, idx) => {
            const Icon = FACILITY_ICONS[facility.id];
            const isRoyalAccent = idx === 1;

            return (
              <article
                key={facility.id}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#1D4ED8]/35 hover:shadow-md active:translate-y-0 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40"
              >
                {/* Clickable High-Resolution Photograph */}
                <button
                  type="button"
                  onClick={() => {
                    setLightboxError(false);
                    setLightboxIndex(idx);
                  }}
                  aria-label={`${ui.learningFacilities.viewLargerAriaPrefix} ${facility.title}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-200 text-left focus-visible:outline-none dark:border-slate-800"
                >
                  <EditorialImage
                    src={facility.image}
                    alt={facility.imageAlt}
                    loading="lazy"
                    containerClassName="h-full w-full"
                    className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    fallbackLabel={facility.title}
                  />
                  <div className="absolute top-3 right-3 z-10 rounded-lg bg-black/55 p-2 text-white opacity-85 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                        isRoyalAccent
                          ? 'bg-[#1D4ED8] text-white group-hover:bg-[#0B1F3A] dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950'
                          : 'bg-[#0B1F3A] text-amber-400 group-hover:bg-[#1D4ED8] group-hover:text-white dark:bg-amber-500/15 dark:text-amber-400 dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden={true} />
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-[#D97706] uppercase dark:text-amber-400">
                      {facility.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                    {facility.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                    {facility.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Preview Lightbox */}
      {activeFacility && lightboxIndex !== null && (
        <div
          className="lightbox-reveal-enter fixed inset-0 z-50 flex flex-col justify-between overscroll-contain bg-slate-950/95 p-4 text-white sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeFacility.title}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-amber-400">{activeFacility.subtitle}</p>
              <p className="truncate font-serif text-lg font-semibold text-white">
                {activeFacility.title}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-xs tabular-nums text-slate-300">
                {lightboxIndex + 1} / {facilities.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={ui.learningFacilities.closePreviewAria}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label={ui.learningFacilities.prevPhotoAria}
              className="absolute left-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:bg-black/80 sm:left-3"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {lightboxError ? (
              <div className="flex max-w-md flex-col items-center justify-center gap-3 rounded-xl border border-white/15 bg-slate-900 p-10 text-center">
                <ImageIcon className="h-8 w-8 text-slate-400" aria-hidden="true" />
                <p className="text-sm font-medium text-slate-200">{activeFacility.title}</p>
                <p className="text-xs text-slate-400">{ui.learningFacilities.imageErrorText}</p>
              </div>
            ) : (
              <img
                key={activeFacility.id}
                src={activeFacility.image}
                alt={activeFacility.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setLightboxError(true)}
                className="max-h-[75vh] max-w-full rounded-lg object-contain shadow-2xl transition-opacity duration-200"
              />
            )}

            <button
              type="button"
              onClick={showNext}
              aria-label={ui.learningFacilities.nextPhotoAria}
              className="absolute right-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:bg-black/80 sm:right-3"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            className="mx-auto max-w-2xl text-center text-sm text-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            {activeFacility.description}
          </div>
        </div>
      )}
    </section>
  );
};
