import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from './LanguageContext';
import {
  Menu,
  X,
  Wrench,
  ArrowLeft,
  Home,
  User,
  Phone,
  Code,
  Palette,
  Compass,
  ChevronRight,
  Mail,
  MessageCircle,
  Send,
  Briefcase
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { onImageError } from '../lib/imgFallback';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  menuOpen?: boolean;
  setMenuOpen?: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  menuOpen: controlledMenuOpen,
  setMenuOpen: setControlledMenuOpen
}) => {
  const { t, language, setLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [internalMenuOpen, setInternalMenuOpen] = useState(false);

  const menuOpen = controlledMenuOpen !== undefined ? controlledMenuOpen : internalMenuOpen;
  const setMenuOpen = setControlledMenuOpen !== undefined ? setControlledMenuOpen : setInternalMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const container = menuContainerRef.current;
    if (container) {
      container.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, setMenuOpen]);

  const navLinks = [
    { name: t('nav_home'), id: 'home', icon: Home },
    { name: t('nav_work'), id: 'work', icon: Briefcase },
    { name: t('nav_services'), id: 'services', icon: Wrench },
    { name: t('nav_process'), id: 'process', icon: Compass },
    { name: t('nav_about'), id: 'about', icon: User },
  ];

  const drawerLinks = [
    { name: t('nav_home'), id: 'home', icon: Home },
    { name: t('nav_work'), id: 'work', icon: Briefcase },
    { name: t('nav_graphic'), id: 'graphic-design', icon: Palette },
    { name: t('nav_webdev'), id: 'web-dev', icon: Code },
    { name: t('nav_services'), id: 'services', icon: Wrench },
    { name: t('nav_process'), id: 'process', icon: Compass },
    { name: t('nav_about'), id: 'about', icon: User },
  ];

  const handleNavClick = (pageId: string) => {
    setMenuOpen(false);
    setActivePage(pageId);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E3ECEA] h-14 lg:h-auto lg:py-3 shadow-[0_2px_16px_rgba(24,32,38,0.04)]'
            : 'bg-white/90 backdrop-blur-sm h-14 lg:h-auto lg:py-4 border-b border-[#EEF4F3]'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Brand Mark */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            {activePage !== 'home' && (
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className="flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full bg-[#EDF6F5] border border-[#DCE7E5] text-[#4E8A81] hover:bg-[#DCECE9] transition-all text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                aria-label={t('nav_back')}
              >
                <ArrowLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5 rtl:rotate-180" />
                <span className="hidden sm:inline">{t('nav_back')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="group flex items-center gap-2 sm:gap-2.5 text-lg tracking-tight font-bold text-[#182026] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-[#DCE7E5] bg-[#F7FAF9] group-hover:border-[#629F96] transition-colors shrink-0 flex items-center justify-center p-0.5">
                <img
                  src="https://maesroursalah.github.io/portfolio/Teal%20Infinity%20Loop%20Emblem.png"
                  alt="Logo Mesrour Line"
                  referrerPolicy="no-referrer"
                  onError={onImageError}
                  decoding="async"
                  className="w-full h-full object-contain rounded-md"
                />
              </div>
              <span className="font-brand text-[16px] sm:text-[19px] font-bold tracking-[-0.025em] text-[#182026]">
                Mesrour <span className="text-[#629F96]">Line</span>
              </span>
            </button>
          </div>

          {/* Zone 2: Clean Single-Line Text Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#629F96] font-semibold'
                      : 'text-[#55626B] hover:text-[#182026]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#629F96]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA & Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Tablet/Desktop Contact CTA */}
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EDF6F5] hover:bg-[#629F96] text-[#4E8A81] hover:text-white border border-[#DCE7E5] hover:border-[#629F96] font-semibold text-xs transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{t('nav_contact')}</span>
              <Send className="w-3.5 h-3.5" />
            </a>

            {/* Mobile Quick WhatsApp Icon Action */}
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label={t('nav_contact')}
              className="sm:hidden w-10 h-10 rounded-full bg-[#EDF6F5] text-[#4E8A81] border border-[#DCE7E5] flex items-center justify-center active:scale-95 transition-transform"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            {/* Mobile Menu Sheet Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
                menuOpen
                  ? 'bg-[#629F96] text-white border-[#629F96]'
                  : 'bg-[#F7FAF9] text-[#182026] border-[#DCE7E5] hover:border-[#629F96]'
              }`}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* ----------------- MINIMAL PRO MOBILE NAVIGATION SHEET ------------------- */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="lg:hidden fixed inset-0 z-50 bg-[#182026]/35 backdrop-blur-xs"
            />

            {/* Slide-Over Clean Menu Sheet */}
            <motion.aside
              ref={menuContainerRef}
              tabIndex={0}
              data-lenis-prevent="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="lg:hidden fixed inset-y-0 right-0 z-50 w-full max-w-[340px] bg-white border-l border-[#E3ECEA] shadow-2xl flex flex-col justify-between overflow-y-auto overscroll-contain focus:outline-none"
            >
              <div>
                {/* Sheet Top Bar */}
                <div className="h-14 px-5 border-b border-[#EEF4F3] flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2">
                    <img
                      src={PERSONAL_INFO.logo}
                      alt="Mesrour Line"
                      referrerPolicy="no-referrer"
                      onError={onImageError}
                      className="w-7 h-7 rounded-md object-contain border border-[#DCE7E5] p-0.5 bg-[#F7FAF9]"
                    />
                    <span className="font-brand text-base font-bold text-[#182026] tracking-[-0.02em]">
                      Mesrour <span className="text-[#629F96]">Line</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="w-10 h-10 rounded-full bg-[#F7FAF9] border border-[#DCE7E5] flex items-center justify-center text-[#182026] hover:border-[#629F96] cursor-pointer"
                    aria-label={t('nav_close')}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Clean Hairline Navigation Rows */}
                <nav className="px-3 py-3 divide-y divide-[#EEF4F3]">
                  {drawerLinks.map((item) => {
                    const Icon = item.icon;
                    const isActive = activePage === item.id;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full min-h-[48px] px-3 py-2.5 flex items-center justify-between text-left rtl:text-right rounded-xl transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#EDF6F5]/80 text-[#4E8A81] font-semibold'
                            : 'text-[#182026] hover:bg-[#F7FAF9]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Icon
                            className={`w-[18px] h-[18px] shrink-0 ${
                              isActive ? 'text-[#629F96]' : 'text-[#7A8790]'
                            }`}
                          />
                          <span className="text-sm truncate">{item.name}</span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 rtl:rotate-180 ${
                            isActive ? 'text-[#629F96]' : 'text-[#B5C5C2]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Clean Sheet Bottom Controls */}
              <div className="p-5 border-t border-[#EEF4F3] bg-[#FAFDFC] space-y-4 shrink-0">
                {/* Compact Language Segmented Switch */}
                <div className="flex items-center justify-between gap-2 p-1 rounded-xl bg-[#EEF4F3] border border-[#DCE7E5]">
                  {(['fr', 'en', 'ar'] as const).map((lang) => (
                    <button
                      type="button"
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`flex-1 py-2 rounded-lg text-xs font-semibold uppercase transition-all cursor-pointer ${
                        language === lang
                          ? 'bg-white text-[#182026] shadow-xs border border-[#DCE7E5]'
                          : 'text-[#64717A] hover:text-[#182026]'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                {/* Primary Contact CTA + Quick Call/Mail Row */}
                <div className="space-y-2.5">
                  <a
                    href={PERSONAL_INFO.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-[#DCE7E5] text-[#182026] text-xs font-semibold flex items-center justify-center gap-1.5 hover:border-[#629F96] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#629F96]" />
                      <span>{PERSONAL_INFO.phone}</span>
                    </a>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-[#DCE7E5] text-[#182026] text-xs font-semibold flex items-center justify-center gap-1.5 hover:border-[#629F96] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#629F96]" />
                      <span>E-mail</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
