import React, { useState } from 'react';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const GOOGLE_MAPS_SEARCH_URL =
  'https://www.google.com/maps/search/?api=1&query=Shaileshwori+English+Boarding+School+Dhangadhi-5+Kailali+Nepal';

const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Shaileshwori%20English%20Boarding%20School,%20Dhangadhi-5,%20Kailali,%20Nepal&t=&z=16&ie=UTF8&iwloc=&output=embed';

export const DhangadhiMap: React.FC = () => {
  const { data, ui } = useLanguage();
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] dark:text-white">
          <MapPin className="h-4 w-4 text-[#D97706] dark:text-amber-400" aria-hidden="true" />
          <span>{ui.map.guideTitle}</span>
        </div>
        <a
          href={GOOGLE_MAPS_SEARCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-amber-400"
        >
          <span>{ui.map.openGoogleMaps}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Interactive Embedded Map Centered on School Search Query */}
      <div className="relative h-72 w-full bg-slate-100 sm:h-80 dark:bg-slate-950">
        {!mapLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
            <MapPin className="h-6 w-6 text-[#0B1F3A] dark:text-amber-400" aria-hidden="true" />
            <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
              {data.schoolInfo.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {data.schoolInfo.locationFull}
            </p>
          </div>
        )}
        <iframe
          title={ui.map.iframeTitle}
          src={GOOGLE_MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setMapLoaded(true)}
          className="relative z-10 h-full w-full border-0"
          allowFullScreen
        />
      </div>

      {/* Verified Address & Directions Bar */}
      <div className="border-t border-slate-200 p-5 dark:border-slate-800">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-base font-bold text-[#0B1F3A] dark:text-white">
              {data.schoolInfo.name}
            </p>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
              {ui.map.addressLine}
            </p>
          </div>

          <a
            href={GOOGLE_MAPS_SEARCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>{ui.map.getDirections}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
