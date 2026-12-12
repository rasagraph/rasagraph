import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FAQ_ITEMS } from '../data/portfolioData';
import { UI_COPY } from '../i18n/translations';
import { FaqItem, Language, PageRoute } from '../types/portfolio';

interface FaqViewProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export function FaqView({ lang, onNavigate }: FaqViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');
  const t = UI_COPY[lang].faq;

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 space-y-10">
      {/* Header */}
      <div className="pb-8 border-b border-neutral-800">
        <div className="space-y-3 max-w-xl">
          <p className="text-xs font-medium text-neutral-400">{t.kicker}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-400">{t.subtitle}</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0A0A0A] border border-neutral-800 w-fit">
        {t.categories.map((category) => {
          const active = selectedCategory === category.key;
          return (
            <button
              key={category.key}
              type="button"
              onClick={() => setSelectedCategory(category.key)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Accordion List */}
      <div className="divide-y divide-neutral-800 border-y border-neutral-800">
        {filteredItems.map((item) => {
          const isOpen = openId === item.id;
          const catLabel =
            t.categories.find((c) => c.key === item.category)?.label ??
            item.category;

          return (
            <div key={item.id} className="py-5">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full flex items-start justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md py-1"
              >
                <div className="space-y-1">
                  <span className="text-xs font-medium text-neutral-400">
                    {catLabel}
                  </span>
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {item.question[lang]}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-neutral-400 shrink-0 mt-2 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-white' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-300 max-w-3xl">
                  {item.answer[lang]}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Still have questions CTA */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#0A0A0A] border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="font-display text-xl font-semibold text-white">
            {t.ctaTitle}
          </h3>
          <p className="text-sm text-neutral-400">{t.ctaBody}</p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('enquire')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{t.ctaButton}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
