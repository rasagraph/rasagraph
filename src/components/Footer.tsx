import { Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { UI_COPY } from '../i18n/translations';
import { Language, PageRoute } from '../types/portfolio';
import { LanguageSwitch } from './LanguageSwitch';
import { InstagramIcon, TikTokIcon } from './SocialLinks';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Footer({ onNavigate, lang, onChangeLang }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const t = UI_COPY[lang];

  return (
    <footer className="border-t border-neutral-800 bg-black text-neutral-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="RASAGRAPH Home"
              className="inline-flex items-center cursor-pointer"
            >
              <img
                src={STUDIO_INFO.logoUrl}
                alt="RASAGRAPH"
                className="h-20 w-auto object-contain"
              />
            </button>
            <p className="text-sm leading-relaxed text-neutral-400 max-w-sm">
              {STUDIO_INFO.tagline[lang]} {t.footer.basedIn}{' '}
              {STUDIO_INFO.baseLocation}, {t.footer.covers.toLowerCase()}{' '}
              {STUDIO_INFO.coverageArea[lang]}.
            </p>
            <div className="text-xs text-neutral-500 font-mono tabular-nums space-y-0.5">
              <p className="text-neutral-300 font-sans font-medium tracking-wide">
                {STUDIO_INFO.companyName}
              </p>
              <p>SSM: {STUDIO_INFO.ssmNumber}</p>
            </div>
            <div className="pt-1">
              <LanguageSwitch lang={lang} onChange={onChangeLang} />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-neutral-500">
              {t.footer.navHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', label: t.nav.home },
                  { id: 'gallery', label: t.nav.gallery },
                  { id: 'gear', label: t.nav.gear },
                  { id: 'about', label: t.nav.about },
                  { id: 'faq', label: t.nav.faq },
                  { id: 'terms', label: t.nav.terms },
                  { id: 'enquire', label: t.nav.enquireNow },
                ] as { id: PageRoute; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-neutral-500">
              {t.footer.contactHeading}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                  <span>{STUDIO_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-neutral-200">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {t.footer.basedIn} {STUDIO_INFO.baseLocation}
                  <br />
                  <span className="text-xs text-neutral-500">
                    {t.footer.covers} {STUDIO_INFO.coverageArea[lang]}
                  </span>
                </span>
              </li>
              <li className="pt-1">
                <a
                  href={STUDIO_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-white shrink-0" />
                  <span>Instagram · {STUDIO_INFO.socials.handle}</span>
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white transition-colors"
                >
                  <TikTokIcon className="w-4 h-4 text-white shrink-0" />
                  <span>TikTok · {STUDIO_INFO.socials.handle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p className="tabular-nums">
            © {currentYear} {STUDIO_INFO.brand} · {STUDIO_INFO.companyName} ({STUDIO_INFO.ssmNumber}).{' '}
            {t.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.faq}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.terms}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
