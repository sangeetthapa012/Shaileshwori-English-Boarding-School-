import React from 'react';
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PageId } from '../data/schoolData';
import { SchoolCrest } from './SchoolCrest';

interface FooterProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { data, ui } = useLanguage();
  const year = new Date().getFullYear();

  const quickLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: ui.nav.home },
    { id: 'about', label: ui.nav.about },
    { id: 'academics', label: ui.nav.academics },
    { id: 'teachers', label: ui.nav.teachers },
    { id: 'facilities', label: ui.nav.facilities },
    { id: 'events', label: ui.nav.events },
    { id: 'gallery', label: ui.nav.gallery },
    { id: 'contact', label: ui.nav.contact },
  ];

  return (
    <footer className="border-t border-slate-200 bg-[#061326] text-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* School Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <SchoolCrest size={42} />
              <div>
                <h2 className="font-serif text-lg font-bold text-white">{data.schoolInfo.name}</h2>
                <p className="text-xs text-amber-400">{data.schoolInfo.locationShort}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {data.schoolInfo.heroDescription}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#facebook-placeholder"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label={ui.footer.facebookAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-amber-400 hover:text-amber-400"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#instagram-placeholder"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label={ui.footer.instagramAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-amber-400 hover:text-amber-400"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#youtube-placeholder"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label={ui.footer.youtubeAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-amber-400 hover:text-amber-400"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-amber-400 uppercase">
              {ui.footer.quickNav}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-left text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-amber-400 uppercase">
              {ui.footer.schoolAndContact}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{data.schoolInfo.locationFull}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{data.schoolInfo.phonePlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{data.schoolInfo.emailPlaceholder}</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-slate-400">{data.schoolInfo.officeHours}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {year} {data.schoolInfo.name}. {ui.footer.copyrightSuffix}
          </p>
          <p>{ui.footer.locationLine}</p>
        </div>
      </div>
    </footer>
  );
};
