import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { EditorialImage } from './EditorialImage';
import { SchoolCrest } from './SchoolCrest';

export const PrincipalPortraitPlaceholder: React.FC = () => {
  const { data, ui } = useLanguage();

  return (
    <div className="relative flex w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <EditorialImage
          src={data.principalMessage.photoUrl}
          alt={`${data.principalMessage.namePlaceholder} · ${ui.visuals.principalRoleShort}, ${data.schoolInfo.name}`}
          loading="eager"
          fetchPriority="high"
          containerClassName="h-full w-full"
          className="h-full w-full object-cover object-top"
          fallbackLabel={`${data.principalMessage.namePlaceholder} · ${ui.visuals.principalRoleShort}`}
        />
        <div className="absolute right-3 bottom-3 rounded-full border border-slate-200 bg-white p-0.5 shadow-sm dark:border-slate-700">
          <SchoolCrest size={34} />
        </div>
      </div>

      <div className="border-t border-slate-200 px-4 py-3 text-center dark:border-slate-800">
        <p className="font-serif text-sm font-bold text-[#0B1F3A] dark:text-white">
          {data.principalMessage.namePlaceholder}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
          {data.schoolInfo.name}
        </p>
      </div>
    </div>
  );
};

export const TeacherAvatarPlaceholder: React.FC<{ initials: string; department: string }> = ({
  initials,
  department,
}) => {
  const { ui } = useLanguage();

  return (
    <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#122e54] to-[#1E3A8A] p-6 text-white">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, #EAB308 1px, transparent 1px), radial-gradient(circle at 80% 75%, #ffffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-400/70 bg-white/10 font-serif text-2xl font-semibold tracking-tight text-white backdrop-blur-xs">
        {initials}
      </div>
      <p className="relative mt-3 text-[11px] font-medium tracking-wider text-amber-200/90 uppercase">
        {department}
      </p>
      <p className="relative mt-0.5 text-[11px] text-slate-300">{ui.visuals.facultyPhotoPlaceholder}</p>
    </div>
  );
};

export const FacilityVisualGraphic: React.FC<{ type: 'sanitation' | 'excursion' }> = ({ type }) => {
  const { ui } = useLanguage();

  if (type === 'sanitation') {
    return (
      <div className="relative flex h-full min-h-[220px] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-sky-50 via-slate-50 to-blue-100 p-6 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950">
        <div className="flex items-center justify-between text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          <span>{ui.visuals.hygieneStandard}</span>
          <span>{ui.visuals.waterSanitation}</span>
        </div>
        <div className="my-4 flex items-center justify-center">
          <svg
            viewBox="0 0 180 110"
            className="h-28 w-44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect
              x="16"
              y="22"
              width="148"
              height="68"
              rx="10"
              className="fill-white stroke-blue-200 dark:fill-slate-800 dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <path
              d="M64 36C64 36 50 53 50 62C50 69.732 56.268 76 64 76C71.732 76 78 69.732 78 62C78 53 64 36 64 36Z"
              className="fill-blue-600/15 stroke-blue-700 dark:fill-blue-400/20 dark:stroke-blue-400"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M59 63C59 66.5 61.5 69 64.5 69"
              className="stroke-blue-600 dark:stroke-blue-300"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M96 46H142M96 57H134M96 68H126"
              className="stroke-slate-300 dark:stroke-slate-600"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="136" cy="36" r="4" className="fill-amber-500" />
          </svg>
        </div>
        <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {ui.visuals.hygieneCaption}
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[220px] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#122e54] to-[#1E3A8A] p-6 text-white">
      <div className="flex items-center justify-between text-[11px] font-medium tracking-wider text-amber-200/90 uppercase">
        <span>{ui.visuals.fieldLearning}</span>
        <span>{ui.visuals.kailaliSudurpashchim}</span>
      </div>
      <div className="my-4 flex items-center justify-center">
        <svg
          viewBox="0 0 200 110"
          className="h-28 w-48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M15 86L55 38L84 68L114 32L152 72L185 48V86H15Z"
            className="fill-white/15 stroke-amber-300"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="156" cy="24" r="9" className="fill-amber-400/90" />
          <path
            d="M20 94H180"
            className="stroke-white/40"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <p className="text-xs font-medium text-slate-200">
        {ui.visuals.excursionCaption}
      </p>
    </div>
  );
};
