/**
 * Teachers Page (mirrors src/pages/TeachersPage.tsx)
 * Features expanding Educators & Mentors accordion + live search + department filter + accessible profile modal.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { bindFlexAccordions } from '../components/facilitiesAccordion.js';
import { bindHorizontalShowcases } from '../components/horizontalShowcase.js';
import { renderLeadershipStaffSection } from '../components/leadershipStaff.js';
import { renderPageHeader } from '../components/pageHeader.js';
import { renderTeacherAvatarPlaceholder } from '../components/visualPlaceholders.js';

const DEPARTMENTS = [
  'All',
  'Administration',
  'Languages',
  'Mathematics & Science',
  'Computer & Tech',
  'Activities & Sports',
];

export function render(state) {
  const { data, ui } = state;

  return `<div>
    ${renderPageHeader({
      kicker: ui.teachers.kicker,
      title: ui.teachers.title,
      subtitle: ui.teachers.subtitle,
      currentLabel: ui.teachers.currentLabel,
      ui,
    })}

    ${renderLeadershipStaffSection({ data, ui, variant: 'teachers' })}

    <section class="border-t border-slate-200 bg-slate-50 py-14 sm:py-16 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-8 max-w-2xl">
          <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.teachers.directoryKicker)}</p>
          <h2 class="mt-2 font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">${esc(ui.teachers.directoryTitle)}</h2>
        </div>

        <div class="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div class="relative w-full lg:max-w-sm">
              <span class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
                ${icon('search', 'h-4 w-4')}
              </span>
              <input
                type="search"
                data-teacher-search
                placeholder="${esc(ui.teachers.searchPlaceholder)}"
                aria-label="${esc(ui.teachers.searchAria)}"
                class="h-11 w-full rounded-lg border border-slate-300 bg-white pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div class="flex flex-wrap items-center gap-1.5" data-teacher-filters>
              ${DEPARTMENTS.map(
                (dept) => `<button
                  type="button"
                  data-dept-filter="${esc(dept)}"
                  class="min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    dept === 'All'
                      ? 'bg-[#0B1F3A] text-white dark:bg-amber-500 dark:text-slate-950'
                      : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }"
                >${esc(ui.teachers.departments[dept])}</button>`
              ).join('')}
            </div>
          </div>

          <div class="flex items-center justify-between border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span>
              ${esc(ui.teachers.showingPrefix)}
              <strong data-teacher-count class="tabular-nums">${data.teacherProfiles.length}</strong>
              ${esc(ui.teachers.showingMiddle)}
              <strong class="tabular-nums">${data.teacherProfiles.length}</strong>
              ${esc(ui.teachers.showingSuffix)}
            </span>
            <button type="button" data-teacher-clear class="hidden font-medium text-[#1D4ED8] hover:underline dark:text-amber-400">
              ${esc(ui.teachers.clearFilters)}
            </button>
          </div>
        </div>

        <div data-teacher-grid class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${renderTeacherCards(data.teacherProfiles, ui)}
        </div>
      </div>
    </section>

    <div data-teacher-modal-root></div>
  </div>`;
}

function renderTeacherCards(teachers, ui) {
  if (!teachers.length) {
    return `<div class="col-span-full rounded-xl border border-slate-200 bg-slate-50 p-10 text-center dark:border-slate-800 dark:bg-slate-900">
      <p class="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">${esc(ui.teachers.emptyTitle)}</p>
      <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">${esc(ui.teachers.emptyBody)}</p>
    </div>`;
  }

  return teachers
    .map(
      (teacher, index) => `<div data-reveal="fade" data-reveal-delay="${(index % 3) * 70}" class="h-full is-visible">
        <article class="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
          ${renderTeacherAvatarPlaceholder({
            initials: teacher.initials,
            department: ui.teachers.departments[teacher.department],
            ui,
          })}
          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <p class="text-xs font-medium text-slate-500 dark:text-slate-400">${esc(teacher.designation)}</p>
              <h2 class="mt-1 font-serif text-xl font-bold text-[#0B1F3A] dark:text-white">${esc(teacher.namePlaceholder)}</h2>
              <p class="mt-2 text-xs font-medium text-[#1D4ED8] dark:text-amber-400">${esc(teacher.subjectFocus)}</p>
              <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${esc(teacher.introduction)}</p>
            </div>
            <div class="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <button type="button" data-teacher-open="${esc(teacher.id)}" class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#1D4ED8] dark:text-amber-400">
                ${icon('book-open', 'h-3.5 w-3.5')}
                <span>${esc(ui.teachers.viewProfileDetails)}</span>
              </button>
            </div>
          </div>
        </article>
      </div>`
    )
    .join('');
}

export function mount(root, state) {
  const { data, ui } = state;
  bindFlexAccordions(root);
  bindHorizontalShowcases(root);

  const searchInput = root.querySelector('[data-teacher-search]');
  const filterButtons = Array.from(root.querySelectorAll('[data-dept-filter]'));
  const grid = root.querySelector('[data-teacher-grid]');
  const countEl = root.querySelector('[data-teacher-count]');
  const clearBtn = root.querySelector('[data-teacher-clear]');
  const modalRoot = root.querySelector('[data-teacher-modal-root]');

  let selectedDepartment = 'All';
  let searchQuery = '';
  let keydownHandler = null;

  const closeModal = () => {
    if (modalRoot) modalRoot.innerHTML = '';
    document.body.style.overflow = '';
    if (keydownHandler) {
      window.removeEventListener('keydown', keydownHandler);
      keydownHandler = null;
    }
  };

  const openModal = (teacherId) => {
    const teacher = data.teacherProfiles.find((t) => t.id === teacherId);
    if (!teacher || !modalRoot) return;
    closeModal();
    document.body.style.overflow = 'hidden';

    modalRoot.innerHTML = `<div
      data-modal-backdrop
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-modal-title"
      class="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-black/60 p-4 backdrop-blur-xs"
    >
      <div class="lightbox-reveal-enter w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div class="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <span class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.teachers.departments[teacher.department])}</span>
          <button type="button" data-modal-close aria-label="${esc(ui.teachers.closeDialogAria)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
            ${icon('x', 'h-4 w-4')}
          </button>
        </div>
        <div class="p-6">
          <h3 id="teacher-modal-title" class="font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">${esc(teacher.namePlaceholder)}</h3>
          <p class="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">${esc(teacher.designation)}</p>
          <dl class="mt-5 space-y-3 border-t border-slate-200 pt-5 text-sm dark:border-slate-800">
            <div>
              <dt class="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">${esc(ui.teachers.subjectFocusLabel)}</dt>
              <dd class="mt-0.5 font-medium text-slate-800 dark:text-slate-200">${esc(teacher.subjectFocus)}</dd>
            </div>
            <div>
              <dt class="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">${esc(ui.teachers.qualificationsLabel)}</dt>
              <dd class="mt-0.5 text-slate-700 dark:text-slate-300">${esc(teacher.qualificationPlaceholder)}</dd>
            </div>
            <div>
              <dt class="text-xs font-medium text-slate-500 uppercase dark:text-slate-400">${esc(ui.teachers.roleOverviewLabel)}</dt>
              <dd class="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">${esc(teacher.introduction)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>`;

    modalRoot.querySelector('[data-modal-close]')?.addEventListener('click', closeModal);
    modalRoot.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-modal-backdrop')) closeModal();
    });

    keydownHandler = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', keydownHandler);
  };

  const applyFilters = () => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = data.teacherProfiles.filter((teacher) => {
      const matchesDept = selectedDepartment === 'All' || teacher.department === selectedDepartment;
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

    if (grid) {
      grid.innerHTML = renderTeacherCards(filtered, ui);
      grid.querySelectorAll('[data-teacher-open]').forEach((btn) => {
        btn.addEventListener('click', () => openModal(btn.getAttribute('data-teacher-open')));
      });
    }
    if (countEl) countEl.textContent = String(filtered.length);
    if (clearBtn) {
      clearBtn.classList.toggle('hidden', !(searchQuery || selectedDepartment !== 'All'));
    }

    filterButtons.forEach((btn) => {
      const active = btn.getAttribute('data-dept-filter') === selectedDepartment;
      btn.classList.toggle('bg-[#0B1F3A]', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('dark:bg-amber-500', active);
      btn.classList.toggle('dark:text-slate-950', active);
      btn.classList.toggle('bg-white', !active);
      btn.classList.toggle('text-slate-600', !active);
      btn.classList.toggle('hover:bg-slate-100', !active);
      btn.classList.toggle('dark:bg-slate-800', !active);
      btn.classList.toggle('dark:text-slate-300', !active);
    });
  };

  grid?.querySelectorAll('[data-teacher-open]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-teacher-open')));
  });

  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value || '';
    applyFilters();
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedDepartment = btn.getAttribute('data-dept-filter') || 'All';
      applyFilters();
    });
  });

  clearBtn?.addEventListener('click', () => {
    searchQuery = '';
    selectedDepartment = 'All';
    if (searchInput) searchInput.value = '';
    applyFilters();
  });

  return closeModal;
}
