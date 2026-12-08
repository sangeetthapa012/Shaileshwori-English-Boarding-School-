import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PageId } from '../data/schoolData';
import { LeadershipStaffSection } from '../components/LeadershipStaffSection';
import { PageHeader } from '../components/PageHeader';
import { ScrollReveal } from '../components/ScrollReveal';
import { TeacherAvatarPlaceholder } from '../components/VisualPlaceholders';

interface TeachersPageProps {
  onNavigate: (page: PageId) => void;
}

const DEPARTMENTS = [
  'All',
  'Administration',
  'Languages',
  'Mathematics & Science',
  'Computer & Tech',
  'Activities & Sports',
] as const;

type DepartmentKey = (typeof DEPARTMENTS)[number];

export const TeachersPage: React.FC<TeachersPageProps> = ({ onNavigate }) => {
  const { data, ui } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentKey>('All');
  const [activeTeacherId, setActiveTeacherId] = useState<string | null>(null);

  const filteredTeachers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.teacherProfiles.filter((teacher) => {
      const matchesDept =
        selectedDepartment === 'All' || teacher.department === selectedDepartment;
      const localizedDept = ui.teachers.departments[teacher.department].toLowerCase();
      const matchesSearch =
        !q ||
        teacher.namePlaceholder.toLowerCase().includes(q) ||
        teacher.designation.toLowerCase().includes(q) ||
        teacher.subjectFocus.toLowerCase().includes(q) ||
        teacher.department.toLowerCase().includes(q) ||
        localizedDept.includes(q);
      return matchesDept && matchesSearch;
    });
  }, [data.teacherProfiles, searchQuery, selectedDepartment, ui.teachers.departments]);

  const activeTeacher = useMemo(
    () => data.teacherProfiles.find((teacher) => teacher.id === activeTeacherId) ?? null,
    [data.teacherProfiles, activeTeacherId]
  );

  useEffect(() => {
    if (!activeTeacher) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveTeacherId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeTeacher]);

  return (
    <div>
      <PageHeader
        kicker={ui.teachers.kicker}
        title={ui.teachers.title}
        subtitle={ui.teachers.subtitle}
        currentLabel={ui.teachers.currentLabel}
        onNavigate={onNavigate}
      />

      {/* Dedicated Educators & Mentors: Leadership, Coordination & Administration */}
      <LeadershipStaffSection variant="teachers" />

      <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              {ui.teachers.directoryKicker}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">
              {ui.teachers.directoryTitle}
            </h2>
          </div>

          {/* Search and Department Filter Controls */}
          <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ui.teachers.searchPlaceholder}
                  aria-label={ui.teachers.searchAria}
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {DEPARTMENTS.map((dept) => {
                  const active = selectedDepartment === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setSelectedDepartment(dept)}
                      className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#0B1F3A] text-white dark:bg-amber-500 dark:text-slate-950'
                          : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      {ui.teachers.departments[dept]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>
                {ui.teachers.showingPrefix}{' '}
                <strong className="tabular-nums">{filteredTeachers.length}</strong>{' '}
                {ui.teachers.showingMiddle}{' '}
                <strong className="tabular-nums">{data.teacherProfiles.length}</strong>{' '}
                {ui.teachers.showingSuffix}
              </span>
              {(searchQuery || selectedDepartment !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedDepartment('All');
                  }}
                  className="font-medium text-[#1D4ED8] hover:underline dark:text-amber-400"
                >
                  {ui.teachers.clearFilters}
                </button>
              )}
            </div>
          </div>

          {/* Faculty Grid */}
          {filteredTeachers.length === 0 ? (
            <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">
                {ui.teachers.emptyTitle}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {ui.teachers.emptyBody}
              </p>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTeachers.map((teacher, index) => (
                <ScrollReveal
                  key={teacher.id}
                  delayMs={(index % 3) * 70}
                  className="h-full"
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                    <TeacherAvatarPlaceholder
                      initials={teacher.initials}
                      department={ui.teachers.departments[teacher.department]}
                    />
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {teacher.designation}
                        </p>
                        <h2 className="mt-1 font-serif text-xl font-bold text-[#0B1F3A] dark:text-white">
                          {teacher.namePlaceholder}
                        </h2>
                        <p className="mt-2 text-xs font-medium text-[#1D4ED8] dark:text-amber-400">
                          {teacher.subjectFocus}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {teacher.introduction}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => setActiveTeacherId(teacher.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#1D4ED8] dark:text-amber-400"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{ui.teachers.viewProfileDetails}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Individual Teacher Information Modal */}
      {activeTeacher && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="teacher-modal-title"
          onClick={() => setActiveTeacherId(null)}
        >
          <div
            className="lightbox-reveal-enter w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <span className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                {ui.teachers.departments[activeTeacher.department]}
              </span>
              <button
                type="button"
                onClick={() => setActiveTeacherId(null)}
                aria-label={ui.teachers.closeDialogAria}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6">
              <h3
                id="teacher-modal-title"
                className="font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white"
              >
                {activeTeacher.namePlaceholder}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                {activeTeacher.designation}
              </p>

              <dl className="mt-5 space-y-3 border-t border-slate-200 pt-5 text-sm dark:border-slate-800">
                <div>
                  <dt className="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">
                    {ui.teachers.subjectFocusLabel}
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-800 dark:text-slate-200">
                    {activeTeacher.subjectFocus}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">
                    {ui.teachers.qualificationsLabel}
                  </dt>
                  <dd className="mt-0.5 text-slate-700 dark:text-slate-300">
                    {activeTeacher.qualificationPlaceholder}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">
                    {ui.teachers.roleOverviewLabel}
                  </dt>
                  <dd className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeTeacher.introduction}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
