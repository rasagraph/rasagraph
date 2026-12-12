import { Languages } from 'lucide-react';
import { Language } from '../types/portfolio';

interface LanguageSwitchProps {
  lang: Language;
  onChange: (lang: Language) => void;
}

export function LanguageSwitch({ lang, onChange }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center gap-1 p-1 rounded-lg border border-neutral-800 bg-[#0A0A0A] shrink-0"
    >
      <span className="px-2 text-neutral-500 hidden sm:inline-flex items-center" aria-hidden="true">
        <Languages className="w-3.5 h-3.5" />
      </span>
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1 text-xs font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
          lang === 'en'
            ? 'bg-white text-black'
            : 'text-neutral-400 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('ms')}
        aria-pressed={lang === 'ms'}
        className={`px-2.5 py-1 text-xs font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
          lang === 'ms'
            ? 'bg-white text-black'
            : 'text-neutral-400 hover:text-white'
        }`}
      >
        BM
      </button>
    </div>
  );
}
