import React from 'react';
import { motion } from 'motion/react';
import { Home, Briefcase, Wrench, User } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface MobileBottomNavProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const WORK_PAGES = new Set([
  'work',
  'web-dev',
  'graphic-design',
  'case-study',
  'ozonexpress',
  'belive',
  'black-hole',
  'momento-ads',
  'zaphyre-ads',
  'nixx-menu',
  'habillage-motobikes',
]);

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activePage, setActivePage }) => {
  const { t } = useLanguage();

  const tabs = [
    { id: 'home', label: t('nav_home'), icon: Home },
    { id: 'work', label: t('nav_work'), icon: Briefcase },
    { id: 'services', label: t('nav_services'), icon: Wrench },
    { id: 'about', label: t('nav_about'), icon: User },
  ];

  const isTabActive = (tabId: string) => {
    if (tabId === 'work') return WORK_PAGES.has(activePage);
    return activePage === tabId;
  };

  return (
    <nav
      aria-label="Navigation mobile"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-[#E3ECEA] pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(24,32,38,0.05)]"
    >
      <div className="max-w-lg mx-auto grid grid-cols-4 items-center h-14 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isTabActive(tab.id);
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActivePage(tab.id)}
              className={`relative flex flex-col items-center justify-center h-full min-h-[48px] px-1 transition-colors cursor-pointer select-none ${
                active ? 'text-[#4E8A81] font-semibold' : 'text-[#64717A] hover:text-[#182026]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-bottom-active-bar"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute top-0 w-7 h-0.5 rounded-full bg-[#629F96]"
                />
              )}
              <Icon
                className={`w-[19px] h-[19px] transition-transform duration-150 ${
                  active ? 'text-[#629F96] scale-105' : 'text-[#7A8790]'
                }`}
              />
              <span className="text-[10.5px] leading-none tracking-tight mt-1.5 truncate max-w-full">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
