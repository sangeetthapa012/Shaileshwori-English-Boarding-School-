import React from 'react';
import { ArrowRight, CheckCircle2, Compass, Layers, Lightbulb } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { CAMPUS_IMAGES, PageId } from '../data/schoolData';
import { EditorialImage } from '../components/EditorialImage';
import { FourPillarsSection } from '../components/FourPillarsSection';
import { LearningStagesSection } from '../components/LearningStagesSection';
import { PageHeader } from '../components/PageHeader';
import { SeeAchievementsSection } from '../components/SeeAchievementsSection';

interface AcademicsPageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const METHODOLOGY_ICONS = [Lightbulb, Layers, Compass];

export const AcademicsPage: React.FC<AcademicsPageProps> = ({ onNavigate }) => {
  const { data, ui } = useLanguage();

  return (
    <div>
      <PageHeader
        kicker={ui.academics.kicker}
        title={ui.academics.title}
        subtitle={ui.academics.subtitle}
        currentLabel={ui.academics.currentLabel}
        onNavigate={onNavigate}
      />

      {/* Structure and Stages of Student Learning */}
      <LearningStagesSection variant="academics" />

      {/* Subjects & Curriculum */}
      <section
        id="subjects-curriculum"
        className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              {ui.academics.subjectsKicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">
              {ui.academics.subjectsTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {ui.academics.subjectsSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.subjectAreas.map((subject) => (
              <div
                key={subject.code}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="font-serif text-lg font-bold tabular-nums text-[#D97706] dark:text-amber-400">
                  {subject.code}
                </span>
                <h3 className="mt-2 font-serif text-xl font-bold text-[#0B1F3A] dark:text-white">
                  {subject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {subject.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology & Learning Environment */}
      <section id="teaching-methodology" className="bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                {ui.academics.methodologyKicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">
                {ui.academics.methodologyTitle}
              </h2>
              <div className="mt-6 space-y-5">
                {ui.academics.methodologyPillars.map((pillar, idx) => {
                  const Icon = METHODOLOGY_ICONS[idx] ?? Lightbulb;
                  return (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-amber-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#0B1F3A] dark:text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <EditorialImage
                  src={CAMPUS_IMAGES.scienceComputerLab}
                  alt={ui.academics.labImageAlt}
                  containerClassName="aspect-[4/3] w-full"
                />
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-serif text-xl font-bold text-[#0B1F3A] dark:text-white">
                  {ui.academics.holisticTitle}
                </h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {ui.academics.developmentAreas.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-amber-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:underline dark:text-amber-400"
                  >
                    <span>{ui.academics.inquirePrograms}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Four Pillars of Education */}
      <FourPillarsSection />

      {/* SEE Examination Achievements – 2081 */}
      <SeeAchievementsSection variant="academics" />
    </div>
  );
};
