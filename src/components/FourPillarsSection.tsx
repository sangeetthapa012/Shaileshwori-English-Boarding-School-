import React from 'react';
import { BookOpen, Compass, HeartHandshake, Wrench } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const PILLAR_ICONS = [Wrench, HeartHandshake, BookOpen, Compass];

export const FourPillarsSection: React.FC = () => {
  const { data, ui } = useLanguage();

  return (
    <section
      id="four-pillars"
      aria-labelledby="four-pillars-heading"
      className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Editorial Introduction */}
        <div className="grid gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12 lg:gap-12 dark:border-slate-800">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              {ui.fourPillars.kicker}
            </p>
            <h2
              id="four-pillars-heading"
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-balance text-[#0B1F3A] sm:text-4xl dark:text-white"
            >
              {ui.fourPillars.title}
            </h2>
            <div
              className="mt-4 h-0.5 w-16 bg-[#D97706] dark:bg-amber-400"
              aria-hidden="true"
            />
          </div>

          <div className="space-y-4 text-base leading-relaxed text-slate-600 lg:col-span-7 dark:text-slate-300">
            <p>{ui.fourPillars.intro1}</p>
            <p>{ui.fourPillars.intro2}</p>
          </div>
        </div>

        {/* Four Responsive Pillar Cards */}
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
          {data.educationPillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] ?? BookOpen;
            const isRoyalAccent = index % 2 === 1;

            return (
              <article
                key={pillar.id}
                className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/35 hover:shadow-md sm:p-7 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40"
              >
                <div className="flex items-center justify-between gap-4">
                  <div
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                      isRoyalAccent
                        ? 'bg-[#1D4ED8] text-white group-hover:bg-[#0B1F3A] dark:bg-[#1D4ED8] dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950'
                        : 'bg-[#0B1F3A] text-amber-400 group-hover:bg-[#1D4ED8] group-hover:text-white dark:bg-amber-500/15 dark:text-amber-400 dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <span className="font-serif text-sm font-semibold tracking-wider text-[#D97706] tabular-nums uppercase dark:text-amber-400">
                    {ui.fourPillars.pillarLabel} {pillar.number}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-bold text-[#0B1F3A] sm:text-2xl dark:text-white">
                  {pillar.title}
                </h3>

                <div className="mt-4 flex-1 space-y-3 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:border-slate-800 dark:text-slate-300">
                  {pillar.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
