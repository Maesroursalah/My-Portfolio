import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { onImageError } from '../lib/imgFallback';

interface MyWorksViewProps {
  onSelectWebDev: () => void;
  onSelectGraphicDesign: () => void;
  onNavigateHome?: () => void;
}

export const MyWorksView: React.FC<MyWorksViewProps> = ({
  onSelectWebDev,
  onSelectGraphicDesign
}) => {
  const { t } = useLanguage();

  return (
    <div className="py-7 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:min-h-[75vh] flex flex-col lg:justify-center space-y-6 sm:space-y-10">
      {/* Page Header */}
      <div className="space-y-2 text-left rtl:text-right">
        <h1 className="text-2xl sm:text-5xl font-bold text-[#182026] tracking-tight">
          {t('works_select_title')}
        </h1>

        <p className="text-[#55626B] font-sans text-sm sm:text-lg max-w-3xl leading-relaxed">
          {t('works_select_subtitle')}
        </p>
      </div>

      {/* Two Discipline Choice Cards — Side-by-Side on Mobile & Desktop */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8">
        {/* Choice 1: Graphic Design */}
        <motion.button
          type="button"
          onClick={onSelectGraphicDesign}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.99 }}
          className="group relative text-left rtl:text-right w-full rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] hover:border-[#629F96] p-2.5 sm:p-7 space-y-2.5 sm:space-y-5 transition-all duration-300 shadow-[0_6px_28px_rgba(24,32,38,0.04)] hover:shadow-[0_16px_36px_rgba(98,159,150,0.14)] flex flex-col justify-between cursor-pointer overflow-hidden"
        >
          <div className="space-y-2.5 sm:space-y-4 relative z-10 w-full">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-[#F2F8F7] border border-[#E3ECEA]">
              <img
                src="https://maesroursalah.github.io/portfolio/works/Gemini_Generated_Image_7786e2113e2ed304.jpeg"
                alt="Aperçu du Portfolio Design Graphique"
                referrerPolicy="no-referrer"
                onError={onImageError}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>

            <div className="space-y-1 sm:space-y-2 px-0.5 sm:px-0">
              <h2 className="text-[13px] leading-snug sm:text-2xl font-bold text-[#182026] group-hover:text-[#629F96] transition-colors">
                {t('works_choice_graphic_title')}
              </h2>

              <p className="text-[11px] leading-snug sm:text-base text-[#55626B] font-sans sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                {t('works_choice_graphic_desc')}
              </p>
            </div>
          </div>

          <div className="pt-2.5 sm:pt-4 border-t border-[#EEF4F3] flex items-center justify-between gap-2 sm:gap-3 w-full relative z-10">
            <span className="hidden sm:inline text-xs font-medium text-[#7A8790] truncate">
              {t('works_choice_graphic_tag')}
            </span>
            <span className="w-full sm:w-auto justify-center inline-flex items-center gap-1.5 sm:gap-2 min-h-[38px] sm:min-h-[40px] px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#629F96] group-hover:bg-[#4E8A81] text-white font-semibold text-[11px] sm:text-xs transition-colors shadow-sm whitespace-nowrap shrink-0">
              <span>{t('works_choice_graphic_btn')}</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-0.5 transition-transform rtl:rotate-180" />
            </span>
          </div>
        </motion.button>

        {/* Choice 2: Web Development */}
        <motion.button
          type="button"
          onClick={onSelectWebDev}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.06 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.99 }}
          className="group relative text-left rtl:text-right w-full rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] hover:border-[#629F96] p-2.5 sm:p-7 space-y-2.5 sm:space-y-5 transition-all duration-300 shadow-[0_6px_28px_rgba(24,32,38,0.04)] hover:shadow-[0_16px_36px_rgba(98,159,150,0.14)] flex flex-col justify-between cursor-pointer overflow-hidden"
        >
          <div className="space-y-2.5 sm:space-y-4 relative z-10 w-full">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-[#F2F8F7] border border-[#E3ECEA]">
              <img
                src="https://maesroursalah.github.io/portfolio/works/Gemini_Generated_Image_b2126d79f7a94ced.jpeg"
                alt="Aperçu Développement Web & Applications"
                referrerPolicy="no-referrer"
                onError={onImageError}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>

            <div className="space-y-1 sm:space-y-2 px-0.5 sm:px-0">
              <h2 className="text-[13px] leading-snug sm:text-2xl font-bold text-[#182026] group-hover:text-[#629F96] transition-colors">
                {t('works_choice_web_title')}
              </h2>

              <p className="text-[11px] leading-snug sm:text-base text-[#55626B] font-sans sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                {t('works_choice_web_desc')}
              </p>
            </div>
          </div>

          <div className="pt-2.5 sm:pt-4 border-t border-[#EEF4F3] flex items-center justify-between gap-2 sm:gap-3 w-full relative z-10">
            <span className="hidden sm:inline text-xs font-medium text-[#7A8790] truncate">
              {t('works_choice_web_tag')}
            </span>
            <span className="w-full sm:w-auto justify-center inline-flex items-center gap-1.5 sm:gap-2 min-h-[38px] sm:min-h-[40px] px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#629F96] group-hover:bg-[#4E8A81] text-white font-semibold text-[11px] sm:text-xs transition-colors shadow-sm whitespace-nowrap shrink-0">
              <span>{t('works_choice_web_btn')}</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-0.5 transition-transform rtl:rotate-180" />
            </span>
          </div>
        </motion.button>
      </div>
    </div>
  );
};
