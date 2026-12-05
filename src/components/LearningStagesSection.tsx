import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Compass, GraduationCap, Layers } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PageId } from '../data/schoolData';
import { EditorialImage } from './EditorialImage';

interface LearningStagesSectionProps {
  variant?: 'home' | 'academics';
  onNavigate?: (page: PageId, sectionId?: string) => void;
}

const STAGE_ICONS = [Layers, BookOpen, Compass, GraduationCap];

export const LearningStagesSection: React.FC<LearningStagesSectionProps> = ({
  variant = 'academics',
  onNavigate,
}) => {
  const { data, ui } = useLanguage();

  const sectionClassName =
    variant === 'home'
      ? 'border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50'
      : 'bg-white py-16 sm:py-20 dark:bg-slate-950';

  return (
    <section
      id="structure-and-stages"
      aria-labelledby="structure-stages-heading"
      className={sectionClassName}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Introduction */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end dark:border-slate-800">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              {ui.learningStages.kicker}
            </p>
            <h2
              id="structure-stages-heading"
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-balance text-[#0B1F3A] sm:text-4xl dark:text-white"
            >
              {ui.learningStages.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {ui.learningStages.intro}
            </p>
          </div>

          {variant === 'home' && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-[#1D4ED8] hover:underline lg:self-end dark:text-amber-400"
            >
              <span>{ui.learningStages.viewFullAcademics}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Four Progressive Educational Stage Cards */}
        <div className="mt-10 grid items-stretch gap-7 lg:grid-cols-2">
          {data.academicPrograms.map((stage, index) => {
            const Icon = STAGE_ICONS[index] ?? BookOpen;
            const isSecondary = stage.id === 'secondary';

            return (
              <article
                key={stage.id}
                className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:bg-slate-900 ${
                  isSecondary
                    ? 'border-slate-200 border-t-2 border-t-[#D97706] hover:border-[#1D4ED8]/40 dark:border-slate-800 dark:border-t-amber-400 dark:hover:border-amber-400/40'
                    : 'border-slate-200 hover:border-[#1D4ED8]/35 dark:border-slate-800 dark:hover:border-amber-400/40'
                }`}
              >
                {/* Stage Photograph */}
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 dark:border-slate-800">
                  <EditorialImage
                    src={stage.image ?? ''}
                    alt={stage.imageAlt}
                    loading="lazy"
                    containerClassName="h-full w-full"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={stage.level}
                  />
                </div>

                {/* Stage Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          isSecondary
                            ? 'bg-[#D97706] text-white dark:bg-amber-500 dark:text-slate-950'
                            : 'bg-[#0B1F3A] text-amber-400 dark:bg-amber-500/15 dark:text-amber-400'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold tracking-wider text-[#D97706] uppercase dark:text-amber-400">
                        {stage.stageCode}
                      </span>
                    </div>

                    {isSecondary && (
                      <span className="text-xs font-semibold text-[#1D4ED8] dark:text-amber-300">
                        {ui.learningStages.compulsoryOptionalStreams}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                    {stage.level}
                  </h3>

                  <div className="mt-4">
                    <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                      {ui.learningStages.educationalFocus}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {stage.educationalFocus}
                    </p>
                  </div>

                  {/* Subjects Section */}
                  <div className="mt-5 flex-1 border-t border-slate-100 pt-5 dark:border-slate-800">
                    {stage.subjects && (
                      <div>
                        <h4 className="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-slate-200">
                          {stage.subjectsLabel}
                        </h4>
                        <ol className="mt-3 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                          {stage.subjects.map((subject) => (
                            <li
                              key={subject.number}
                              className="flex items-start gap-2 text-sm leading-snug text-slate-700 dark:text-slate-300"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706] dark:text-amber-400"
                                aria-hidden="true"
                              />
                              <span className="min-w-0 break-words">{subject.name}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {stage.compulsorySubjects && stage.optionalSubjects && (
                      <div className="grid gap-6 sm:grid-cols-2 sm:divide-x sm:divide-slate-200 dark:sm:divide-slate-800">
                        <div className="sm:pr-2">
                          <h4 className="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-amber-400">
                            {ui.learningStages.compulsorySubjectsTitle}
                          </h4>
                          <ol className="mt-3 space-y-2">
                            {stage.compulsorySubjects.map((subject) => (
                              <li
                                key={subject.number}
                                className="flex items-start gap-2 text-sm leading-snug text-slate-700 dark:text-slate-300"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-amber-400"
                                  aria-hidden="true"
                                />
                                <span className="min-w-0 break-words">{subject.name}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="border-t border-slate-100 pt-5 sm:border-t-0 sm:pt-0 sm:pl-6 dark:border-slate-800">
                          <h4 className="text-xs font-semibold tracking-wider text-[#D97706] uppercase dark:text-amber-400">
                            {ui.learningStages.optionalSubjectsTitle}
                          </h4>
                          <ol className="mt-3 space-y-2">
                            {stage.optionalSubjects.map((subject) => (
                              <li
                                key={subject.number}
                                className="flex items-start gap-2 text-sm leading-snug text-slate-700 dark:text-slate-300"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706] dark:text-amber-400"
                                  aria-hidden="true"
                                />
                                <span className="min-w-0 break-words">{subject.name}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
