import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const FaqAccordion: React.FC = () => {
  const { data } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(data.faqs[0]?.id ?? null);

  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
      {data.faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 sm:px-6 dark:hover:bg-slate-800/50"
            >
              <span className="text-sm font-semibold text-[#0B1F3A] sm:text-base dark:text-white">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400 ${
                  isOpen ? 'rotate-180 text-[#1D4ED8] dark:text-amber-400' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="panel-reveal-enter px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 dark:text-slate-300">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
