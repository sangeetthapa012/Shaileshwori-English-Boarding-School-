import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PageId } from '../data/schoolData';

interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle: string;
  currentLabel: string;
  onNavigate: (page: PageId) => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  kicker,
  title,
  subtitle,
  currentLabel,
  onNavigate,
}) => {
  const { ui } = useLanguage();

  return (
    <section className="border-b border-slate-200 bg-[#0B1F3A] py-14 text-white sm:py-16 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label={ui.breadcrumb.ariaLabel}
          className="mb-4 flex items-center gap-1.5 text-xs text-slate-300"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="transition-colors hover:text-amber-400"
          >
            {ui.breadcrumb.home}
          </button>
          <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          <span className="font-medium text-amber-400">{currentLabel}</span>
        </nav>

        <p className="text-xs font-semibold tracking-wider text-amber-400 uppercase">{kicker}</p>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
};
