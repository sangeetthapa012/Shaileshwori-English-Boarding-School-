/**
 * Contact Page (mirrors src/pages/ContactPage.tsx)
 * Preserves school info card, interactive Dhangadhi map, validated mailto inquiry form, and FAQ accordion.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { bindFaqAccordions, renderFaqAccordion } from '../components/faqAccordion.js';
import { bindDhangadhiMap, renderDhangadhiMap } from '../components/map.js';
import { renderPageHeader } from '../components/pageHeader.js';

export function render(state) {
  const { data, ui } = state;

  return `<div>
    ${renderPageHeader({
      kicker: ui.contactPage.kicker,
      title: ui.contactPage.title,
      subtitle: `${ui.contactPage.subtitlePrefix}${data.schoolInfo.locationFull}${ui.contactPage.subtitleSuffix}`,
      currentLabel: ui.contactPage.currentLabel,
      ui,
    })}

    <section class="bg-white py-14 sm:py-16 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-12">
          <div data-reveal="fade" class="space-y-6 lg:col-span-5">
            <div class="rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h2 class="font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">${esc(data.schoolInfo.name)}</h2>
              <p class="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">${esc(ui.contactPage.cardSubtitle)}</p>

              <dl class="mt-6 space-y-4 text-sm">
                <div class="flex items-start gap-3">
                  ${icon('map-pin', 'mt-0.5 h-5 w-5 shrink-0 text-[#D97706] dark:text-amber-400')}
                  <div>
                    <dt class="font-semibold text-[#0B1F3A] dark:text-white">${esc(ui.contactPage.locationLabel)}</dt>
                    <dd class="mt-0.5 text-slate-600 dark:text-slate-300">${esc(data.schoolInfo.locationFull)}</dd>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  ${icon('phone', 'mt-0.5 h-5 w-5 shrink-0 text-[#D97706] dark:text-amber-400')}
                  <div>
                    <dt class="font-semibold text-[#0B1F3A] dark:text-white">${esc(ui.contactPage.phoneLabel)}</dt>
                    <dd class="mt-0.5 text-slate-600 dark:text-slate-300">${esc(data.schoolInfo.phonePlaceholder)}</dd>
                    <dd class="text-slate-600 dark:text-slate-300">${esc(data.schoolInfo.secondaryPhonePlaceholder)}</dd>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  ${icon('mail', 'mt-0.5 h-5 w-5 shrink-0 text-[#D97706] dark:text-amber-400')}
                  <div>
                    <dt class="font-semibold text-[#0B1F3A] dark:text-white">${esc(ui.contactPage.emailLabel)}</dt>
                    <dd class="mt-0.5 text-slate-600 dark:text-slate-300">${esc(data.schoolInfo.emailPlaceholder)}</dd>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  ${icon('clock', 'mt-0.5 h-5 w-5 shrink-0 text-[#D97706] dark:text-amber-400')}
                  <div>
                    <dt class="font-semibold text-[#0B1F3A] dark:text-white">${esc(ui.contactPage.hoursLabel)}</dt>
                    <dd class="mt-0.5 text-slate-600 dark:text-slate-300">${esc(data.schoolInfo.officeHours)}</dd>
                  </div>
                </div>
              </dl>

              <div class="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                <p class="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">${esc(ui.contactPage.connectWithUs)}</p>
                <div class="mt-3 flex flex-wrap items-center gap-2.5">
                  <a
                    href="https://www.facebook.com/share/1A3WHCk4VC/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="${esc(ui.footer.facebookAria)}"
                    class="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    ${icon('facebook', 'h-4 w-4 text-[#1D4ED8] dark:text-amber-400')}
                    <span>Facebook</span>
                  </a>
                  <a
                    href="mailto:${esc(data.schoolInfo.emailPlaceholder)}"
                    aria-label="${esc(ui.footer.mailAria)}"
                    class="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    ${icon('mail', 'h-4 w-4 text-[#1D4ED8] dark:text-amber-400')}
                    <span>${esc(ui.contactPage.emailLabel)}</span>
                  </a>
                </div>
              </div>
            </div>

            ${renderDhangadhiMap(data, ui)}
          </div>

          <div data-reveal="fade" data-reveal-delay="100" class="lg:col-span-7">
            <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <div class="border-b border-slate-200 pb-5 dark:border-slate-800">
                <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.contactPage.formKicker)}</p>
                <h2 class="mt-1.5 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.contactPage.formTitle)}</h2>
                <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">${esc(ui.contactPage.formNote)}</p>
              </div>

              <div data-contact-panel>
                ${renderFormHtml(ui)}
              </div>
            </div>

            <div class="mt-8">
              <h3 class="mb-4 font-serif text-xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.contactPage.faqSectionTitle)}</h3>
              ${renderFaqAccordion(data, 'contact-faq')}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>`;
}

function renderFormHtml(ui, values = {}, errors = {}) {
  return `<form data-contact-form novalidate class="panel-reveal-enter mt-6 space-y-5">
    <div class="grid gap-5 sm:grid-cols-2">
      <div>
        <label for="contact-name" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">${esc(ui.contactPage.fullNameLabel)}</label>
        <input id="contact-name" name="fullName" type="text" value="${esc(values.fullName || '')}" placeholder="${esc(ui.contactPage.fullNamePlaceholder)}" class="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
        ${errors.fullName ? `<p class="mt-1 text-xs font-medium text-red-600 dark:text-red-400">${esc(ui.contactPage.fullNameError)}</p>` : ''}
      </div>
      <div>
        <label for="contact-phone" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">${esc(ui.contactPage.phoneFieldLabel)}</label>
        <input id="contact-phone" name="phone" type="tel" value="${esc(values.phone || '')}" placeholder="${esc(ui.contactPage.phonePlaceholder)}" class="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
        ${errors.phone ? `<p class="mt-1 text-xs font-medium text-red-600 dark:text-red-400">${esc(ui.contactPage.phoneError)}</p>` : ''}
      </div>
    </div>

    <div class="grid gap-5 sm:grid-cols-2">
      <div>
        <label for="contact-email" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">${esc(ui.contactPage.emailFieldLabel)}</label>
        <input id="contact-email" name="email" type="email" value="${esc(values.email || '')}" placeholder="${esc(ui.contactPage.emailPlaceholder)}" class="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
        ${errors.email ? `<p class="mt-1 text-xs font-medium text-red-600 dark:text-red-400">${esc(ui.contactPage.emailError)}</p>` : ''}
      </div>
      <div>
        <label for="contact-subject" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">${esc(ui.contactPage.topicLabel)}</label>
        <select id="contact-subject" name="subject" class="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
          ${['general', 'admission', 'visit', 'academics']
            .map(
              (topic) => `<option value="${topic}" ${(values.subject || 'general') === topic ? 'selected' : ''}>${esc(ui.contactPage.topics[topic])}</option>`
            )
            .join('')}
        </select>
      </div>
    </div>

    <div>
      <label for="contact-message" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">${esc(ui.contactPage.messageLabel)}</label>
      <textarea id="contact-message" name="message" rows="5" placeholder="${esc(ui.contactPage.messagePlaceholder)}" class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">${esc(values.message || '')}</textarea>
      ${errors.message ? `<p class="mt-1 text-xs font-medium text-red-600 dark:text-red-400">${esc(ui.contactPage.messageError)}</p>` : ''}
    </div>

    <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
      <p class="text-xs text-slate-500 dark:text-slate-400">${esc(ui.contactPage.requiredNote)}</p>
      <button type="submit" class="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8] active:scale-[0.97] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400">
        ${icon('send', 'h-4 w-4')}
        <span>${esc(ui.contactPage.submitButton)}</span>
      </button>
    </div>
  </form>`;
}

function buildMailtoUrl(values, ui) {
  const topicText = ui.contactPage.topics[values.subject] || ui.contactPage.topics.general;
  const emailSubject = `${topicText} - ${values.fullName.trim()}`;
  const lines = [
    `Name: ${values.fullName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    values.email.trim() ? `Email: ${values.email.trim()}` : null,
    `Inquiry Topic: ${topicText}`,
    '',
    'Message:',
    values.message.trim(),
  ].filter((l) => l !== null);
  return `mailto:sebs524215@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export function mount(root, state) {
  const { ui } = state;
  bindDhangadhiMap(root);
  bindFaqAccordions(root);

  const panel = root.querySelector('[data-contact-panel]');
  if (!panel) return;

  const bindForm = () => {
    const form = panel.querySelector('[data-contact-form]');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const values = {
        fullName: form.fullName?.value || '',
        phone: form.phone?.value || '',
        email: form.email?.value || '',
        subject: form.subject?.value || 'general',
        message: form.message?.value || '',
      };

      const errors = {};
      if (!values.fullName.trim() || values.fullName.trim().length < 2) errors.fullName = true;
      const cleanPhone = values.phone.trim();
      const digitCount = (cleanPhone.match(/[0-9०-९]/g) || []).length;
      if (!cleanPhone || digitCount < 7 || digitCount > 15) errors.phone = true;
      if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
        errors.email = true;
      }
      if (!values.message.trim() || values.message.trim().length < 10) errors.message = true;

      if (Object.keys(errors).length > 0) {
        panel.innerHTML = renderFormHtml(ui, values, errors);
        bindForm();
        return;
      }

      const mailtoUrl = buildMailtoUrl(values, ui);
      panel.innerHTML = `<div class="panel-reveal-enter mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900/60 dark:bg-emerald-950/40">
        <div class="flex items-start gap-3">
          ${icon('check-circle-2', 'mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400')}
          <div>
            <h3 class="font-serif text-lg font-bold text-emerald-900 dark:text-emerald-200">${esc(ui.contactPage.validatedTitle)}</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-emerald-800 dark:text-emerald-300">
              ${esc(ui.contactPage.validatedPrefix)} <strong>${esc(values.fullName.trim())}</strong>.
              ${esc(ui.contactPage.validatedMiddle)} <strong>${esc(ui.contactPage.topics[values.subject])}</strong>
              ${esc(ui.contactPage.validatedSuffix)}
            </p>
            <div class="mt-4 flex flex-wrap items-center gap-3">
              <a href="${esc(mailtoUrl)}" class="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400">
                ${icon('mail', 'h-3.5 w-3.5')}
                <span>${esc(ui.contactPage.sendEmailNow)}</span>
              </a>
              <button type="button" data-contact-reset class="inline-flex min-h-[40px] items-center rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-200 dark:hover:bg-slate-800">
                ${esc(ui.contactPage.resetForm)}
              </button>
            </div>
          </div>
        </div>
      </div>`;

      panel.querySelector('[data-contact-reset]')?.addEventListener('click', () => {
        panel.innerHTML = renderFormHtml(ui);
        bindForm();
      });

      const link = document.createElement('a');
      link.href = mailtoUrl;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  bindForm();
}
