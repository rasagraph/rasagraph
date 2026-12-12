import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { STUDIO_INFO } from '../data/portfolioData';
import { UI_COPY } from '../i18n/translations';
import {
  EnquirySubmission,
  Language,
  PageRoute,
  ShootTypeOption,
} from '../types/portfolio';

interface EnquiryViewProps {
  lang: Language;
  initialShootType?: ShootTypeOption;
  onNavigate: (page: PageRoute) => void;
}

const LOCATION_PRESETS = [
  'Temerloh, Pahang',
  'Kuantan, Pahang',
  'Genting / Karak, Pahang',
  'Kuala Lumpur / Klang Valley',
];

const STORAGE_KEY = 'rasagraph_enquiries';

export function EnquiryView({
  lang,
  initialShootType = 'Wedding',
  onNavigate,
}: EnquiryViewProps) {
  const t = UI_COPY[lang].enquire;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shootType, setShootType] = useState<ShootTypeOption>(initialShootType);
  const [customShootType, setCustomShootType] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:30');
  const [location, setLocation] = useState('Temerloh, Pahang');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] =
    useState<EnquirySubmission | null>(null);
  const [recentEnquiries, setRecentEnquiries] = useState<EnquirySubmission[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as EnquirySubmission[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setShootType(initialShootType);
  }, [initialShootType]);

  const getOptionLabel = (val: ShootTypeOption) =>
    t.shootOptions.find((o) => o.value === val)?.label ?? val;

  const buildFormattedMessage = (entry: EnquirySubmission) => {
    const label = getOptionLabel(entry.shootType);
    const resolvedType =
      entry.shootType === 'Others' && entry.customShootType
        ? `${label} (${entry.customShootType})`
        : label;

    return [
      lang === 'ms'
        ? 'Hai RASAGRAPH, saya ingin membuat pertanyaan sesi fotografi:'
        : 'Hi RASAGRAPH, I would like to enquire about a photography session:',
      `• Client: ${entry.name}`,
      `• Email: ${entry.email}`,
      `• Phone: ${entry.phone}`,
      `• Shoot Type: ${resolvedType}`,
      `• Date: ${entry.date}`,
      `• Time: ${entry.time}`,
      `• Location: ${entry.location}`,
      `• Details: ${entry.message || '-'}`,
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !phone.trim() || !date || !location.trim()) {
      setErrorMsg(t.validationMissing);
      return;
    }
    if (shootType === 'Others' && !customShootType.trim()) {
      setErrorMsg(t.validationOther);
      return;
    }

    const submission: EnquirySubmission = {
      id: `enq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      shootType,
      customShootType: shootType === 'Others' ? customShootType.trim() : undefined,
      date,
      time: time || 'Flexible',
      location: location.trim(),
      message: message.trim(),
    };

    const nextHistory = [submission, ...recentEnquiries].slice(0, 5);
    setRecentEnquiries(nextHistory);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore storage errors
    }

    setSubmittedEnquiry(submission);
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setMessage('');
    setCustomShootType('');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 space-y-12">
      {/* Header */}
      <div className="pb-8 border-b border-neutral-800">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-neutral-400">{t.kicker}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-400">{t.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Enquiry Form or Confirmation */}
        <div className="lg:col-span-8">
          {submittedEnquiry ? (
            <div className="p-6 sm:p-10 rounded-2xl bg-[#0A0A0A] border border-neutral-800 space-y-6">
              <div className="flex items-start gap-4">
                <CheckCircle2
                  className="w-8 h-8 text-white shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {t.confirmedTitle}
                  </h2>
                  <p className="text-sm text-neutral-400">{t.confirmedBody}</p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-[#111111] border border-neutral-800 text-sm">
                <div>
                  <dt className="text-xs text-neutral-400">{t.summaryType}</dt>
                  <dd className="font-medium text-white mt-0.5">
                    {submittedEnquiry.shootType === 'Others' &&
                    submittedEnquiry.customShootType
                      ? `${getOptionLabel('Others')} — ${
                          submittedEnquiry.customShootType
                        }`
                      : getOptionLabel(submittedEnquiry.shootType)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-400">{t.summaryDateTime}</dt>
                  <dd className="font-medium tabular-nums text-white mt-0.5">
                    {submittedEnquiry.date} · {submittedEnquiry.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-400">{t.summaryLocation}</dt>
                  <dd className="font-medium text-white mt-0.5">
                    {submittedEnquiry.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-400">{t.summaryContact}</dt>
                  <dd className="font-medium text-white mt-0.5">
                    {submittedEnquiry.name} ({submittedEnquiry.phone})
                  </dd>
                </div>
                {submittedEnquiry.message && (
                  <div className="sm:col-span-2 pt-2 border-t border-neutral-800">
                    <dt className="text-xs text-neutral-400">{t.summaryDetails}</dt>
                    <dd className="text-neutral-200 mt-1 whitespace-pre-wrap">
                      {submittedEnquiry.message}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
                    buildFormattedMessage(submittedEnquiry)
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {t.sendWhatsapp} ({STUDIO_INFO.phoneDisplay})
                  </span>
                </a>

                <a
                  href={`mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
                    `[RASAGRAPH Enquiry] ${
                      submittedEnquiry.shootType
                    } — ${submittedEnquiry.date}`
                  )}&body=${encodeURIComponent(
                    buildFormattedMessage(submittedEnquiry)
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium rounded-lg border border-neutral-700 text-neutral-100 hover:border-white hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{t.sendEmail}</span>
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-3 text-sm font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t.submitAnother}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-[#0A0A0A] border border-neutral-800 space-y-8"
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-neutral-900 border border-white text-sm text-white"
                >
                  {errorMsg}
                </div>
              )}

              {/* Step 1: Shoot Type */}
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-white">
                  {t.step1Title}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {t.shootOptions.map((option) => {
                    const selected = shootType === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setShootType(option.value)}
                        className={`px-3.5 py-3 text-xs sm:text-sm font-medium rounded-xl border text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white border-white text-black font-semibold'
                            : 'bg-[#121212] border-neutral-800 text-neutral-200 hover:border-neutral-600'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                {shootType === 'Others' && (
                  <div className="pt-2">
                    <label
                      htmlFor="custom-shoot-type"
                      className="block text-xs font-medium text-neutral-400 mb-1.5"
                    >
                      {t.customShootLabel}
                    </label>
                    <input
                      id="custom-shoot-type"
                      type="text"
                      value={customShootType}
                      onChange={(e) => setCustomShootType(e.target.value)}
                      placeholder={t.customShootPlaceholder}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-800 bg-[#121212] text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>
                )}
              </div>

              {/* Step 2: Date, Time & Location */}
              <div className="space-y-5 pt-6 border-t border-neutral-800">
                <p className="text-sm font-semibold text-white">{t.step2Title}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="shoot-date"
                      className="block text-xs font-medium text-neutral-400 mb-1.5"
                    >
                      {t.dateLabel}
                    </label>
                    <input
                      id="shoot-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-800 bg-[#121212] text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="shoot-time"
                      className="block text-xs font-medium text-neutral-400 mb-1.5"
                    >
                      {t.timeLabel}
                    </label>
                    <input
                      id="shoot-time"
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-800 bg-[#121212] text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>
                </div>

                {/* Quick Time Presets */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-neutral-400 inline-flex items-center gap-1 mr-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.quickTimeLabel}</span>
                  </span>
                  {t.timePresets.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setTime(preset.value)}
                      className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
                        time === preset.value
                          ? 'border-white text-black bg-white font-medium'
                          : 'border-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="shoot-location"
                    className="block text-xs font-medium text-neutral-400 mb-1.5"
                  >
                    {t.locationLabel}
                  </label>
                  <input
                    id="shoot-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.locationPlaceholder}
                    className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-800 bg-[#121212] text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white"
                  />

                  <div className="flex flex-wrap items-center gap-2 mt-2.5">
                    {LOCATION_PRESETS.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setLocation(loc)}
                        className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
                          location === loc
                            ? 'border-white text-black bg-white font-medium'
                            : 'border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 3: Client Details & Message */}
              <div className="space-y-5 pt-6 border-t border-neutral-800">
                <p className="text-sm font-semibold text-white">{t.step3Title}</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-medium text-neutral-400 mb-1.5"
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-800 bg-[#121212] text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="client-email"
                      className="block text-xs font-medium text-neutral-400 mb-1.5"
                    >
                      {t.emailLabel}
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-800 bg-[#121212] text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-xs font-medium text-neutral-400 mb-1.5"
                    >
                      {t.phoneLabel}
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+60 1X-XXX XXXX"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-800 bg-[#121212] text-white placeholder:text-neutral-500 tabular-nums focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="shoot-message"
                    className="block text-xs font-medium text-neutral-400 mb-1.5"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="shoot-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.messagePlaceholder}
                    className="w-full px-4 py-3 text-sm rounded-xl border border-neutral-800 bg-[#121212] text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-neutral-400">
                  {t.termsPrefix}{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('terms')}
                    className="underline text-neutral-200 hover:text-white cursor-pointer"
                  >
                    {t.termsLink}
                  </button>
                  .
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t.submitBtn}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Sidebar: Direct Contact & Coverage */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-[#0A0A0A] border border-neutral-800 space-y-5">
            <h2 className="font-display text-xl font-semibold text-white">
              {t.sidebarTitle}
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-white shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-400">{t.phoneWhatsappLabel}</p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-medium tabular-nums text-white hover:text-neutral-300 transition-colors"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-white shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-400">{t.emailLabelShort}</p>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="font-medium text-white hover:text-neutral-300 transition-colors"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-400">{t.baseCoverageLabel}</p>
                  <p className="font-medium text-white">{STUDIO_INFO.baseLocation}</p>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    {t.coversPrefix} {STUDIO_INFO.coverageArea[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {recentEnquiries.length > 0 && (
            <div className="p-6 rounded-2xl bg-[#0A0A0A] border border-neutral-800 space-y-4">
              <h3 className="text-xs font-semibold tracking-wider text-neutral-400">
                {t.recentTitle}
              </h3>
              <ul className="space-y-3 divide-y divide-neutral-800">
                {recentEnquiries.map((item) => (
                  <li key={item.id} className="pt-3 first:pt-0 text-xs space-y-1">
                    <p className="font-medium text-white">
                      {getOptionLabel(item.shootType)} · {item.location}
                    </p>
                    <p className="text-neutral-400 tabular-nums">
                      {item.date} · {item.time}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
