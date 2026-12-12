import { Aperture, ArrowUpRight, LayoutGrid, Rows3 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ALL_PORTFOLIO_WORKS } from '../data/portfolioData';
import { UI_COPY } from '../i18n/translations';
import { GalleryCategoryFilter, Language, PortfolioWork } from '../types/portfolio';

interface GalleryViewProps {
  lang: Language;
  onSelectWork: (work: PortfolioWork) => void;
}

export function GalleryView({ lang, onSelectWork }: GalleryViewProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategoryFilter>('All');
  const [layoutMode, setLayoutMode] = useState<'bento' | 'grid'>('grid');
  const t = UI_COPY[lang].gallery;

  const filteredWorks = useMemo(() => {
    if (selectedCategory === 'All') return ALL_PORTFOLIO_WORKS;
    return ALL_PORTFOLIO_WORKS.filter((work) => work.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 space-y-10">
      {/* Page Header */}
      <div className="pb-8 border-b border-neutral-800">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-neutral-400">{t.kicker}</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-400">{t.subtitle}</p>
        </div>
      </div>

      {/* Filter Tabs + View Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter gallery by photography genre"
          className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0A0A0A] border border-neutral-800"
        >
          {t.categories.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-black'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4">
          <span className="text-xs text-neutral-400 tabular-nums">
            {filteredWorks.length}{' '}
            {filteredWorks.length === 1
              ? t.seriesCountSingular
              : t.seriesCountPlural}
          </span>

          <div className="inline-flex items-center p-1 rounded-lg bg-[#0A0A0A] border border-neutral-800">
            <button
              type="button"
              onClick={() => setLayoutMode('grid')}
              aria-label="Uniform 3-column grid layout"
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                layoutMode === 'grid'
                  ? 'bg-white text-black'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('bento')}
              aria-label="Bento showcase layout"
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                layoutMode === 'bento'
                  ? 'bg-white text-black'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              <Rows3 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredWorks.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-neutral-800 rounded-2xl space-y-3">
          <p className="font-display text-xl font-semibold text-white">
            {t.emptyTitle}
          </p>
          <p className="text-sm text-neutral-400">{t.emptyBody}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {filteredWorks.map((work) => {
            const spanClass =
              layoutMode === 'bento' ? work.gridSpanClass : 'lg:col-span-1';

            return (
              <div key={work.id} className={`relative group ${spanClass}`}>
                {/* White glow aura behind card on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-2xl bg-white/25 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <article className="relative h-full flex flex-col bg-[#0A0A0A] border border-neutral-800 group-hover:border-white/60 group-hover:shadow-[0_0_28px_rgba(255,255,255,0.22)] rounded-2xl overflow-hidden transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => onSelectWork(work)}
                    className="flex flex-col h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-neutral-900 ${
                        layoutMode === 'grid'
                          ? 'aspect-[4/3]'
                          : 'flex-1 min-h-[250px]'
                      }`}
                    >
                      <img
                        src={work.imageUrl}
                        alt={work.title[lang]}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/70 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Aperture className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="p-5 space-y-2 border-t border-neutral-800">
                      <div className="flex items-center justify-between gap-2 text-xs text-neutral-400">
                        <span className="truncate">
                          {work.categoryLabel[lang]} · {work.location}
                        </span>
                        <span className="font-mono tabular-nums shrink-0">
                          {work.year}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <h2 className="font-display text-sm sm:text-base font-semibold text-white group-hover:text-neutral-200 transition-colors line-clamp-1">
                          {work.title[lang]}
                        </h2>
                        <ArrowUpRight
                          className="w-4 h-4 text-neutral-500 group-hover:text-white shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="font-mono text-[11px] tabular-nums text-neutral-500 truncate">
                        {work.cameraSpecs}
                      </p>
                    </div>
                  </button>
                </article>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
