import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO, TERMS_CLAUSES } from '../data/portfolioData';
import { UI_COPY } from '../i18n/translations';
import { Language, PageRoute } from '../types/portfolio';

interface TermsViewProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export function TermsView({ lang, onNavigate }: TermsViewProps) {
  const t = UI_COPY[lang].terms;

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 space-y-12">
      {/* Header */}
      <div className="pb-8 border-b border-neutral-800">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-neutral-400">{t.kicker}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
            {t.title}
          </h1>
          <p className="text-sm text-neutral-400 tabular-nums">
            {t.effective} {STUDIO_INFO.brand} · {STUDIO_INFO.companyName} ({STUDIO_INFO.ssmNumber}) — {STUDIO_INFO.baseLocation}.
          </p>
        </div>
      </div>

      {/* Two-Column Editorial Legal Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-24 p-5 rounded-2xl bg-[#0A0A0A] border border-neutral-800 space-y-4">
          <h2 className="text-xs font-semibold tracking-wider text-neutral-400">
            {t.clauseIndex}
          </h2>
          <nav aria-label="Terms clauses" className="space-y-2 text-xs sm:text-sm">
            {TERMS_CLAUSES.map((clause) => (
              <a
                key={clause.number}
                href={`#clause-${clause.number.replace('.', '')}`}
                className="flex items-baseline gap-2.5 text-neutral-400 hover:text-white transition-colors"
              >
                <span className="font-mono tabular-nums text-neutral-500">
                  {clause.number}
                </span>
                <span>{clause.title[lang]}</span>
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-8 space-y-10">
          {TERMS_CLAUSES.map((clause) => (
            <article
              key={clause.number}
              id={`clause-${clause.number.replace('.', '')}`}
              className="pb-8 border-b border-neutral-800 last:border-b-0 space-y-3 scroll-mt-24"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs tabular-nums text-white">
                  {clause.number}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  {clause.title[lang]}
                </h2>
              </div>

              <div className="space-y-3 pl-8 text-sm sm:text-base leading-relaxed text-neutral-300">
                {clause.paragraphs[lang].map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}

          <div className="p-6 rounded-2xl bg-[#0A0A0A] border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-white">{t.ctaTitle}</p>
              <p className="text-neutral-400">
                {STUDIO_INFO.email} · {STUDIO_INFO.phoneDisplay}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('enquire')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.ctaButton}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
