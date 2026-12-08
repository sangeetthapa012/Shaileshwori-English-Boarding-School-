import React from 'react';
import { ArrowRight, Award, BookOpen, Briefcase, Calculator, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LeadershipStaffMember, PageId } from '../data/schoolData';
import { EditorialImage } from './EditorialImage';
import { ScrollReveal } from './ScrollReveal';

interface LeadershipStaffSectionProps {
  variant?: 'home' | 'teachers';
  onNavigate?: (page: PageId, sectionId?: string) => void;
}

const ROLE_ICONS: Record<
  LeadershipStaffMember['id'],
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  chairperson: ShieldCheck,
  'vice-principal': Award,
  coordinator: Calculator,
  accountant: Briefcase,
  'pre-primary-coordinator': BookOpen,
  'other-teachers': Users,
};

export const LeadershipStaffSection: React.FC<LeadershipStaffSectionProps> = ({
  variant = 'home',
  onNavigate,
}) => {
  const { data, ui } = useLanguage();

  return (
    <section
      id="dedicated-educators-mentors"
      aria-labelledby="dedicated-educators-heading"
      className="bg-white py-16 sm:py-20 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end dark:border-slate-800">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              {ui.leadershipStaff.kicker}
            </p>
            <h2
              id="dedicated-educators-heading"
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white"
            >
              {ui.leadershipStaff.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {ui.leadershipStaff.introPrefix}
              {data.schoolInfo.name}
              {ui.leadershipStaff.introSuffix}
            </p>
          </div>

          {variant === 'home' && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('teachers')}
              className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-[#1D4ED8] hover:underline sm:self-end dark:text-amber-400"
            >
              <span>{ui.leadershipStaff.browseDirectory}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          </div>
        </ScrollReveal>

        {/* 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
          {data.leadershipStaff.map((member, index) => {
            const Icon = ROLE_ICONS[member.id];
            const isCoordinator = member.id === 'coordinator';
            const isLeadership =
              member.id === 'chairperson' || member.id === 'vice-principal';

            return (
              <ScrollReveal
                key={member.id}
                delayMs={(index % 3) * 80}
                className="h-full"
              >
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:bg-slate-900 ${
                  isLeadership
                    ? 'border-slate-200 border-t-2 border-t-[#D97706] hover:border-[#1D4ED8]/40 dark:border-slate-800 dark:border-t-amber-400 dark:hover:border-amber-400/40'
                    : 'border-slate-200 hover:border-[#1D4ED8]/35 dark:border-slate-800 dark:hover:border-amber-400/40'
                }`}
              >
                {/* Consistent Portrait Frame with object-top face preservation */}
                <div className="aspect-[4/5] w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
                  <EditorialImage
                    src={member.image}
                    alt={member.imageAlt}
                    loading="lazy"
                    containerClassName="h-full w-full"
                    className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    fallbackLabel={
                      member.name ? `${member.name} — ${member.designation}` : member.designation
                    }
                  />
                </div>

                {/* Name, Role & Designation Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                          isCoordinator
                            ? 'bg-[#1D4ED8] text-white group-hover:bg-[#0B1F3A] dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950'
                            : 'bg-[#0B1F3A] text-amber-400 group-hover:bg-[#1D4ED8] group-hover:text-white dark:bg-amber-500/15 dark:text-amber-400 dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden={true} />
                      </span>
                      <span className="text-xs font-semibold tracking-wider text-[#D97706] uppercase dark:text-amber-400">
                        {member.roleCategory}
                      </span>
                    </div>

                    {member.name ? (
                      <>
                        <h3 className="mt-4 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-base font-semibold text-[#1D4ED8] dark:text-amber-300">
                          {member.designation}
                        </p>
                      </>
                    ) : (
                      <h3 className="mt-4 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                        {member.designation}
                      </h3>
                    )}

                    {member.secondaryDesignation && (
                      <div className="mt-2 flex items-start gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                        <Calculator
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706] dark:text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{member.secondaryDesignation}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-3.5 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    {data.schoolInfo.name}
                  </div>
                </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
