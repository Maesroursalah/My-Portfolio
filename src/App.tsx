import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeProvider } from './components/ThemeContext';
import { LanguageProvider } from './components/LanguageContext';
import { Preloader } from './components/Preloader';
import { CodeTransitionOverlay } from './components/CodeTransitionOverlay';
import { CanvasBackground } from './components/CanvasBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { SelectedWork } from './components/SelectedWork';
import { WorkView } from './components/WorkView';
import { MyWorksView } from './components/MyWorksView';
import { GraphicDesignView } from './components/GraphicDesignView';
import { OzonexpressGalleryView } from './components/OzonexpressGalleryView';
import { BeliveGalleryView } from './components/BeliveGalleryView';
import { BlackHoleGalleryView } from './components/BlackHoleGalleryView';
import { MomentoAdsGalleryView } from './components/MomentoAdsGalleryView';
import { ZaphyreAdsGalleryView } from './components/ZaphyreAdsGalleryView';
import { NixxMenuGalleryView } from './components/NixxMenuGalleryView';
import { HabillageMotobikesGalleryView } from './components/HabillageMotobikesGalleryView';
import { Services } from './components/Services';
import { About } from './components/About';
import { Process } from './components/Process';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CaseStudyView } from './components/CaseStudyView';
import { CaseStudy } from './types';
import { CASE_STUDIES } from './data/portfolioData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Router active page state synced with hash
  const [activePage, setActivePage] = useState<string>(() => {
    const hash = window.location.hash.replace('#/', '').replace('#', '');
    if (hash === 'my-works') return 'work';
    return ['home', 'work', 'my-works', 'web-dev', 'graphic-design', 'ozonexpress', 'belive', 'black-hole', 'momento-ads', 'zaphyre-ads', 'nixx-menu', 'habillage-motobikes', 'services', 'about', 'process', 'case-study'].includes(hash)
      ? hash
      : 'home';
  });

  const activePageRef = React.useRef<string>(activePage);
  activePageRef.current = activePage;

  const transitionTimersRef = React.useRef<number[]>([]);
  const lenisRef = React.useRef<Lenis | null>(null);

  const clearTransitionTimers = () => {
    transitionTimersRef.current.forEach((id) => window.clearTimeout(id));
    transitionTimersRef.current = [];
  };

  // Handle hash changes for browser Back/Forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      let target = 'home';
      if (hash === 'my-works') {
        target = 'work';
      } else if (['home', 'work', 'web-dev', 'graphic-design', 'ozonexpress', 'belive', 'black-hole', 'momento-ads', 'zaphyre-ads', 'nixx-menu', 'habillage-motobikes', 'services', 'about', 'process', 'case-study'].includes(hash)) {
        target = hash;
      }

      if (target === activePageRef.current) return;

      clearTransitionTimers();
      setTransitionTarget(target);
      setIsTransitioning(true);
      const t1 = window.setTimeout(() => {
        setActivePage(target);
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true });
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 160);
      const t2 = window.setTimeout(() => {
        setIsTransitioning(false);
      }, 550);
      transitionTimersRef.current = [t1, t2];
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      clearTransitionTimers();
    };
  }, []);

  // Page change handler that triggers clean page transition
  const handlePageChange = (page: string) => {
    if (page === activePageRef.current) return;

    clearTransitionTimers();
    setTransitionTarget(page);
    setIsTransitioning(true);

    const t1 = window.setTimeout(() => {
      activePageRef.current = page;
      setActivePage(page);
      const nextHash = page === 'home' ? '' : `#${page}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 180);

    const t2 = window.setTimeout(() => {
      setIsTransitioning(false);
    }, 550);

    transitionTimersRef.current = [t1, t2];
  };

  const handleSelectCaseStudy = (cs: CaseStudy) => {
    setSelectedCaseStudy(cs);
    handlePageChange('case-study');
  };

  // Initialize Lenis Smooth Scroll with crisp, fast settings (no heavy lag)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.2,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="relative min-h-screen bg-[#FFFFFF] text-[#182026] font-sans selection:bg-[#629F96] selection:text-white transition-colors duration-300 overflow-x-hidden">
        {/* Preloader Counter */}
        {loading && <Preloader onComplete={() => setLoading(false)} />}

        {/* Clean Page Transition Veil */}
        <CodeTransitionOverlay
          isTransitioning={isTransitioning}
          targetPageName={transitionTarget}
        />

        {/* Canvas Background Ambient Wash */}
        <CanvasBackground />

        {/* Fixed Navigation Bar synced with active page */}
        <Navbar
          activePage={activePage}
          setActivePage={handlePageChange}
          menuOpen={isMenuOpen}
          setMenuOpen={setIsMenuOpen}
        />

        {/* Multi-Page Views Container */}
        <main className="relative z-10 pt-14 lg:pt-[72px]">
          <AnimatePresence mode="wait">
            {/* ----------------- PAGE 1: HOME OVERVIEW ----------------- */}
            {activePage === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <Hero onNavigate={(page) => handlePageChange(page)} />
                <Marquee />
                <SelectedWork
                  onSelectCaseStudy={handleSelectCaseStudy}
                  onSelectGraphicProject={(id) => handlePageChange(id)}
                  onViewAll={() => handlePageChange('work')}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE 2: MY WORKS HUB (2 CHOICES: GRAPHIC DESIGN & WEB DEV) ----------------- */}
            {activePage === 'work' && (
              <motion.div
                key="work"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <MyWorksView
                  onSelectWebDev={() => handlePageChange('web-dev')}
                  onSelectGraphicDesign={() => handlePageChange('graphic-design')}
                  onNavigateHome={() => handlePageChange('home')}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE: WEB DEVELOPMENT WORKS & APPLICATIONS ----------------- */}
            {activePage === 'web-dev' && (
              <motion.div
                key="web-dev"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <WorkView
                  onSelectCaseStudy={handleSelectCaseStudy}
                  onNavigateHome={() => handlePageChange('work')}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE: GRAPHIC DESIGN & CREATIVE GALLERIES ----------------- */}
            {activePage === 'graphic-design' && (
              <motion.div
                key="graphic-design"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <GraphicDesignView
                  onNavigateHome={() => handlePageChange('work')}
                  onSelectProject={(id) => handlePageChange(id)}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE: OZONEXPRESS GALLERY ----------------- */}
            {activePage === 'ozonexpress' && (
              <motion.div
                key="ozonexpress"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <OzonexpressGalleryView
                  onBack={() => handlePageChange('graphic-design')}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE: BELIVE GALLERY ----------------- */}
            {activePage === 'belive' && (
              <motion.div
                key="belive"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <BeliveGalleryView
                  onBack={() => handlePageChange('graphic-design')}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE: BLACK HOLE GALLERY ----------------- */}
            {activePage === 'black-hole' && (
              <motion.div
                key="black-hole"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <BlackHoleGalleryView
                  onBack={() => handlePageChange('graphic-design')}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE: MOMENTO ADS GALLERY ----------------- */}
            {activePage === 'momento-ads' && (
              <motion.div
                key="momento-ads"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <MomentoAdsGalleryView
                  onBack={() => handlePageChange('graphic-design')}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE: ZAPHYRE ADS GALLERY ----------------- */}
            {activePage === 'zaphyre-ads' && (
              <motion.div
                key="zaphyre-ads"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <ZaphyreAdsGalleryView
                  onBack={() => handlePageChange('graphic-design')}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE: NIXX MENU GALLERY ----------------- */}
            {activePage === 'nixx-menu' && (
              <motion.div
                key="nixx-menu"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <NixxMenuGalleryView
                  onBack={() => handlePageChange('graphic-design')}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE: HABILLAGE MOTOBIKES GALLERY ----------------- */}
            {activePage === 'habillage-motobikes' && (
              <motion.div
                key="habillage-motobikes"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <HabillageMotobikesGalleryView
                  onBack={() => handlePageChange('graphic-design')}
                />
              </motion.div>
            )}

            {/* ----------------- PAGE 3: SERVICES & CAPABILITIES ----------------- */}
            {activePage === 'services' && (
              <motion.div
                key="services"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <Services onDiscuss={() => handlePageChange('about')} />
              </motion.div>
            )}

            {/* ----------------- PAGE 4: ABOUT ME & CULTURE FIT ----------------- */}
            {activePage === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <About />
              </motion.div>
            )}

            {/* ----------------- PAGE 5: DELIVERY PROCESS ----------------- */}
            {activePage === 'process' && (
              <motion.div
                key="process"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <Process />
              </motion.div>
            )}

            {/* ----------------- PAGE: DEDICATED CASE STUDY PAGE ----------------- */}
            {activePage === 'case-study' && (
              <motion.div
                key="case-study"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <CaseStudyView
                  caseStudy={selectedCaseStudy || CASE_STUDIES[0]}
                  onBack={() => handlePageChange('work')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer with Page Navigation Directory */}
        <div className={isMenuOpen ? '' : 'pb-14 lg:pb-0'}>
          <Footer onNavigate={handlePageChange} />
        </div>

        {/* Mobile App Dock Navigation Bar */}
        {!isMenuOpen && (
          <MobileBottomNav activePage={activePage} setActivePage={handlePageChange} />
        )}
      </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

