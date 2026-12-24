/**
 * Interactive TestimonialCarousel with auto-advance, mouse drag, touch snap,
 * keyboard arrows, indicator dots, and prev/next buttons.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';

export function renderTestimonialCarousel(data, ui) {
  const testimonials = data.testimonials;
  const count = testimonials.length;

  return `<div
    data-testimonial-carousel
    aria-roledescription="carousel"
    aria-label="${esc(ui.testimonials.carouselAria)}"
    tabindex="0"
    class="focus-visible:outline-none"
  >
    <div
      data-tc-track
      class="no-scrollbar relative flex items-stretch gap-6 overflow-x-auto overscroll-x-contain pb-2 select-none cursor-grab snap-x snap-mandatory scroll-smooth"
    >
      ${testimonials
        .map((item) => {
          const isStudent = item.category === 'Student';
          const categoryLabel = isStudent
            ? ui.testimonials.studentLabel
            : ui.testimonials.parentLabel;

          return `<article class="flex w-[88%] shrink-0 snap-start flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 ease-out hover:border-[#1D4ED8]/35 hover:shadow-md sm:w-[70%] sm:p-7 md:w-[54%] lg:w-[48%] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40">
            <div>
              <div class="inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                isStudent
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-[#0B1F3A] text-amber-400 dark:bg-amber-500/15 dark:text-amber-400'
              }">
                ${icon('quote', 'h-5 w-5')}
              </div>
              <blockquote class="mt-5 font-serif text-base leading-relaxed break-words text-slate-700 sm:text-[17px] dark:text-slate-200">
                “${esc(item.quote)}”
              </blockquote>
            </div>
            <div class="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
              <p class="font-serif text-lg font-bold text-[#0B1F3A] dark:text-white">${esc(item.name)}</p>
              <p class="mt-0.5 text-xs font-semibold tracking-wider uppercase ${
                isStudent ? 'text-[#1D4ED8] dark:text-amber-300' : 'text-[#D97706] dark:text-amber-400'
              }">${esc(categoryLabel)}</p>
            </div>
          </article>`;
        })
        .join('')}
    </div>

    <div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
      <div class="flex items-center gap-2">
        ${testimonials
          .map(
            (item, idx) => `<button
              type="button"
              data-tc-dot="${idx}"
              aria-label="${esc(ui.testimonials.viewFromAriaPrefix)} ${esc(item.name)}"
              class="h-2 rounded-full transition-all duration-300 ${
                idx === 0 ? 'w-7 bg-[#0B1F3A] dark:bg-amber-400' : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700'
              }"
            ></button>`
          )
          .join('')}
      </div>
      <div class="flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
        <span class="hidden sm:inline">${esc(ui.testimonials.slideHint)}</span>
        <span data-tc-counter class="tabular-nums">1 / ${count}</span>
        <div class="ml-1 flex items-center gap-1.5">
          <button
            type="button"
            data-tc-prev
            aria-label="${esc(ui.eventsPage.prevAria)}"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-amber-400 dark:hover:text-slate-950"
          >
            ${icon('chevron-left', 'h-4 w-4')}
          </button>
          <button
            type="button"
            data-tc-next
            aria-label="${esc(ui.eventsPage.nextAria)}"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0B1F3A] bg-[#0B1F3A] text-white transition-colors hover:bg-[#1D4ED8] dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
          >
            ${icon('chevron-right', 'h-4 w-4')}
          </button>
        </div>
      </div>
    </div>
  </div>`;
}

export function bindTestimonialCarousels(root = document) {
  const cleanups = [];

  root.querySelectorAll('[data-testimonial-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('[data-tc-track]');
    const dots = Array.from(carousel.querySelectorAll('[data-tc-dot]'));
    const counter = carousel.querySelector('[data-tc-counter]');
    const count = track?.children.length || 0;
    if (!track || count === 0) return;

    let activeIndex = 0;
    let isInteracting = false;
    let dragActive = false;
    let startX = 0;
    let startScrollLeft = 0;
    let startIndex = 0;

    const syncUI = () => {
      dots.forEach((dot, idx) => {
        const active = idx === activeIndex;
        dot.classList.toggle('w-7', active);
        dot.classList.toggle('bg-[#0B1F3A]', active);
        dot.classList.toggle('dark:bg-amber-400', active);
        dot.classList.toggle('w-2', !active);
        dot.classList.toggle('bg-slate-300', !active);
        dot.classList.toggle('hover:bg-slate-400', !active);
        dot.classList.toggle('dark:bg-slate-700', !active);
      });
      if (counter) counter.textContent = `${activeIndex + 1} / ${count}`;
    };

    const scrollToSlide = (index, behavior = 'smooth') => {
      const clamped = ((index % count) + count) % count;
      activeIndex = clamped;
      syncUI();
      const targetCard = track.children[clamped];
      if (!targetCard) return;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft =
        clamped === count - 1 ? maxScroll : Math.min(targetCard.offsetLeft, maxScroll);
      track.scrollTo({ left: targetLeft, behavior });
    };

    const timer = window.setInterval(() => {
      if (!isInteracting && !dragActive) {
        scrollToSlide((activeIndex + 1) % count);
      }
    }, 6500);

    const onResize = () => scrollToSlide(activeIndex, 'auto');
    window.addEventListener('resize', onResize);

    carousel.addEventListener('mouseenter', () => { isInteracting = true; });
    carousel.addEventListener('mouseleave', () => { isInteracting = false; });
    carousel.addEventListener('focusin', () => { isInteracting = true; });
    carousel.addEventListener('focusout', () => { isInteracting = false; });
    carousel.addEventListener('touchstart', () => { isInteracting = true; }, { passive: true });
    carousel.addEventListener('touchend', () => { isInteracting = false; }, { passive: true });

    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToSlide(activeIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToSlide(activeIndex + 1);
      }
    });

    track.addEventListener('scroll', () => {
      if (dragActive) return;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll > 0 && track.scrollLeft >= maxScroll - 8) {
        if (activeIndex !== count - 1) {
          activeIndex = count - 1;
          syncUI();
        }
        return;
      }
      let closest = 0;
      let minDist = Infinity;
      for (let i = 0; i < track.children.length; i++) {
        const dist = Math.abs(track.children[i].offsetLeft - track.scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      }
      if (closest !== activeIndex) {
        activeIndex = closest;
        syncUI();
      }
    });

    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      dragActive = true;
      startX = e.clientX;
      startScrollLeft = track.scrollLeft;
      startIndex = activeIndex;
      track.classList.add('cursor-grabbing', 'snap-none');
      track.classList.remove('cursor-grab', 'snap-x', 'snap-mandatory', 'scroll-smooth');
      track.setPointerCapture(e.pointerId);
    });

    track.addEventListener('pointermove', (e) => {
      if (!dragActive) return;
      track.scrollLeft = startScrollLeft - (e.clientX - startX);
    });

    const endDrag = (e) => {
      if (!dragActive) return;
      const deltaX = e.clientX - startX;
      dragActive = false;
      track.classList.remove('cursor-grabbing', 'snap-none');
      track.classList.add('cursor-grab', 'snap-x', 'snap-mandatory', 'scroll-smooth');
      if (track.hasPointerCapture(e.pointerId)) {
        track.releasePointerCapture(e.pointerId);
      }
      if (deltaX < -45) scrollToSlide(startIndex + 1);
      else if (deltaX > 45) scrollToSlide(startIndex - 1);
      else scrollToSlide(startIndex);
    };

    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => scrollToSlide(idx));
    });
    carousel.querySelector('[data-tc-prev]')?.addEventListener('click', () => scrollToSlide(activeIndex - 1));
    carousel.querySelector('[data-tc-next]')?.addEventListener('click', () => scrollToSlide(activeIndex + 1));

    cleanups.push(() => {
      window.clearInterval(timer);
      window.removeEventListener('resize', onResize);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
