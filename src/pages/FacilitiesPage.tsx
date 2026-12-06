import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PageId } from '../data/schoolData';
import { EditorialImage } from '../components/EditorialImage';
import { LearningFacilitiesSection } from '../components/LearningFacilitiesSection';
import { PageHeader } from '../components/PageHeader';
import { FacilityVisualGraphic } from '../components/VisualPlaceholders';

interface FacilitiesPageProps {
  onNavigate: (page: PageId) => void;
}

const FEATURED_LEARNING_IDS = new Set(['computer-lab', 'smart-classroom', 'science-lab']);

export const FacilitiesPage: React.FC<FacilitiesPageProps> = ({ onNavigate }) => {
  const { data, ui } = useLanguage();
  const additionalFacilities = data.facilities.filter(
    (item) => !FEATURED_LEARNING_IDS.has(item.id)
  );

  return (
    <div>
      <PageHeader
        kicker={ui.facilitiesPage.kicker}
        title={ui.facilitiesPage.title}
        subtitle={ui.facilitiesPage.subtitle}
        currentLabel={ui.facilitiesPage.currentLabel}
        onNavigate={onNavigate}
      />

      {/* Our Learning Facilities: Computer Laboratory, Well-Smart Classroom & Science Laboratory */}
      <LearningFacilitiesSection />

      {/* Additional School Facilities */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              {ui.facilitiesPage.additionalKicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">
              {ui.facilitiesPage.additionalTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {additionalFacilities.map((facility) => (
              <article
                key={facility.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#1D4ED8]/35 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40"
              >
                {facility.image ? (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 dark:border-slate-800">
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
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <FacilityVisualGraphic type="sanitation" />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {facility.category}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                      {facility.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {facility.description}
                    </p>
                  </div>

                  <ul className="mt-5 grid gap-2 border-t border-slate-100 pt-4 text-sm text-slate-700 sm:grid-cols-2 dark:border-slate-800 dark:text-slate-300">
                    {facility.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#D97706] dark:text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
