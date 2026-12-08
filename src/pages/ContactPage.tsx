import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Facebook,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PageId } from '../data/schoolData';
import { DhangadhiMap } from '../components/DhangadhiMap';
import { FaqAccordion } from '../components/FaqAccordion';
import { PageHeader } from '../components/PageHeader';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

type TopicKey = 'general' | 'admission' | 'visit' | 'academics';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  subject: TopicKey;
  message: string;
}

interface FormErrors {
  fullName?: boolean;
  phone?: boolean;
  email?: boolean;
  message?: boolean;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const { data, ui } = useLanguage();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    subject: 'general',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = true;
    }
    const cleanPhone = form.phone.trim();
    const digitCount = (cleanPhone.match(/[0-9०-९]/g) || []).length;
    if (!cleanPhone || digitCount < 7 || digitCount > 15) {
      nextErrors.phone = true;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = true;
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = true;
    }
    return nextErrors;
  };

  const buildMailtoUrl = (): string => {
    const topicText = ui.contactPage.topics[form.subject];
    const emailSubject = `${topicText} - ${form.fullName.trim()}`;
    const emailLines = [
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Inquiry Topic: ${topicText}`,
      '',
      'Message:',
      form.message.trim(),
    ].filter((line): line is string => line !== null);

    return `mailto:sebs524215@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailLines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      const mailtoUrl = buildMailtoUrl();
      const link = document.createElement('a');
      link.href = mailtoUrl;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      phone: '',
      email: '',
      subject: 'general',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div>
      <PageHeader
        kicker={ui.contactPage.kicker}
        title={ui.contactPage.title}
        subtitle={`${ui.contactPage.subtitlePrefix}${data.schoolInfo.locationFull}${ui.contactPage.subtitleSuffix}`}
        currentLabel={ui.contactPage.currentLabel}
        onNavigate={onNavigate}
      />

      <section className="bg-white py-14 sm:py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Contact Info & Interactive Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                  {data.schoolInfo.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {ui.contactPage.cardSubtitle}
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706] dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#0B1F3A] dark:text-white">
                        {ui.contactPage.locationLabel}
                      </dt>
                      <dd className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {data.schoolInfo.locationFull}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706] dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#0B1F3A] dark:text-white">
                        {ui.contactPage.phoneLabel}
                      </dt>
                      <dd className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {data.schoolInfo.phonePlaceholder}
                      </dd>
                      <dd className="text-slate-600 dark:text-slate-300">
                        {data.schoolInfo.secondaryPhonePlaceholder}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706] dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#0B1F3A] dark:text-white">
                        {ui.contactPage.emailLabel}
                      </dt>
                      <dd className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {data.schoolInfo.emailPlaceholder}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706] dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#0B1F3A] dark:text-white">
                        {ui.contactPage.hoursLabel}
                      </dt>
                      <dd className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {data.schoolInfo.officeHours}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {ui.contactPage.connectWithUs}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <a
                      href="https://www.facebook.com/share/1A3WHCk4VC/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={ui.footer.facebookAria}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <Facebook className="h-4 w-4 text-[#1D4ED8] dark:text-amber-400" />
                      <span>Facebook</span>
                    </a>
                    <a
                      href={`mailto:${data.schoolInfo.emailPlaceholder}`}
                      aria-label={ui.footer.mailAria}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <Mail className="h-4 w-4 text-[#1D4ED8] dark:text-amber-400" />
                      <span>{ui.contactPage.emailLabel}</span>
                    </a>
                  </div>
                </div>
              </div>

              <DhangadhiMap />
            </div>

            {/* Right Column: Frontend Demonstration Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
                <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
                  <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                    {ui.contactPage.formKicker}
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                    {ui.contactPage.formTitle}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {ui.contactPage.formNote}
                  </p>
                </div>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900/60 dark:bg-emerald-950/40">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-serif text-lg font-bold text-emerald-900 dark:text-emerald-200">
                          {ui.contactPage.validatedTitle}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-emerald-800 dark:text-emerald-300">
                          {ui.contactPage.validatedPrefix} <strong>{form.fullName}</strong>.{' '}
                          {ui.contactPage.validatedMiddle}{' '}
                          <strong>{ui.contactPage.topics[form.subject]}</strong>{' '}
                          {ui.contactPage.validatedSuffix}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <a
                            href={buildMailtoUrl()}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{ui.contactPage.sendEmailNow}</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex min-h-[40px] items-center rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-200 dark:hover:bg-slate-800"
                          >
                            {ui.contactPage.resetForm}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {ui.contactPage.fullNameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder={ui.contactPage.fullNamePlaceholder}
                          className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                            {ui.contactPage.fullNameError}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {ui.contactPage.phoneFieldLabel}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder={ui.contactPage.phonePlaceholder}
                          className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                            {ui.contactPage.phoneError}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {ui.contactPage.emailFieldLabel}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder={ui.contactPage.emailPlaceholder}
                          className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                            {ui.contactPage.emailError}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {ui.contactPage.topicLabel}
                        </label>
                        <select
                          id="contact-subject"
                          value={form.subject}
                          onChange={(e) =>
                            setForm({ ...form, subject: e.target.value as TopicKey })
                          }
                          className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        >
                          <option value="general">{ui.contactPage.topics.general}</option>
                          <option value="admission">{ui.contactPage.topics.admission}</option>
                          <option value="visit">{ui.contactPage.topics.visit}</option>
                          <option value="academics">{ui.contactPage.topics.academics}</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        {ui.contactPage.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder={ui.contactPage.messagePlaceholder}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                          {ui.contactPage.messageError}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {ui.contactPage.requiredNote}
                      </p>
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>{ui.contactPage.submitButton}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              <div className="mt-8">
                <h3 className="mb-4 font-serif text-xl font-bold text-[#0B1F3A] dark:text-white">
                  {ui.contactPage.faqSectionTitle}
                </h3>
                <FaqAccordion />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
