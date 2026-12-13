import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { CursorTrail } from './components/CursorTrail';
import { EnquiryView } from './components/EnquiryView';
import { FaqView } from './components/FaqView';
import { Footer } from './components/Footer';
import { GalleryView } from './components/GalleryView';
import { GearView } from './components/GearView';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { ShutterOverlay } from './components/ShutterOverlay';
import { TermsView } from './components/TermsView';
import { WorkCaseModal } from './components/WorkCaseModal';
import { ALL_PORTFOLIO_WORKS } from './data/portfolioData';
import { Language, PageRoute, PortfolioWork, ShootTypeOption } from './types/portfolio';

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('rasagraph_lang');
      return saved === 'ms' ? 'ms' : 'en';
    } catch {
      return 'en';
    }
  });
  const [selectedWork, setSelectedWork] = useState<PortfolioWork | null>(null);
  const [shutterTrigger, setShutterTrigger] = useState(0);
  const [preselectedShootType, setPreselectedShootType] =
    useState<ShootTypeOption>('Wedding');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('rasagraph_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const handleTriggerShutter = () => {
    setShutterTrigger((prev) => prev + 1);
  };

  const handleSelectWork = (work: PortfolioWork) => {
    handleTriggerShutter();
    setSelectedWork(work);
  };

  const handleNavigate = (page: PageRoute) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookCategory = (category: ShootTypeOption) => {
    setPreselectedShootType(category);
    handleNavigate('enquire');
  };

  return (
    <div className="min-h-screen flex flex-col bg-grid-canvas text-white">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <CursorTrail />
      <ShutterOverlay triggerKey={shutterTrigger} />

      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        lang={lang}
        onChangeLang={setLang}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            lang={lang}
            onNavigate={handleNavigate}
            onSelectWork={handleSelectWork}
            onBookCategory={handleBookCategory}
            onTriggerShutter={handleTriggerShutter}
          />
        )}

        {activePage === 'gallery' && (
          <GalleryView lang={lang} onSelectWork={handleSelectWork} />
        )}

        {activePage === 'gear' && (
          <GearView lang={lang} onBookCategory={handleBookCategory} />
        )}

        {activePage === 'about' && (
          <AboutView lang={lang} onNavigate={handleNavigate} />
        )}

        {activePage === 'faq' && (
          <FaqView lang={lang} onNavigate={handleNavigate} />
        )}

        {activePage === 'terms' && (
          <TermsView lang={lang} onNavigate={handleNavigate} />
        )}

        {activePage === 'enquire' && (
          <EnquiryView
            lang={lang}
            initialShootType={preselectedShootType}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} lang={lang} onChangeLang={setLang} />

      <WorkCaseModal
        work={selectedWork}
        works={ALL_PORTFOLIO_WORKS}
        lang={lang}
        onClose={() => setSelectedWork(null)}
        onSelectWork={setSelectedWork}
        onBookCategory={handleBookCategory}
      />
    </div>
  );
}
