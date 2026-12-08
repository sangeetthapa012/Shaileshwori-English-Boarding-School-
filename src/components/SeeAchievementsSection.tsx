import React from 'react';
import { Award } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { EditorialImage } from './EditorialImage';

interface SeeAchievementsSectionProps {
  variant?: 'home' | 'academics';
}

export const SeeAchievementsSection: React.FC<SeeAchievementsSectionProps> = ({
  variant = 'home',
}) => {
  const { data, ui } = useLanguage();

  const sectionClassName =
    variant === 'home'
      ? 'border-t border-b border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-950'
      : 'border-t border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-950';

  return (
    <section
      id="see-achievements"
      aria-labelledby="see-achievements-heading"
      className={sectionClassName}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl border-b border-slate-200 pb-8 dark:border-slate-800">
          <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
            {ui.seeAchievements.kicker}
          </p>
          <h2
            id="see-achievements-heading"
            className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white"
          >
            {ui.seeAchievements.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {ui.seeAchievements.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {data.seeAchievements.map((item) => (
            <article
              key={item.id}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 border-t-2 border-t-[#D97706] bg-slate-50 shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#1D4ED8]/40 hover:shadow-md dark:border-slate-800 dark:border-t-amber-400 dark:bg-slate-900 dark:hover:border-amber-400/40"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
                <EditorialImage
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  containerClassName="h-full w-full"
                  className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  fallbackLabel={item.batchTitle}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                    <Award className="h-4 w-4 shrink-0 text-[#D97706] dark:text-amber-400" aria-hidden="true" />
                    <span>{ui.seeAchievements.schoolLabel}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
                    {item.batchTitle}
                  </h3>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-amber-200 bg-white px-5 py-4 dark:border-amber-500/30 dark:bg-slate-950/70">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      {ui.seeAchievements.highestGpaLabel}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {data.schoolInfo.shortName}
                    </p>
                  </div>
                  <p className="font-serif text-3xl font-bold tracking-tight tabular-nums text-[#D97706] sm:text-4xl dark:text-amber-400">
                    {item.highestGpa}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
