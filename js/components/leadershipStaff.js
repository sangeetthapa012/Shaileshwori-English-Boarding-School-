/**
 * LeadershipStaffSection: Desktop expanding horizontal accordion (matching Facilities)
 * + Tablet/Mobile HorizontalShowcase swipe carousel.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderEditorialImage } from './editorialImage.js';
import { renderHorizontalShowcase } from './horizontalShowcase.js';

const ROLE_ICON_MAP = {
  chairperson: 'shield-check',
  'vice-principal': 'award',
  coordinator: 'calculator',
  accountant: 'briefcase',
  'pre-primary-coordinator': 'book-open',
  'other-teachers': 'users',
};

export function renderLeadershipStaffSection({ data, ui, variant = 'home' }) {
  const showDirLink = variant === 'home';

  const mobileItems = data.leadershipStaff.map((member) => {
    const hasName = Boolean(member.name);
    const captionText = hasName
      ? member.secondaryDesignation
        ? `${member.designation} · ${member.secondaryDesignation}`
        : member.designation
      : member.secondaryDesignation;

    return {
      id: member.id,
      image: member.image,
      imageAlt: member.imageAlt,
      category: member.roleCategory,
      title: member.name || member.designation,
      caption: captionText,
      meta: data.schoolInfo.name,
      imageObjectPosition: member.id === 'other-teachers' ? 'object-center' : 'object-top',
    };
  });

  return `<section
    id="dedicated-educators-mentors"
    aria-labelledby="dedicated-educators-heading"
    class="bg-white py-16 sm:py-20 dark:bg-slate-950"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="hidden lg:block" data-flex-accordion="educators">
        <div data-reveal="fade">
          <div class="flex items-end justify-between gap-6 border-b border-slate-200 pb-8 dark:border-slate-800">
            <div class="max-w-2xl">
              <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                ${esc(ui.leadershipStaff.kicker)}
              </p>
              <h2 id="dedicated-educators-heading" class="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
                ${esc(ui.leadershipStaff.title)}
              </h2>
              <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                ${esc(ui.leadershipStaff.introPrefix)}${esc(data.schoolInfo.name)}${esc(ui.leadershipStaff.introSuffix)}
              </p>
            </div>
            ${
              showDirLink
                ? `<button type="button" data-nav="teachers" class="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline dark:text-amber-400">
                    <span>${esc(ui.leadershipStaff.browseDirectory)}</span>
                    ${icon('arrow-right', 'h-4 w-4')}
                  </button>`
                : ''
            }
          </div>
        </div>

        <div class="mt-9 flex h-[500px] gap-3">
          ${data.leadershipStaff
            .map((member, idx) => {
              const iconName = ROLE_ICON_MAP[member.id] || 'users';
              const isActive = idx === 0;
              const isLeadership =
                member.id === 'chairperson' || member.id === 'vice-principal';
              const isCoordinator = member.id === 'coordinator';
              const numLabel = String(idx + 1).padStart(2, '0');
              const objectPos = member.id === 'other-teachers' ? 'object-center' : 'object-top';
              const displayLabel = member.name || member.designation;

              return `<article
                data-accordion-panel="${idx}"
                class="accordion-flex-panel accordion-educator-panel group relative overflow-hidden rounded-xl border ${
                  isActive
                    ? `is-active bg-[#061326] shadow-lg ${
                        isLeadership
                          ? 'border-[#D97706]/55 dark:border-amber-400/55'
                          : 'border-[#0B1F3A]/25 dark:border-amber-400/40'
                      }`
                    : 'cursor-pointer border-slate-200 hover:border-[#1D4ED8]/40 dark:border-slate-800 dark:hover:border-amber-400/40'
                }"
              >
                <!-- Open Split Portrait + Navy Details Panel -->
                <div class="accordion-open-content relative z-10 flex h-full w-full bg-[#061326]">
                  <div class="relative h-full w-[52%] shrink-0 overflow-hidden bg-slate-900">
                    ${renderEditorialImage({
                      src: member.image,
                      alt: member.imageAlt,
                      loading: 'lazy',
                      containerClassName: 'h-full w-full',
                      className: `h-full w-full object-cover ${objectPos} scale-[1.02] transition-transform duration-700 ease-out`,
                      fallbackLabel: member.name
                        ? `${member.name} — ${member.designation}`
                        : member.designation,
                    })}
                    <div aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-r from-transparent to-[#061326]"></div>
                  </div>
                  <div class="flex flex-1 flex-col justify-between p-8 text-white">
                    <div class="flex items-center justify-between gap-3">
                      <div class="flex items-center gap-2.5">
                        <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          isCoordinator ? 'bg-[#1D4ED8] text-white' : 'bg-white/10 text-amber-300'
                        }">
                          ${icon(iconName, 'h-4.5 w-4.5')}
                        </span>
                        <span class="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                          ${esc(member.roleCategory)}
                        </span>
                      </div>
                      <span class="font-serif text-sm font-semibold tabular-nums text-white/65">${numLabel}</span>
                    </div>

                    <div class="my-auto py-4">
                      ${
                        member.name
                          ? `<h3 class="font-serif text-3xl font-bold tracking-tight text-white">${esc(member.name)}</h3>
                             <p class="mt-2 text-base font-semibold text-amber-300">${esc(member.designation)}</p>`
                          : `<h3 class="font-serif text-3xl font-bold tracking-tight text-white">${esc(member.designation)}</h3>`
                      }
                      ${
                        member.secondaryDesignation
                          ? `<div class="mt-3 flex items-start gap-2 text-sm font-medium text-slate-200">
                              ${icon('calculator', 'mt-0.5 h-4 w-4 shrink-0 text-amber-400')}
                              <span>${esc(member.secondaryDesignation)}</span>
                            </div>`
                          : ''
                      }
                    </div>

                    <div class="space-y-4 border-t border-white/15 pt-4">
                      <p class="text-xs font-medium text-slate-300">${esc(data.schoolInfo.name)}</p>
                      ${
                        showDirLink
                          ? `<button type="button" data-nav="teachers" class="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D97706] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#b45309]">
                              <span>${esc(ui.leadershipStaff.browseDirectory)}</span>
                              ${icon('arrow-right', 'h-4 w-4')}
                            </button>`
                          : ''
                      }
                    </div>
                  </div>
                </div>

                <!-- Collapsed Vertical Strip -->
                <div class="accordion-collapsed-content absolute inset-0 h-full w-full">
                  <div class="absolute inset-0">
                    ${renderEditorialImage({
                      src: member.image,
                      alt: member.imageAlt,
                      loading: 'lazy',
                      containerClassName: 'h-full w-full',
                      className: `accordion-bg-img h-full w-full object-cover ${objectPos}`,
                      fallbackLabel: displayLabel,
                    })}
                  </div>
                  <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[#061326]/65 transition-opacity duration-300 group-hover:bg-[#061326]/48"></div>
                  <button
                    type="button"
                    data-accordion-trigger="${idx}"
                    aria-label="${esc(displayLabel)} — ${esc(member.designation)}"
                    aria-expanded="${isActive}"
                    class="relative z-10 flex h-full w-full flex-col items-center justify-between py-6 text-white focus-visible:outline-none"
                  >
                    <span class="font-serif text-sm font-semibold tabular-nums text-amber-300">${numLabel}</span>
                    <span class="accordion-panel-vertical max-h-[320px] truncate font-serif text-base font-semibold tracking-wide text-white/95">${esc(displayLabel)}</span>
                    <span class="h-1.5 w-1.5 rounded-full bg-white/45" aria-hidden="true"></span>
                  </button>
                </div>
              </article>`;
            })
            .join('')}
        </div>
      </div>

      <div class="lg:hidden">
        ${renderHorizontalShowcase({
          instanceId: `educators-mobile-${variant}`,
          kicker: ui.leadershipStaff.kicker,
          title: ui.leadershipStaff.title,
          subtitle: `${ui.leadershipStaff.introPrefix}${data.schoolInfo.name}${ui.leadershipStaff.introSuffix}`,
          items: mobileItems,
          actionLabel: showDirLink ? ui.leadershipStaff.browseDirectory : '',
          actionNav: showDirLink ? 'teachers' : '',
          prevAriaLabel: ui.galleryPage.prevAria,
          nextAriaLabel: ui.galleryPage.nextAria,
          slideHintLabel: ui.testimonials.slideHint,
          aspectClass: 'aspect-[4/5]',
          cardWidthClass: 'w-[78%] sm:w-[50%]',
        })}
      </div>
    </div>
  </section>`;
}
