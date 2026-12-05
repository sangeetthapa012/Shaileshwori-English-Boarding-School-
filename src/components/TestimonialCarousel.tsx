import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const TestimonialCarousel: React.FC = () => {
  const { data, ui } = useLanguage();
  const testimonials = data.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    startIndex: number;
  }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    startIndex: 0,
  });

  const count = testimonials.length;

  const scrollToSlide = useCallback(
    (index: number, behavior: ScrollBehavior = 'smooth') => {
      const clamped = ((index % count) + count) % count;
      setActiveIndex(clamped);
      const track = trackRef.current;
      if (!track) return;
      const targetCard = track.children[clamped] as HTMLElement | undefined;
      if (!targetCard) return;

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft =
        clamped === count - 1 ? maxScroll : Math.min(targetCard.offsetLeft, maxScroll);

      track.scrollTo({
        left: targetLeft,
        behavior,
      });
    },
    [count]
  );

  useEffect(() => {
    if (isInteracting || isDragging) return;
    const timer = window.setInterval(() => {
      scrollToSlide((activeIndex + 1) % count);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activeIndex, count, isInteracting, isDragging, scrollToSlide]);

  useEffect(() => {
    const handleResize = () => {
      scrollToSlide(activeIndex, 'auto');
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeIndex, scrollToSlide]);

  const handleTrackScroll = () => {
    if (dragStateRef.current.active) return;
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (maxScroll > 0 && track.scrollLeft >= maxScroll - 8) {
      if (activeIndex !== count - 1) setActiveIndex(count - 1);
      return;
    }

    let closestIdx = 0;
    let minDist = Infinity;
    for (let i = 0; i < track.children.length; i++) {
      const child = track.children[i] as HTMLElement;
      const dist = Math.abs(child.offsetLeft - track.scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    }
    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  // Mouse drag support for laptop/desktop users (touch and trackpad use native smooth scroll-snap)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
      startIndex: activeIndex,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    const deltaX = e.clientX - dragStateRef.current.startX;
    track.scrollLeft = dragStateRef.current.startScrollLeft - deltaX;
  };

  const finishMouseDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const deltaX = e.clientX - dragStateRef.current.startX;
    const startIdx = dragStateRef.current.startIndex;
    dragStateRef.current.active = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (deltaX < -45) {
      scrollToSlide(startIdx + 1);
    } else if (deltaX > 45) {
      scrollToSlide(startIdx - 1);
    } else {
      scrollToSlide(startIdx);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    }
  };

  return (
    <div
      aria-roledescription="carousel"
      aria-label={ui.testimonials.carouselAria}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocus={() => setIsInteracting(true)}
      onBlur={() => setIsInteracting(false)}
      onTouchStart={() => setIsInteracting(true)}
      onTouchEnd={() => setIsInteracting(false)}
      className="focus-visible:outline-none"
    >
      {/* Horizontal Sliding Card Track */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishMouseDrag}
        onPointerCancel={finishMouseDrag}
        className={`no-scrollbar relative flex items-stretch gap-6 overflow-x-auto overscroll-x-contain pb-2 select-none ${
          isDragging ? 'cursor-grabbing snap-none' : 'cursor-grab snap-x snap-mandatory scroll-smooth'
        }`}
      >
        {testimonials.map((item) => {
          const isStudent = item.category === 'Student';
          const categoryLabel = isStudent
            ? ui.testimonials.studentLabel
            : ui.testimonials.parentLabel;

          return (
            <article
              key={item.id}
              className="flex w-[88%] shrink-0 snap-start flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 ease-out hover:border-[#1D4ED8]/35 hover:shadow-md sm:w-[70%] sm:p-7 md:w-[54%] lg:w-[48%] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40"
            >
              <div>
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                    isStudent
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-[#0B1F3A] text-amber-400 dark:bg-amber-500/15 dark:text-amber-400'
                  }`}
                >
                  <Quote className="h-5 w-5" aria-hidden="true" />
                </div>

                <blockquote className="mt-5 font-serif text-base leading-relaxed break-words text-slate-700 sm:text-[17px] dark:text-slate-200">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                <p className="font-serif text-lg font-bold text-[#0B1F3A] dark:text-white">
                  {item.name}
                </p>
                <p
                  className={`mt-0.5 text-xs font-semibold tracking-wider uppercase ${
                    isStudent
                      ? 'text-[#1D4ED8] dark:text-amber-300'
                      : 'text-[#D97706] dark:text-amber-400'
                  }`}
                >
                  {categoryLabel}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Indicator Tabs & Slide Hint */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
        <div className="flex items-center gap-2">
          {testimonials.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`${ui.testimonials.viewFromAriaPrefix} ${item.name}`}
              className={`h-2 rounded-full transition-all duration-200 ${
                idx === activeIndex
                  ? 'w-7 bg-[#0B1F3A] dark:bg-amber-400'
                  : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>{ui.testimonials.slideHint}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {activeIndex + 1} / {count}
          </span>
        </div>
      </div>
    </div>
  );
};
