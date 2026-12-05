import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const SCHOOL_LOGO_SRC =
  '/assets/aistudio/file_00000000573882089da9cac4151a5f82_07b0e54f.png';

interface SchoolCrestProps {
  className?: string;
  size?: number;
}

export const SchoolCrest: React.FC<SchoolCrestProps> = ({ className = '', size = 38 }) => {
  const { ui } = useLanguage();

  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-slate-200/80 dark:ring-slate-700/80 ${className}`}
    >
      <img
        src={SCHOOL_LOGO_SRC}
        alt={ui.header.logoAlt}
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        className="h-full w-full scale-[1.06] object-cover"
      />
    </span>
  );
};
