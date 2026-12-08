import React from 'react';
import { ArrowRight, BookOpen, Calendar, MapPin, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { CAMPUS_IMAGES, PageId } from '../data/schoolData';
import { EditorialImage } from '../components/EditorialImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { LeadershipStaffSection } from '../components/LeadershipStaffSection';
import { LearningStagesSection } from '../components/LearningStagesSection';
import { SeeAchievementsSection } from '../components/SeeAchievementsSection';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import {
  FacilityVisualGraphic,
  PrincipalPortraitPlaceholder,
} from '../components/VisualPlaceholders';

interface HomePageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { data, ui } = useLanguage();
  const previewFacilities = data.facilities.slice(0, 6);
  const previewActivityCategories = data.activityCategories;
  const previewGallery = data.galleryItems.slice(0, 6);

  return (
    <div>
      {/* A. Hero Section */}
      <section className="relative overflow-hidden bg-[#061326] text-white">
        <div className="absolute inset-0">
          <EditorialImage
            src={CAMPUS_IMAGES.heroBackground}
            alt={ui.home.heroImageAlt}
            loading="eager"
            fetchPriority="high"
            containerClassName="h-full w-full bg-[#061326] dark:bg-[#061326]"
            className="h-full w-full object-cover object-center"
            fallbackLabel={ui.home.heroFallback}
          />
          <div
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#061326]/85 via-[#0B1F3A]/60 to-[#0B1F3A]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-20 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="font-serif text-2xl leading-[1.2] font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {data.schoolInfo.motto}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider text-amber-300 uppercase">
              <span className="text-base font-semibold tracking-wide sm:text-lg lg:text-xl">
                {data.schoolInfo.name}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-base font-semibold tracking-wide sm:text-lg lg:text-xl">
                {data.schoolInfo.locationShort}
              </span>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {data.schoolInfo.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D97706] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#b45309]"
              >
                <span>{ui.home.exploreSchool}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <span>{ui.home.contactUs}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* B. Welcome Section */}
      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                {ui.home.welcomeKicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
                {ui.home.welcomeTitle}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.home.welcomeParagraph1Prefix}
                {data.schoolInfo.locationFull}
                {ui.home.welcomeParagraph1Middle}
                {data.schoolInfo.name}
                {ui.home.welcomeParagraph1Suffix}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.home.welcomeParagraph2}
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-900"
                >
                  <span>{ui.home.readMoreAbout}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <EditorialImage
                  src="/assets/aistudio/FB_IMG_1796411215699_676f8626.jpg"
                  alt={ui.home.welcomeClassroomAlt}
                  loading="eager"
                  fetchPriority="high"
                  containerClassName="h-full min-h-[300px] w-full"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. School at a Glance */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              {ui.home.glanceKicker}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">
              {ui.home.glanceTitle}
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.glanceHighlights.map((item, index) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span>{item.label}</span>
                    <span className="tabular-nums">0{index + 1}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">
                    {item.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Principal's Message */}
      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-10 lg:p-12 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
                <PrincipalPortraitPlaceholder />
              </div>

              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                  {ui.home.principalKicker}
                </p>

                <h2 className="mt-2 font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">
                  {data.principalMessage.namePlaceholder}
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                  {data.schoolInfo.name}
                </p>

                <div className="mt-6 space-y-4 border-t border-slate-200 pt-6 text-base leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  <p className="font-medium text-[#0B1F3A] dark:text-white">
                    {data.principalMessage.greeting}
                  </p>
                  {data.principalMessage.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Principal signature */}
                <div className="mt-8 flex flex-col items-start gap-2 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <div className="overflow-hidden rounded-md border border-slate-200 bg-white px-2.5 py-1.5 dark:border-slate-700">
                    <img
                      src="https://i.ibb.co/yc8yTpcG/Cam-Scanner-08-12-2026-07-18.jpg"
                      alt={data.principalMessage.signatureLabel}
                      width={639}
                      height={210}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-12 w-auto max-w-[190px] object-contain sm:h-14"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                      {data.principalMessage.namePlaceholder}
                    </p>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {data.schoolInfo.name}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Structure and Stages of Student Learning */}
      <LearningStagesSection variant="home" onNavigate={onNavigate} />

      {/* SEE Examination Achievements – 2081 */}
      <SeeAchievementsSection variant="home" />

      {/* F. Dedicated Educators & Mentors */}
      <LeadershipStaffSection variant="home" onNavigate={onNavigate} />

      {/* G. School Facilities */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                {ui.home.facilitiesKicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] sm:text-4xl dark:text-white">
                {ui.home.facilitiesTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('facilities')}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline dark:text-amber-400"
            >
              <span>{ui.home.viewAllFacilities}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {previewFacilities.map((facility) => (
              <article
                key={facility.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#1D4ED8]/35 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40"
              >
                {facility.image ? (
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 dark:border-slate-800">
                    <EditorialImage
                      src={facility.image}
                      alt={facility.imageAlt || facility.name}
                      loading="lazy"
                      containerClassName="h-full w-full"
                      className={`h-full w-full object-cover ${facility.imageObjectPosition ?? 'object-center'} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
                      fallbackLabel={facility.name}
                    />
                  </div>
                ) : (
                  <FacilityVisualGraphic type="sanitation" />
                )}
                <div className="flex-1 p-5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {facility.category}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-bold text-[#0B1F3A] dark:text-white">
                    {facility.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {facility.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* H. School Events & Activities */}
      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                {ui.home.eventsKicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] sm:text-4xl dark:text-white">
                {ui.home.eventsTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.home.eventsSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              <span>{ui.home.exploreAllActivities}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {previewActivityCategories.map((category) => {
              const leadPhoto = category.photos[0];
              return (
                <article
                  key={category.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('events')}
                    className="block w-full text-left focus-visible:outline-none"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <EditorialImage
                        src={leadPhoto.image}
                        alt={category.title}
                        loading="lazy"
                        containerClassName="h-full w-full"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackLabel={category.title}
                      />
                    </div>
                  </button>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span className="tabular-nums">{category.photos.length}</span>{' '}
                        {ui.home.photographsCountLabel}
                      </p>
                      <h3 className="mt-1.5 font-serif text-lg font-bold text-[#0B1F3A] dark:text-white">
                        {category.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* I. Student & Parent Testimonials */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              {ui.home.voicesKicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] sm:text-4xl dark:text-white">
              {ui.home.voicesTitle}
            </h2>
          </div>

          <TestimonialCarousel />
        </div>
      </section>

      {/* J. Gallery Preview */}
      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                {ui.home.galleryKicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] sm:text-4xl dark:text-white">
                {ui.home.galleryTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              <span>{ui.home.viewFullGallery}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {previewGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('gallery')}
                className="group relative overflow-hidden rounded-xl border border-slate-200 text-left dark:border-slate-800"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <EditorialImage
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                  <p className="text-[11px] font-medium text-amber-300">
                    {ui.galleryPage.filterLabels[item.category]}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                {ui.home.faqKicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">
                {ui.home.faqTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.home.faqSubtitle}
              </p>
              <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  <span>{data.schoolInfo.locationShort}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  <span>{data.schoolInfo.officeHours}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  <span>{data.schoolInfo.medium}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  <span>{ui.home.guidedVisits}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  <span>{ui.home.safeDisciplined}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* K. Call-to-Action Section */}
      <section className="bg-[#0B1F3A] py-16 text-white sm:py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-amber-400 uppercase">
            {ui.home.ctaKicker}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {ui.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            {ui.home.ctaSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D97706] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#b45309]"
            >
              <span>{ui.home.contactUs}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <span>{ui.home.exploreAcademics}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
