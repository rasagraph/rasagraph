import { Aperture, ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  HERO_IMAGE,
  PORTFOLIO_WORKS,
  SERVICE_DISCIPLINES,
  STUDIO_INFO,
  TESTIMONIALS,
} from '../data/portfolioData';
import { UI_COPY } from '../i18n/translations';
import { Language, PageRoute, PortfolioWork, ShootTypeOption } from '../types/portfolio';

interface HomeViewProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onSelectWork: (work: PortfolioWork) => void;
  onBookCategory: (category: ShootTypeOption) => void;
  onTriggerShutter: () => void;
}

export function HomeView({
  lang,
  onNavigate,
  onSelectWork,
  onBookCategory,
  onTriggerShutter,
}: HomeViewProps) {
  const t = UI_COPY[lang].home;
  const featuredWorks = PORTFOLIO_WORKS.slice(0, 6);

  const heroBoxRef = useRef<HTMLDivElement | null>(null);
  const titleMeasureRef = useRef<HTMLSpanElement | null>(null);
  const [titleFontSize, setTitleFontSize] = useState<number | null>(null);

  useEffect(() => {
    const container = heroBoxRef.current;
    const measurer = titleMeasureRef.current;
    if (!container || !measurer) return;

    const fitTitleToImageWidth = () => {
      const targetWidth = container.clientWidth;
      const baseWidth = measurer.getBoundingClientRect().width;
      if (targetWidth > 0 && baseWidth > 0) {
        // Measure at 100px reference size and scale cleanly to match exact box width
        setTitleFontSize((targetWidth / baseWidth) * 100);
      }
    };

    fitTitleToImageWidth();
    document.fonts?.ready.then(fitTitleToImageWidth).catch(() => {});

    const observer = new ResizeObserver(fitTitleToImageWidth);
    observer.observe(container);
    return () => observer.disconnect();
  }, [t.heroHeadline]);

  return (
    <div className="space-y-20 sm:space-y-28 pb-20">
      {/* Hero Section — Centered Full-Width Editorial Stack */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 text-center">
        <div className="flex flex-col items-center space-y-6 sm:space-y-8">
          {/* 1. Kicker */}
          <p className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-neutral-400">
            {t.heroKicker}
          </p>

          {/* 2 & 3. Shared max-w-5xl Container Matching RASAGRAPH Width to Landscape Image */}
          <div ref={heroBoxRef} className="relative w-full max-w-5xl mx-auto space-y-6 sm:space-y-8">
            {/* Hidden 100px reference span for exact proportional width measurement */}
            <span
              ref={titleMeasureRef}
              aria-hidden="true"
              className="pointer-events-none invisible fixed top-0 left-0 whitespace-nowrap font-display font-bold uppercase leading-[0.88] tracking-[-0.045em] [paint-order:stroke_fill] [-webkit-text-stroke:0.03em_currentColor]"
              style={{ fontSize: '100px' }}
            >
              {t.heroHeadline}
            </span>

            {/* Full-Width Centered Bold RASAGRAPH Wordmark */}
            <h1
              className="w-full text-center font-display font-bold uppercase text-white leading-[0.88] tracking-[-0.045em] whitespace-nowrap select-none [paint-order:stroke_fill] [-webkit-text-stroke:0.03em_currentColor]"
              style={
                titleFontSize
                  ? { fontSize: `${titleFontSize}px` }
                  : { fontSize: 'clamp(2.5rem, 11.4vw, 8.75rem)' }
              }
            >
              {t.heroHeadline}
            </h1>

            {/* Centered Narrow Wide Landscape Image (Person & Camera Clearly Framed) */}
            <div className="relative w-full h-[210px] sm:h-[290px] md:h-[330px] lg:h-[360px] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 group shadow-[0_0_50px_rgba(255,255,255,0.06)]">
              <img
                src={HERO_IMAGE}
                alt="RASAGRAPH photographer on location at stadium pitch"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_26%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <button
                type="button"
                onClick={onTriggerShutter}
                aria-label="Trigger camera shutter animation"
                className="absolute top-4 right-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-sm border border-white/20 text-xs font-mono text-neutral-100 hover:bg-white hover:text-black hover:border-white transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Aperture
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-45"
                  aria-hidden="true"
                />
                <span>{t.shutterTrigger}</span>
              </button>

              <div className="absolute bottom-4 sm:bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-left text-white">
                <div className="space-y-0.5">
                  <p className="text-[11px] sm:text-xs text-neutral-300">
                    {t.featuredCaptionLabel}
                  </p>
                  <p className="font-display text-sm sm:text-base font-normal">
                    {t.featuredCaptionTitle}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-neutral-200 hidden sm:inline">
                  Canon R10 · Sigma 70-200mm f/2.6
                </span>
              </div>
            </div>
          </div>

          {/* 4. Centered Rasa + Graph Philosophy Tagline */}
          <p className="text-base sm:text-lg leading-relaxed text-neutral-300 max-w-2xl mx-auto">
            {t.heroLead}
          </p>

          {/* Centered Actions & Contact */}
          <div className="flex flex-col items-center space-y-5 pt-1">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('enquire')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.bookShoot}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium rounded-lg border border-neutral-700 text-neutral-100 hover:border-white hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.viewGallery}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-neutral-400">
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{STUDIO_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-neutral-800 rounded-2xl divide-y lg:divide-y-0 lg:divide-x divide-neutral-800 bg-[#0A0A0A]/90 backdrop-blur-xs text-left">
          {t.stats.map((stat) => (
            <div key={stat.label} className="p-5 sm:p-6 space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-white">
                {stat.value}
              </p>
              <p className="text-xs text-neutral-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Subtle Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="border-y border-neutral-800 py-3.5 overflow-hidden bg-black/80"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-medium text-neutral-400 whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-8">
              {t.marqueeItems.map((item) => (
                <span key={item} className="inline-flex items-center gap-8">
                  <span>{item}</span>
                  <span>·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Selected Works Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-neutral-400">
              {t.selectedWorksKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              {t.selectedWorksTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.exploreAllWorks}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
          {featuredWorks.map((work) => (
            <div key={work.id} className={`relative group ${work.gridSpanClass}`}>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-2xl bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <article className="relative h-full flex flex-col bg-[#0A0A0A]/90 border border-neutral-800 group-hover:border-white/60 group-hover:shadow-[0_0_28px_rgba(255,255,255,0.2)] rounded-2xl overflow-hidden transition-all duration-300">
                <button
                  type="button"
                  onClick={() => onSelectWork(work)}
                  className="flex flex-col h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <div className="relative w-full overflow-hidden bg-neutral-900 flex-1 min-h-[240px]">
                    <img
                      src={work.imageUrl}
                      alt={`${work.title[lang]} — ${work.album}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-5 sm:p-6 space-y-2 border-t border-neutral-800">
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <span>{work.album}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{work.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{work.year}</span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-neutral-200 transition-colors">
                        {work.title[lang]}
                      </h3>
                      <ArrowUpRight
                        className="w-4 h-4 text-neutral-400 group-hover:text-white shrink-0 mt-1 transition-colors"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="text-sm text-neutral-400 line-clamp-2">
                      {work.summary[lang]}
                    </p>
                  </div>
                </button>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* Disciplines & Practice Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 border-t border-neutral-800">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-medium text-neutral-400">
              {t.disciplinesKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              {t.disciplinesTitle}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-400">
              {t.disciplinesBody}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-neutral-300 transition-colors cursor-pointer"
              >
                <span>{t.readAbout}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-neutral-800 border-y border-neutral-800">
            {SERVICE_DISCIPLINES.map((discipline) => (
              <div
                key={discipline.index}
                className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tabular-nums text-neutral-500">
                      {discipline.index}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {discipline.title[lang]}
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-400 pl-8">
                    {discipline.coverage[lang]}
                  </p>
                  <p className="text-sm text-neutral-300 pl-8">
                    {discipline.description[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookCategory(discipline.category)}
                  className="self-start sm:self-center ml-8 sm:ml-0 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-neutral-700 text-neutral-100 hover:border-white hover:bg-white hover:text-black transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.enquireBtn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Proof / Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-medium text-neutral-400">
            {t.testimonialsKicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {t.testimonialsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between gap-6 p-6 rounded-2xl bg-[#0A0A0A] border border-neutral-800"
            >
              <p className="text-sm leading-relaxed text-neutral-300">
                “{item.quote[lang]}”
              </p>
              <footer className="pt-4 border-t border-neutral-800 space-y-0.5">
                <p className="text-sm font-semibold text-white">
                  {item.clientName}
                </p>
                <p className="text-xs text-neutral-400">
                  {item.role[lang]} · {item.location}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Bottom Booking Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl p-8 sm:p-12 lg:p-16 bg-[#0A0A0A] text-white border border-neutral-800 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium text-neutral-400">{t.ctaKicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight [text-wrap:balance]">
              {t.ctaTitle}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300">{t.ctaBody}</p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('enquire')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{t.ctaButton}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-medium rounded-lg border border-neutral-700 text-neutral-200 hover:border-white hover:text-white transition-colors whitespace-nowrap"
            >
              <span>
                {t.whatsappBtn} {STUDIO_INFO.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
