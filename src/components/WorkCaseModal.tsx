import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { UI_COPY } from '../i18n/translations';
import { Language, PortfolioWork, ShootTypeOption } from '../types/portfolio';

interface WorkCaseModalProps {
  work: PortfolioWork | null;
  works: PortfolioWork[];
  lang: Language;
  onClose: () => void;
  onSelectWork: (work: PortfolioWork) => void;
  onBookCategory: (category: ShootTypeOption) => void;
}

export function WorkCaseModal({
  work,
  works,
  lang,
  onClose,
  onSelectWork,
  onBookCategory,
}: WorkCaseModalProps) {
  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = works.findIndex((item) => item.id === work.id);
        if (idx >= 0 && works.length > 1) {
          onSelectWork(works[(idx + 1) % works.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = works.findIndex((item) => item.id === work.id);
        if (idx >= 0 && works.length > 1) {
          onSelectWork(works[(idx - 1 + works.length) % works.length]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [work, works, onClose, onSelectWork]);

  if (!work) return null;

  const t = UI_COPY[lang].modal;
  const currentIndex = works.findIndex((item) => item.id === work.id);
  const prevWork =
    currentIndex >= 0 && works.length > 1
      ? works[(currentIndex - 1 + works.length) % works.length]
      : null;
  const nextWork =
    currentIndex >= 0 && works.length > 1
      ? works[(currentIndex + 1) % works.length]
      : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${work.title[lang]} case study`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#0A0A0A] text-white border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Case Study Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-neutral-800">
          <div className="flex items-center gap-2 text-xs text-neutral-400 truncate">
            <span>{work.album}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{work.location}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{work.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-neutral-800 text-neutral-300 hover:bg-neutral-900 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Frame */}
        <div className="bg-black flex items-center justify-center max-h-[62vh] overflow-hidden">
          <img
            src={work.imageUrl}
            alt={work.title[lang]}
            referrerPolicy="no-referrer"
            className="w-full h-full max-h-[62vh] object-contain"
          />
        </div>

        {/* Case Study Details */}
        <div className="p-5 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs text-neutral-400">{work.categoryLabel[lang]}</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {work.title[lang]}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-neutral-300">
                {work.narrative[lang]}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4 border-t lg:border-t-0 lg:border-l border-neutral-800 pt-4 lg:pt-0 lg:pl-6">
              <dl className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="text-neutral-500 mb-1">{t.client}</dt>
                  <dd className="font-medium text-neutral-100">{work.client}</dd>
                </div>
                <div>
                  <dt className="text-neutral-500 mb-1">{t.deliverables}</dt>
                  <dd className="font-medium text-neutral-100">
                    {work.deliverables[lang]}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-neutral-500 mb-1 flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.telemetry}</span>
                  </dt>
                  <dd className="font-mono tabular-nums text-neutral-200">
                    {work.cameraSpecs}
                  </dd>
                </div>
                {work.albumUrl && (
                  <div className="col-span-2">
                    <dt className="text-neutral-500 mb-1">{t.albumSource}</dt>
                    <dd>
                      <a
                        href={work.albumUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-white underline underline-offset-4 hover:text-neutral-300"
                      >
                        <span>{t.openAlbum}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              <button
                type="button"
                onClick={() => {
                  const categoryMap: Record<PortfolioWork['category'], ShootTypeOption> = {
                    Football: 'Sports',
                    'Court & Field': 'Sports',
                    'Cycling & Run': 'Sports',
                    Editorial: 'Events & Corporate',
                  };
                  onClose();
                  onBookCategory(categoryMap[work.category]);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                <span>{t.bookSimilar}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Prev / Next Project Pagination */}
          {prevWork && nextWork && (
            <div className="pt-5 border-t border-neutral-800 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectWork(prevWork)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer min-h-[40px]"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-[140px] sm:max-w-[240px]">
                  {prevWork.title[lang]}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectWork(nextWork)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer min-h-[40px]"
              >
                <span className="truncate max-w-[140px] sm:max-w-[240px]">
                  {nextWork.title[lang]}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
