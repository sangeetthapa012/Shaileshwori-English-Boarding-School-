/**
 * Home Page (mirrors src/pages/HomePage.tsx faithfully)
 */
import { CAMPUS_IMAGES } from '../../data/schoolData.js';
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderAnimatedCounter, renderWordReveal } from '../motion.js';
import { renderEditorialImage } from '../components/editorialImage.js';
import { bindFlexAccordions, renderFacilitiesAccordion } from '../components/facilitiesAccordion.js';
import { bindFaqAccordions, renderFaqAccordion } from '../components/faqAccordion.js';
import { bindHorizontalShowcases, renderHorizontalShowcase } from '../components/horizontalShowcase.js';
import { bindLayeredLearningDecks } from '../components/layeredLearningDeck.js';
import { renderLeadershipStaffSection } from '../components/leadershipStaff.js';
import { renderLearningStagesSection } from '../components/learningStages.js';
import { renderSeeAchievementsSection } from '../components/seeAchievements.js';
import { bindTestimonialCarousels, renderTestimonialCarousel } from '../components/testimonialCarousel.js';
import { renderPrincipalPortrait } from '../components/visualPlaceholders.js';
import { navigate } from '../state.js';

export function renderFramedCampusPhoto(primaryImage, primaryAlt) {
  return `<div class="relative mx-auto w-full">
    <div aria-hidden="true" class="pointer-events-none absolute -top-3 right-2 h-2/3 w-2/3 rounded-2xl border border-[#D97706]/30 bg-[#0B1F3A]/[0.03] dark:border-amber-400/25 dark:bg-amber-400/[0.04]"></div>
    <div data-photo-parallax data-reveal="fade" class="relative z-10 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <div class="aspect-[4/3] w-full overflow-hidden">
        ${renderEditorialImage({
          src: primaryImage,
          alt: primaryAlt,
          loading: 'eager',
          fetchPriority: 'high',
          containerClassName: 'h-full w-full',
          className: 'h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]',
        })}
      </div>
    </div>
  </div>`;
}

export function render(state) {
  const { data, ui, language } = state;
  const previewFacilities = data.facilities.slice(0, 6);

  const eventShowcaseItems = data.activityCategories.map((cat) => ({
    id: cat.id,
    image: cat.photos[0]?.image || '',
    imageAlt: cat.title,
    category: ui.home.eventsKicker,
    title: cat.title,
    caption: cat.description,
    meta: `${cat.photos.length} ${ui.home.photographsCountLabel}`,
  }));

  const galleryShowcaseItems = data.galleryItems.map((item) => ({
    id: item.id,
    image: item.image,
    imageAlt: item.title,
    category: ui.galleryPage.filterLabels[item.category],
    title: item.title,
    caption: item.caption,
  }));

  const manifestoText = `${ui.home.welcomeParagraph1Prefix}${data.schoolInfo.locationFull}${ui.home.welcomeParagraph1Middle}${data.schoolInfo.name}${ui.home.welcomeParagraph1Suffix}`;

  return `<div>
    <!-- A. Hero Section — Official School Building with Ken Burns Drift & Scroll Parallax -->
    <section data-hero-section class="relative overflow-hidden bg-[#061326] text-white">
      <div data-hero-parallax-bg class="absolute inset-0 will-change-transform">
        <div class="animate-hero-kenburns h-full w-full">
          ${renderEditorialImage({
            src: CAMPUS_IMAGES.heroBackground,
            alt: ui.home.heroImageAlt,
            loading: 'eager',
            fetchPriority: 'high',
            containerClassName: 'h-full w-full bg-[#061326] dark:bg-[#061326]',
            className: 'h-full w-full object-cover object-center',
            fallbackLabel: ui.home.heroFallback,
          })}
        </div>
        <div class="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#061326]/90 via-[#0B1F3A]/68 to-[#0B1F3A]/30" aria-hidden="true"></div>
      </div>

      <div data-hero-parallax-content class="relative z-20 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div class="max-w-2xl">
          <h1 class="hero-stagger-1 font-serif text-3xl leading-[1.18] font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
            ${esc(data.schoolInfo.motto)}
          </h1>

          <div class="hero-stagger-2 mt-4 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider text-amber-300 uppercase">
            <span class="text-base font-semibold tracking-wide sm:text-lg lg:text-xl">${esc(data.schoolInfo.name)}</span>
            <span aria-hidden="true">·</span>
            <span class="text-base font-semibold tracking-wide sm:text-lg lg:text-xl">${esc(data.schoolInfo.locationShort)}</span>
          </div>

          <p class="hero-stagger-3 mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            ${esc(data.schoolInfo.heroDescription)}
          </p>

          <div class="hero-stagger-4 mt-8 flex flex-wrap items-center gap-3.5">
            <button type="button" data-nav="about" class="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D97706] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#b45309] active:scale-[0.97]">
              <span>${esc(ui.home.exploreSchool)}</span>
              ${icon('arrow-right', 'h-4 w-4')}
            </button>
            <button type="button" data-nav="contact" class="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:bg-white/20 active:scale-[0.97]">
              <span>${esc(ui.home.contactUs)}</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- B. Welcome Section -->
    <section class="overflow-x-clip bg-white py-16 sm:py-22 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="flex flex-col justify-center lg:col-span-6">
            <div data-reveal="fade">
              <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.home.welcomeKicker)}</p>
              <h2 class="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">${esc(ui.home.welcomeTitle)}</h2>
            </div>

            ${renderWordReveal(manifestoText, 'mt-6 font-serif text-xl leading-relaxed font-medium text-[#0B1F3A] sm:text-[1.42rem] dark:text-slate-100')}

            <div data-reveal="fade" data-reveal-delay="120">
              <p class="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">${esc(ui.home.welcomeParagraph2)}</p>
              <div class="mt-7">
                <button type="button" data-nav="about" class="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-all hover:translate-x-0.5 hover:border-[#0B1F3A] hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-900">
                  <span>${esc(ui.home.readMoreAbout)}</span>
                  ${icon('arrow-right', 'h-4 w-4')}
                </button>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6">
            ${renderFramedCampusPhoto('./assets/aistudio/FB_IMG_1796411215699_676f8626.jpg', ui.home.welcomeClassroomAlt)}
          </div>
        </div>
      </div>
    </section>

    <!-- C. School at a Glance -->
    <section class="border-y border-slate-200 bg-slate-50 py-14 sm:py-16 dark:border-slate-800 dark:bg-slate-900/60">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal="fade">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.home.glanceKicker)}</p>
            <h2 class="mt-2 font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">${esc(ui.home.glanceTitle)}</h2>
          </div>
        </div>

        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          ${data.glanceHighlights
            .map(
              (item, index) => `<div data-reveal="fade" data-reveal-delay="${index * 80}" class="h-full">
                <div class="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#1D4ED8]/35 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40">
                  <div>
                    <div class="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span>${esc(item.label)}</span>
                      <span class="font-semibold text-[#D97706] dark:text-amber-400">
                        ${renderAnimatedCounter({
                          value: index + 1,
                          decimals: 0,
                          prefix: language === 'ne' ? '०' : '0',
                          nepaliDigits: language === 'ne',
                          durationMs: 700,
                        })}
                      </span>
                    </div>
                    <h3 class="mt-3 font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">${esc(item.headline)}</h3>
                    <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${esc(item.detail)}</p>
                  </div>
                </div>
              </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- D. Principal's Message -->
    <section class="bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal="fade">
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-10 lg:p-12 dark:border-slate-800 dark:bg-slate-900">
            <div class="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div class="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
                ${renderPrincipalPortrait(data, ui)}
              </div>
              <div class="lg:col-span-8">
                <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.home.principalKicker)}</p>
                <h2 class="mt-2 font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">${esc(data.principalMessage.namePlaceholder)}</h2>
                <p class="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">${esc(data.schoolInfo.name)}</p>
                <div class="mt-6 space-y-4 border-t border-slate-200 pt-6 text-base leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  <p class="font-medium text-[#0B1F3A] dark:text-white">${esc(data.principalMessage.greeting)}</p>
                  ${data.principalMessage.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
                </div>
                <div class="mt-8 flex flex-col items-start gap-2 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <div class="overflow-hidden rounded-md border border-slate-200 bg-white px-2.5 py-1.5 dark:border-slate-700">
                    <img
                      src="https://i.ibb.co/yc8yTpcG/Cam-Scanner-08-12-2026-07-18.jpg"
                      alt="${esc(data.principalMessage.signatureLabel)}"
                      width="639"
                      height="210"
                      loading="lazy"
                      decoding="async"
                      referrerpolicy="no-referrer"
                      class="h-12 w-auto max-w-[190px] object-contain sm:h-14"
                    />
                  </div>
                  <div class="space-y-0.5">
                    <p class="text-xs font-semibold text-[#0B1F3A] dark:text-white">${esc(data.principalMessage.namePlaceholder)}</p>
                    <p class="text-xs font-medium text-slate-500 dark:text-slate-400">${esc(data.schoolInfo.name)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- E. Structure & Stages of Learning -->
    ${renderLearningStagesSection({ data, ui, variant: 'home' })}

    <!-- SEE Achievements -->
    ${renderSeeAchievementsSection({ data, ui, variant: 'home' })}

    <!-- F. Dedicated Educators & Mentors -->
    ${renderLeadershipStaffSection({ data, ui, variant: 'home' })}

    <!-- G. School Facilities Expanding Accordion -->
    <section class="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        ${renderFacilitiesAccordion(previewFacilities, ui)}
      </div>
    </section>

    <!-- H. Events Horizontal Showcase -->
    <section class="bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        ${renderHorizontalShowcase({
          instanceId: 'home-events',
          kicker: ui.home.eventsKicker,
          title: ui.home.eventsTitle,
          subtitle: ui.home.eventsSubtitle,
          items: eventShowcaseItems,
          actionLabel: ui.home.exploreAllActivities,
          actionNav: 'events',
          prevAriaLabel: ui.eventsPage.prevAria,
          nextAriaLabel: ui.eventsPage.nextAria,
          slideHintLabel: ui.testimonials.slideHint,
          cardWidthClass: 'w-[84%] sm:w-[58%] md:w-[44%] lg:w-[34%]',
        })}
      </div>
    </section>

    <!-- I. Student & Parent Testimonials -->
    <section class="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal="fade">
          <div class="mb-8 max-w-2xl">
            <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.home.voicesKicker)}</p>
            <h2 class="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] sm:text-4xl dark:text-white">${esc(ui.home.voicesTitle)}</h2>
          </div>
        </div>
        ${renderTestimonialCarousel(data, ui)}
      </div>
    </section>

    <!-- J. Gallery Horizontal Showcase -->
    <section class="bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        ${renderHorizontalShowcase({
          instanceId: 'home-gallery',
          kicker: ui.home.galleryKicker,
          title: ui.home.galleryTitle,
          items: galleryShowcaseItems,
          actionLabel: ui.home.viewFullGallery,
          actionNav: 'gallery',
          prevAriaLabel: ui.galleryPage.prevAria,
          nextAriaLabel: ui.galleryPage.nextAria,
          slideHintLabel: ui.testimonials.slideHint,
          aspectClass: 'aspect-[4/3]',
          cardWidthClass: 'w-[82%] sm:w-[52%] md:w-[40%] lg:w-[31%]',
        })}
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-12">
          <div data-reveal="fade" class="lg:col-span-5">
            <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.home.faqKicker)}</p>
            <h2 class="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.home.faqTitle)}</h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${esc(ui.home.faqSubtitle)}</p>
            <div class="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <div class="flex items-center gap-2.5">${icon('map-pin', 'h-4 w-4 text-[#D97706]')}<span>${esc(data.schoolInfo.locationShort)}</span></div>
              <div class="flex items-center gap-2.5">${icon('calendar', 'h-4 w-4 text-[#D97706]')}<span>${esc(data.schoolInfo.officeHours)}</span></div>
              <div class="flex items-center gap-2.5">${icon('book-open', 'h-4 w-4 text-[#D97706]')}<span>${esc(data.schoolInfo.medium)}</span></div>
              <div class="flex items-center gap-2.5">${icon('users', 'h-4 w-4 text-[#D97706]')}<span>${esc(ui.home.guidedVisits)}</span></div>
              <div class="flex items-center gap-2.5">${icon('shield-check', 'h-4 w-4 text-[#D97706]')}<span>${esc(ui.home.safeDisciplined)}</span></div>
            </div>
          </div>
          <div data-reveal="fade" data-reveal-delay="100" class="lg:col-span-7">
            ${renderFaqAccordion(data, 'home-faq')}
          </div>
        </div>
      </div>
    </section>

    <!-- K. CTA Section -->
    <section class="relative overflow-hidden bg-[#0B1F3A] py-16 text-white sm:py-20 dark:bg-slate-900">
      <div aria-hidden="true" class="pointer-events-none absolute -top-24 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-[#1D4ED8]/20 blur-3xl"></div>
      <div data-reveal="fade" class="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p class="text-xs font-semibold tracking-wider text-amber-400 uppercase">${esc(ui.home.ctaKicker)}</p>
        <h2 class="mt-3 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">${esc(ui.home.ctaTitle)}</h2>
        <p class="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200">${esc(ui.home.ctaSubtitle)}</p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button type="button" data-nav="contact" class="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D97706] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#b45309] active:scale-[0.97]">
            <span>${esc(ui.home.contactUs)}</span>
            ${icon('arrow-right', 'h-4 w-4')}
          </button>
          <button type="button" data-nav="academics" class="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/20 active:scale-[0.97]">
            <span>${esc(ui.home.exploreAcademics)}</span>
          </button>
        </div>
      </div>
    </section>
  </div>`;
}

export function mount(root, state) {
  bindLayeredLearningDecks(root, state.data.academicPrograms);
  bindFlexAccordions(root);
  bindHorizontalShowcases(root, {
    'home-events': () => navigate('events'),
    'home-gallery': () => navigate('gallery'),
    'home-facilities-mobile': () => navigate('facilities'),
    'educators-mobile-home': () => navigate('teachers'),
  });
  const cleanupTc = bindTestimonialCarousels(root);
  bindFaqAccordions(root);
  return cleanupTc;
}
