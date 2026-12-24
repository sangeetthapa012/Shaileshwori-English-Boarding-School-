/**
 * LayeredLearningDeck: Deep-navy interactive 3-layer overlapping photo stack
 * with tab controls, touch swipe, progress rail, and prev/next buttons.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderEditorialImage } from './editorialImage.js';

export function renderLayeredLearningDeck(stages, ui, showFullLink = true) {
  if (!stages || !stages.length) return '';
  const activeStage = stages[0];
  const nextStage = stages[1 % stages.length];
  const prevStage = stages[2 % stages.length];
  const count = stages.length;

  const getSubjects = (stage) =>
    stage.subjects
      ? stage.subjects
      : [...(stage.compulsorySubjects ?? []), ...(stage.optionalSubjects ?? [])];

  return `<section
    id="structure-and-stages"
    aria-labelledby="structure-stages-heading"
    data-learning-deck
    class="relative overflow-hidden bg-[#0B1F3A] py-16 text-white sm:py-22 dark:bg-slate-900"
  >
    <div aria-hidden="true" class="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[#1D4ED8]/20 blur-3xl"></div>
    <div aria-hidden="true" class="pointer-events-none absolute -bottom-28 -left-24 h-[360px] w-[360px] rounded-full bg-[#D97706]/12 blur-3xl"></div>

    <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div data-reveal="fade">
        <div class="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold tracking-wider text-amber-400 uppercase">
              ${esc(ui.learningStages.kicker)}
            </p>
            <h2 id="structure-stages-heading" class="mt-2 font-serif text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
              ${esc(ui.learningStages.title)}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              ${esc(ui.learningStages.intro)}
            </p>
          </div>
          ${
            showFullLink
              ? `<button type="button" data-nav="academics" class="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-amber-300 hover:text-amber-200 hover:underline lg:self-end">
                  <span>${esc(ui.learningStages.viewFullAcademics)}</span>
                  ${icon('arrow-right', 'h-4 w-4')}
                </button>`
              : ''
          }
        </div>
      </div>

      <div data-deck-swipe class="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div class="relative mx-auto w-full max-w-xl pb-8 lg:col-span-6 lg:max-w-none lg:pb-0">
          <div class="relative aspect-[4/3] w-full">
            <div data-deck-back aria-hidden="true" class="deck-layer-back pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-lg">
              ${renderEditorialImage({
                src: prevStage.image ?? '',
                alt: '',
                loading: 'lazy',
                containerClassName: 'h-full w-full',
                className: 'h-full w-full object-cover opacity-70',
              })}
            </div>
            <div data-deck-mid aria-hidden="true" class="deck-layer-mid pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border border-white/20 bg-slate-900 shadow-xl">
              ${renderEditorialImage({
                src: nextStage.image ?? '',
                alt: '',
                loading: 'lazy',
                containerClassName: 'h-full w-full',
                className: 'h-full w-full object-cover opacity-85',
              })}
            </div>
            <div data-deck-active class="deck-layer-front relative z-10 h-full w-full overflow-hidden rounded-2xl border-2 border-white/85 bg-slate-900 shadow-2xl">
              ${renderEditorialImage({
                src: activeStage.image ?? '',
                alt: activeStage.imageAlt,
                loading: 'lazy',
                containerClassName: 'h-full w-full',
                className: 'h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]',
                fallbackLabel: activeStage.level,
              })}
              <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 to-transparent"></div>
              <span data-deck-active-code class="pointer-events-none absolute bottom-4 left-4 text-xs font-semibold tracking-wider text-amber-300 uppercase">
                ${esc(activeStage.stageCode)}
              </span>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div role="tablist" aria-label="${esc(ui.learningStages.title)}" class="flex flex-wrap items-center gap-2">
            ${stages
              .map((stage, idx) => {
                const selected = idx === 0;
                return `<button
                  type="button"
                  role="tab"
                  data-deck-tab="${idx}"
                  aria-selected="${selected}"
                  class="relative min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                    selected
                      ? 'bg-amber-400 text-[#0B1F3A]'
                      : 'border border-white/20 text-slate-200 hover:border-amber-400/50 hover:text-white'
                  }"
                >
                  <span>${esc(stage.stageCode)}</span>
                </button>`;
              })
              .join('')}
          </div>

          <div class="mt-7 min-h-[250px]" data-deck-narrative>
            <div class="deck-text-inner">
              <h3 data-deck-level class="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
                ${esc(activeStage.level)}
              </h3>
              <p data-deck-focus class="mt-4 text-base leading-relaxed text-slate-200">
                ${esc(activeStage.educationalFocus)}
              </p>
              <div class="mt-6 border-t border-white/15 pt-5">
                <p data-deck-sub-label class="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                  ${esc(activeStage.subjectsLabel)}
                </p>
                <ul data-deck-sub-list class="mt-3 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                  ${getSubjects(activeStage)
                    .slice(0, 6)
                    .map(
                      (s) => `<li class="flex items-start gap-2 text-sm text-slate-200">
                        ${icon('check-circle-2', 'mt-0.5 h-4 w-4 shrink-0 text-amber-400')}
                        <span class="min-w-0 break-words">${esc(s.name)}</span>
                      </li>`
                    )
                    .join('')}
                </ul>
              </div>
            </div>
          </div>

          <div class="mt-8 flex items-center justify-between gap-5 border-t border-white/15 pt-6">
            <div class="flex flex-1 items-center gap-4">
              <span data-deck-counter class="text-xs font-semibold tabular-nums text-amber-300">
                01 / ${String(count).padStart(2, '0')}
              </span>
              <div class="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                <div data-deck-progress class="h-full rounded-full bg-amber-400 transition-all duration-400 ease-out" style="width:${(1 / count) * 100}%"></div>
              </div>
            </div>
            <div class="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                data-deck-prev
                aria-label="${esc(ui.eventsPage.prevAria)}"
                class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-all hover:border-amber-400 hover:bg-amber-400 hover:text-[#0B1F3A] active:scale-90"
              >
                ${icon('chevron-left', 'h-4 w-4')}
              </button>
              <button
                type="button"
                data-deck-next
                aria-label="${esc(ui.eventsPage.nextAria)}"
                class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-amber-400 bg-amber-400 text-[#0B1F3A] transition-all hover:bg-amber-300 active:scale-90"
              >
                ${icon('chevron-right', 'h-4 w-4')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function bindLayeredLearningDecks(root, stages) {
  if (!stages || !stages.length) return;
  const count = stages.length;

  root.querySelectorAll('[data-learning-deck]').forEach((deck) => {
    let activeIndex = 0;
    let touchStartX = null;

    const backImg = deck.querySelector('[data-deck-back] img');
    const midImg = deck.querySelector('[data-deck-mid] img');
    const frontCard = deck.querySelector('[data-deck-active]');
    const frontImg = frontCard?.querySelector('img');
    const activeCode = deck.querySelector('[data-deck-active-code]');
    const tabs = Array.from(deck.querySelectorAll('[data-deck-tab]'));
    const textInner = deck.querySelector('.deck-text-inner');
    const levelEl = deck.querySelector('[data-deck-level]');
    const focusEl = deck.querySelector('[data-deck-focus]');
    const subLabel = deck.querySelector('[data-deck-sub-label]');
    const subList = deck.querySelector('[data-deck-sub-list]');
    const counter = deck.querySelector('[data-deck-counter]');
    const progress = deck.querySelector('[data-deck-progress]');
    const swipeZone = deck.querySelector('[data-deck-swipe]');

    const getSubjects = (stage) =>
      stage.subjects
        ? stage.subjects
        : [...(stage.compulsorySubjects ?? []), ...(stage.optionalSubjects ?? [])];

    const renderStage = (nextIdx) => {
      activeIndex = ((nextIdx % count) + count) % count;
      const active = stages[activeIndex];
      const next = stages[(activeIndex + 1) % count];
      const prev = stages[(activeIndex + 2) % count];

      if (frontCard) {
        frontCard.classList.remove('deck-front-swap');
        void frontCard.offsetWidth;
        frontCard.classList.add('deck-front-swap');
      }
      if (textInner) {
        textInner.classList.remove('deck-text-swap');
        void textInner.offsetWidth;
        textInner.classList.add('deck-text-swap');
      }

      if (frontImg && active.image) {
        frontImg.src = active.image;
        frontImg.alt = active.imageAlt || active.level;
        frontImg.classList.remove('opacity-0');
        frontImg.classList.add('opacity-100');
      }
      if (midImg && next.image) {
        midImg.src = next.image;
        midImg.classList.remove('opacity-0');
        midImg.classList.add('opacity-100');
      }
      if (backImg && prev.image) {
        backImg.src = prev.image;
        backImg.classList.remove('opacity-0');
        backImg.classList.add('opacity-100');
      }
      if (activeCode) activeCode.textContent = active.stageCode;
      if (levelEl) levelEl.textContent = active.level;
      if (focusEl) focusEl.textContent = active.educationalFocus;
      if (subLabel) subLabel.textContent = active.subjectsLabel;
      if (subList) {
        subList.innerHTML = getSubjects(active)
          .slice(0, 6)
          .map(
            (s) => `<li class="flex items-start gap-2 text-sm text-slate-200">
              ${icon('check-circle-2', 'mt-0.5 h-4 w-4 shrink-0 text-amber-400')}
              <span class="min-w-0 break-words">${esc(s.name)}</span>
            </li>`
          )
          .join('');
      }

      tabs.forEach((tab, idx) => {
        const sel = idx === activeIndex;
        tab.setAttribute('aria-selected', String(sel));
        tab.classList.toggle('bg-amber-400', sel);
        tab.classList.toggle('text-[#0B1F3A]', sel);
        tab.classList.toggle('border', !sel);
        tab.classList.toggle('border-white/20', !sel);
        tab.classList.toggle('text-slate-200', !sel);
      });

      if (counter) {
        counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
      }
      if (progress) {
        progress.style.width = `${((activeIndex + 1) / count) * 100}%`;
      }
    };

    tabs.forEach((tab, idx) => tab.addEventListener('click', () => renderStage(idx)));
    deck.querySelector('[data-deck-prev]')?.addEventListener('click', () => renderStage(activeIndex - 1));
    deck.querySelector('[data-deck-next]')?.addEventListener('click', () => renderStage(activeIndex + 1));

    if (swipeZone) {
      swipeZone.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.touches[0]?.clientX ?? null;
        },
        { passive: true }
      );
      swipeZone.addEventListener(
        'touchend',
        (e) => {
          if (touchStartX === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX;
          const delta = touchStartX - endX;
          touchStartX = null;
          if (Math.abs(delta) > 45) {
            renderStage(delta > 0 ? activeIndex + 1 : activeIndex - 1);
          }
        },
        { passive: true }
      );
    }
  });
}
