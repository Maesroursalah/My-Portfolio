import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F8FBFA] text-[#55626B] border-t border-[#E3ECEA] py-6 sm:py-8 z-10 relative font-sans text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3.5 sm:gap-4 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onNavigate?.('home')}
            className="font-brand font-bold text-[#182026] text-base tracking-[-0.025em] cursor-pointer hover:text-[#629F96] transition-colors"
          >
            Mesrour <span className="text-[#629F96]">Line</span>
          </button>
          <span aria-hidden="true" className="hidden sm:inline text-[#C7D6D4]">·</span>
          <span className="text-[11px] sm:text-xs text-[#64717A]">
            © {new Date().getFullYear()} MESROUR SALAH EDDINE · {t('all_rights')}
          </span>
        </div>

        <button
          type="button"
          onClick={handleScrollToTop}
          className="group min-h-[40px] px-4 py-2 rounded-full bg-white border border-[#DCE7E5] text-[#55626B] hover:border-[#629F96] hover:text-[#4E8A81] transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
          aria-label={t('back_to_top')}
        >
          <span className="text-xs font-medium">{t('back_to_top')}</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
};
