import React from 'react';
import { ArrowRight, BookOpen, Compass, HeartHandshake, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { CAMPUS_IMAGES, PageId } from '../data/schoolData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';
import { PrincipalPortraitPlaceholder } from '../components/VisualPlaceholders';

interface AboutPageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { data, ui } = useLanguage();

  return (
    <div>
      <PageHeader
        kicker={ui.about.kicker}
        title={ui.about.title}
        subtitle={`${ui.about.subtitlePrefix}${data.schoolInfo.locationFull}${ui.about.subtitleSuffix}`}
        currentLabel={ui.about.currentLabel}
        onNavigate={onNavigate}
      />

      {/* School Overview & Background */}
      <section className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                {ui.about.overviewKicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">
                {ui.about.overviewTitle}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                <p>
                  {data.schoolInfo.name}
                  {ui.about.overviewP1Suffix}
                </p>
                <p>{ui.about.overviewP2}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {ui.about.overviewNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <EditorialImage
                  src={CAMPUS_IMAGES.campus}
                  alt={ui.about.courtyardAlt}
                  containerClassName="h-full min-h-[300px] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section
        id="mission-vision"
        className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1F3A] text-amber-400">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                {ui.about.visionTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.about.visionBody}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#1D4ED8] text-white">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                {ui.about.missionTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.about.missionBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Philosophy & Core Values */}
      <section id="core-values" className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              {ui.about.valuesKicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">
              {ui.about.valuesTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {ui.about.valuesSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.coreValues.map((val) => (
              <div
                key={val.number}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="font-serif text-2xl font-bold tabular-nums text-[#D97706] dark:text-amber-400">
                  {val.number}
                </span>
                <h3 className="mt-3 font-serif text-xl font-bold text-[#0B1F3A] dark:text-white">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Environment & Culture */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <EditorialImage
                  src={CAMPUS_IMAGES.library}
                  alt={ui.about.cultureImageAlt}
                  containerClassName="aspect-[4/3] w-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                {ui.about.cultureKicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">
                {ui.about.cultureTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {ui.about.cultureBody}
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8] dark:text-amber-400" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                      {ui.about.safeRoutinesTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {ui.about.safeRoutinesBody}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <HeartHandshake
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8] dark:text-amber-400"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                      {ui.about.familyPartnershipTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {ui.about.familyPartnershipBody}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section id="principal-message" className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
                <PrincipalPortraitPlaceholder />
              </div>
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                  {ui.about.principalKicker}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">
                  {data.principalMessage.namePlaceholder}
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {data.principalMessage.designation}
                </p>
                <div className="mt-6 space-y-4 border-t border-slate-200 pt-6 text-base leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  <p className="font-medium text-[#0B1F3A] dark:text-white">
                    {data.principalMessage.greeting}
                  </p>
                  {data.principalMessage.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {data.principalMessage.signatureLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline dark:text-amber-400"
                  >
                    <span>{ui.about.scheduleVisit}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
