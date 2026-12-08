import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { Language, useLanguage } from '../contexts/LanguageContext';
import { PageId } from '../data/schoolData';
import { SchoolCrest } from './SchoolCrest';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, sectionId?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const LANGUAGE_OPTIONS: { code: Language; flag: string; label: string; shortLabel: string }[] = [
  { code: 'en', flag: '🇬🇧', label: 'English', shortLabel: 'EN' },
  { code: 'ne', flag: '🇳🇵', label: 'नेपाली', shortLabel: 'ने' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  isDark,
  onToggleTheme,
}) => {
  const { language, setLanguage, data, ui } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'about' | 'academics' | 'language' | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (page: PageId, sectionId?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setOpenDropdown(null);
  };

  const currentLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  const navLinkClass = (active: boolean) =>
    `relative inline-flex items-center gap-1 py-1.5 text-[12.5px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
      active
        ? 'text-[#0B1F3A] dark:text-amber-400'
        : 'text-slate-600 hover:text-[#0B1F3A] dark:text-slate-300 dark:hover:text-white'
    }`;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/95"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Lockup */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex min-w-0 items-center gap-2.5 text-left focus-visible:rounded-md"
        >
          <SchoolCrest size={36} className="shrink-0" />
          <span className="truncate font-serif text-sm font-bold tracking-tight text-[#0B1F3A] sm:text-base xl:text-lg dark:text-white">
            {data.schoolInfo.name}
          </span>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav
          aria-label={ui.header.primaryNavAria}
          className="hidden items-center gap-3 lg:flex xl:gap-5"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={navLinkClass(currentPage === 'home')}
          >
            <span>{ui.nav.home}</span>
            {currentPage === 'home' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D97706] dark:bg-amber-400" />
            )}
          </button>

          {/* About Us with Dropdown */}
          <div
            className="relative"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setOpenDropdown('about');
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setOpenDropdown(null);
            }}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'about'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'about' ? null : 'about'))
              }
              className={navLinkClass(currentPage === 'about')}
            >
              <span>{ui.nav.about}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {currentPage === 'about' && (
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D97706] dark:bg-amber-400" />
              )}
            </button>

            {openDropdown === 'about' && (
              <div className="panel-reveal-enter absolute top-full left-0 w-60 pt-2">
                <div className="rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('about')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {ui.navDropdown.aboutOverview}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('about', 'mission-vision')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {ui.navDropdown.missionVision}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('about', 'principal-message')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {ui.navDropdown.principalMessage}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('about', 'core-values')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {ui.navDropdown.philosophyValues}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Academics with Dropdown */}
          <div
            className="relative"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setOpenDropdown('academics');
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setOpenDropdown(null);
            }}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'academics'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'academics' ? null : 'academics'))
              }
              className={navLinkClass(currentPage === 'academics')}
            >
              <span>{ui.nav.academics}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'academics' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {currentPage === 'academics' && (
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D97706] dark:bg-amber-400" />
              )}
            </button>

            {openDropdown === 'academics' && (
              <div className="panel-reveal-enter absolute top-full left-0 w-60 pt-2">
                <div className="rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('academics')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {ui.navDropdown.academicPrograms}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('academics', 'subjects-curriculum')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {ui.navDropdown.subjectsCurriculum}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('academics', 'teaching-methodology')}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {ui.navDropdown.teachingMethodology}
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('teachers')}
            className={navLinkClass(currentPage === 'teachers')}
          >
            <span>{ui.nav.teachers}</span>
            {currentPage === 'teachers' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D97706] dark:bg-amber-400" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('facilities')}
            className={navLinkClass(currentPage === 'facilities')}
          >
            <span>{ui.nav.facilities}</span>
            {currentPage === 'facilities' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D97706] dark:bg-amber-400" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('events')}
            className={navLinkClass(currentPage === 'events')}
          >
            <span>{ui.nav.events}</span>
            {currentPage === 'events' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D97706] dark:bg-amber-400" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('gallery')}
            className={navLinkClass(currentPage === 'gallery')}
          >
            <span>{ui.nav.gallery}</span>
            {currentPage === 'gallery' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D97706] dark:bg-amber-400" />
            )}
          </button>
        </nav>

        {/* Zone 3: Language Selector + Theme Toggle + Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Bilingual Language Dropdown Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'language' ? null : 'language'))
              }
              aria-label={ui.header.languageSelectorAria}
              aria-expanded={openDropdown === 'language'}
              aria-haspopup="menu"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/90 px-2.5 text-xs font-semibold whitespace-nowrap text-[#0B1F3A] transition-colors hover:border-[#1D4ED8]/40 hover:bg-slate-100 sm:px-3 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-amber-400/50 dark:hover:bg-slate-800"
            >
              <span aria-hidden="true" className="text-sm leading-none">
                {currentLangOption.flag}
              </span>
              <span className="sm:hidden">{currentLangOption.shortLabel}</span>
              <span className="hidden sm:inline">{currentLangOption.label}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-150 dark:text-slate-400 ${
                  openDropdown === 'language' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'language' && (
              <div
                role="menu"
                aria-label={ui.header.languageSelectorAria}
                className="panel-reveal-enter absolute top-full right-0 z-50 mt-2 w-44 rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >
                {LANGUAGE_OPTIONS.map((option) => {
                  const selected = language === option.code;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => handleLanguageSelect(option.code)}
                      className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm font-semibold transition-colors ${
                        selected
                          ? 'bg-[#0B1F3A] text-white dark:bg-amber-500 dark:text-slate-950'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-base leading-none">
                          {option.flag}
                        </span>
                        <span>{option.label}</span>
                      </span>
                      {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? ui.header.switchToLight : ui.header.switchToDark}
            title={isDark ? ui.header.lightMode : ui.header.darkMode}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`hidden lg:inline-flex items-center justify-center rounded-lg px-3.5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
              currentPage === 'contact'
                ? 'bg-[#D97706] text-white'
                : 'bg-[#0B1F3A] text-white hover:bg-[#1D4ED8] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400'
            }`}
          >
            {ui.nav.contact}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? ui.header.closeMenu : ui.header.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="panel-reveal-enter max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-slate-950">
          {/* Quick Mobile Language Switcher */}
          <div
            role="group"
            aria-label={ui.header.languageSelectorAria}
            className="mb-3 grid grid-cols-2 gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-900"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const selected = language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleLanguageSelect(option.code)}
                  className={`flex min-h-[40px] items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                    selected
                      ? 'bg-[#0B1F3A] text-white shadow-xs dark:bg-amber-500 dark:text-slate-950'
                      : 'text-slate-700 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <span aria-hidden="true">{option.flag}</span>
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          <nav aria-label={ui.header.mobileNavAria} className="flex flex-col gap-1">
            {(
              [
                { id: 'home', label: ui.nav.home },
                { id: 'about', label: ui.nav.about },
                { id: 'academics', label: ui.nav.academics },
                { id: 'teachers', label: ui.nav.teachers },
                { id: 'facilities', label: ui.nav.facilities },
                { id: 'events', label: ui.nav.events },
                { id: 'gallery', label: ui.nav.gallery },
                { id: 'contact', label: ui.nav.contact },
              ] as { id: PageId; label: string }[]
            ).map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#0B1F3A] text-white dark:bg-amber-500 dark:text-slate-950'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="text-xs font-semibold opacity-90">{ui.header.current}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
