import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { STUDIO_INFO } from '../data/portfolioData';
import { UI_COPY } from '../i18n/translations';
import { Language, PageRoute } from '../types/portfolio';
import { LanguageSwitch } from './LanguageSwitch';
import { SocialLinks } from './SocialLinks';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Navbar({ activePage, onNavigate, lang, onChangeLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang].nav;

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'gallery', label: t.gallery },
    { id: 'gear', label: t.gear },
    { id: 'about', label: t.about },
    { id: 'faq', label: t.faq },
    { id: 'terms', label: t.terms },
  ];

  const handleSelect = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-800 bg-black/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Attached RASAGRAPH Logo */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          aria-label="RASAGRAPH Home"
          className="inline-flex items-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
        >
          <img
            src={STUDIO_INFO.logoUrl}
            alt="RASAGRAPH"
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </button>

        {/* Zone 2: 6 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-white"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Socials + Language Switch + Book Now primary action on desktop + mobile menu toggle */}
        <div className="flex items-center gap-2.5 lg:gap-3 shrink-0">
          <SocialLinks variant="icon" className="hidden md:inline-flex" />

          <div className="hidden md:block">
            <LanguageSwitch lang={lang} onChange={onChangeLang} />
          </div>

          <button
            type="button"
            onClick={() => handleSelect('enquire')}
            className={`hidden md:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-wide rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              activePage === 'enquire'
                ? 'bg-neutral-200 text-black'
                : 'bg-white text-black hover:bg-neutral-200'
            }`}
          >
            {t.enquire}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-neutral-800 text-white hover:bg-neutral-900 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-800 bg-black px-4 py-5 space-y-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full text-left px-3 py-3 text-base font-medium rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-neutral-800 space-y-3">
            <SocialLinks variant="labeled" />

            <div className="flex items-center justify-between gap-3">
              <LanguageSwitch lang={lang} onChange={onChangeLang} />
              <button
                type="button"
                onClick={() => handleSelect('enquire')}
                className="flex-1 px-4 py-3 text-sm font-semibold text-center rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                {t.enquireNow}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
