import { ArrowUpRight, Building2, Compass, MapPin } from 'lucide-react';
import { HERO_IMAGE, STUDIO_INFO } from '../data/portfolioData';
import { UI_COPY } from '../i18n/translations';
import { Language, PageRoute } from '../types/portfolio';
import { SocialLinks } from './SocialLinks';

interface AboutViewProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export function AboutView({ lang, onNavigate }: AboutViewProps) {
  const t = UI_COPY[lang].about;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 space-y-16">
      {/* Header */}
      <div className="pb-8 border-b border-neutral-800">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-neutral-400">{t.kicker}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
            {t.title}
          </h1>
        </div>
      </div>

      {/* Studio Story Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-5">
          <div className="h-full min-h-[340px] rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900">
            <img
              src={HERO_IMAGE}
              alt="RASAGRAPH photographer portrait on stadium pitch"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="space-y-5 text-base leading-relaxed text-neutral-300">
            <p className="text-lg sm:text-xl font-medium text-white">{t.lead}</p>
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-neutral-800">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                <MapPin className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                <span>{t.homeBase}</span>
              </div>
              <p className="text-sm font-semibold text-white">
                {STUDIO_INFO.baseLocation}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                <Compass className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                <span>{t.coverageCorridor}</span>
              </div>
              <p className="text-sm font-semibold text-white">
                {STUDIO_INFO.coverageArea[lang]}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                <Building2 className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                <span>{t.registeredEntity}</span>
              </div>
              <p className="text-sm font-semibold text-white">
                {STUDIO_INFO.companyName}
              </p>
              <p className="font-mono text-xs text-neutral-400 tabular-nums">
                {STUDIO_INFO.ssmNumber}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-800 space-y-2.5">
            <p className="text-xs font-medium text-neutral-400">
              {t.followSocials}
            </p>
            <SocialLinks variant="labeled" />
          </div>
        </div>
      </div>

      {/* Approach Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-neutral-800">
        {t.steps.map((step) => (
          <div
            key={step.index}
            className="p-6 rounded-2xl bg-[#0A0A0A] border border-neutral-800 space-y-3"
          >
            <span className="font-mono text-xs text-neutral-400">{step.index}</span>
            <h2 className="font-display text-xl font-semibold text-white">
              {step.title}
            </h2>
            <p className="text-sm leading-relaxed text-neutral-400">{step.body}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-neutral-800">
        <p className="text-sm text-neutral-400">{t.ctaPrompt}</p>
        <button
          type="button"
          onClick={() => onNavigate('enquire')}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
        >
          <span>{t.ctaButton}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
