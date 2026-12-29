import React from 'react';
import { CLIENT_LOGOS } from '../data/portfolioData';
import { useLanguage } from './LanguageContext';

export const Marquee: React.FC = () => {
  const { t } = useLanguage();
  const marqueeItems = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="py-5 sm:py-8 bg-[#F7FAF9] text-[#182026] border-b border-[#E3ECEA] overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3 sm:mb-4 flex items-center justify-between gap-4 text-[11px] sm:text-xs font-medium text-[#64717A]">
        <span className="truncate">{t('marquee_trusted')}</span>
        <span className="hidden sm:inline tracking-wide text-[#7A8790] shrink-0">{t('marquee_global')}</span>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-[#F7FAF9] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-[#F7FAF9] to-transparent z-10" />

        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-9 sm:gap-16 items-center">
          {marqueeItems.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="flex items-center gap-3 group opacity-70 hover:opacity-100 transition-opacity"
            >
              <span className="text-xs sm:text-base font-bold tracking-widest uppercase text-[#3A464E] group-hover:text-[#629F96] transition-colors whitespace-nowrap">
                {client.logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
