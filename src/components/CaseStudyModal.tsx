import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CaseStudy } from '../types';
import { X, ExternalLink, CheckCircle2, TrendingUp, Calendar, Layers, ArrowLeft } from 'lucide-react';
import { BrandIdentitySection } from './BrandIdentitySection';
import { useLanguage } from './LanguageContext';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ caseStudy, onClose }) => {
  const { t, language } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (caseStudy) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#182026]/45 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl h-full sm:h-[90vh] bg-white border border-[#DCE7E5] sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden text-[#182026]"
        >
          {/* Modal Header */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-md border-b border-[#E3ECEA]">
            <button
              onClick={onClose}
              className="group flex items-center gap-2 text-xs font-semibold text-[#55626B] hover:text-[#629F96] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform rtl:rotate-180" />
              <span>{t('case_study_close')}</span>
            </button>

            <div className="flex items-center gap-3">
              {caseStudy.liveUrl && (
                <a
                  href={caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-full bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-sm"
                >
                  <span>{t('case_study_live_short')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <span className="text-xs font-medium text-[#64717A]">
                {caseStudy.category === 'Branding & Web' ? 'Identité & Web' : caseStudy.category}
              </span>
              <button
                onClick={onClose}
                className="p-2 rounded-full border border-[#DCE7E5] bg-[#F7FAF9] hover:border-[#629F96] text-[#55626B] hover:text-[#182026] transition-colors cursor-pointer"
                aria-label="Fermer la fenêtre"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Modal Content */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 bg-[#F8FBFA]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#64717A] border-b border-[#E3ECEA] pb-3 font-medium">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#629F96]" />
                  {t('case_study_client')}: <strong className="text-[#182026] font-semibold">{caseStudy.client}</strong>
                </span>
                <span aria-hidden="true" className="text-[#C7D6D4]">·</span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#629F96]" />
                  {t('case_study_release')}: <strong className="text-[#182026] font-semibold tabular-nums">{caseStudy.year}</strong>
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#182026]">
                {caseStudy.title}
              </h1>

              <p className="text-base sm:text-lg text-[#55626B] max-w-3xl leading-relaxed">
                {caseStudy.summary}
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E3ECEA] space-y-3">
              <h3 className="text-lg font-bold text-[#182026]">{t('case_study_overview')}</h3>
              <p className="text-sm sm:text-base text-[#55626B] leading-relaxed">{caseStudy.process}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-[#E3ECEA] space-y-2">
                <span className="text-xs font-bold text-[#55626B] uppercase block">{t('case_study_challenge')}</span>
                <p className="text-sm text-[#55626B] leading-relaxed">{caseStudy.problem}</p>
              </div>
              <div className="p-6 rounded-2xl bg-[#EDF6F5] border border-[#DCECE9] space-y-2">
                <span className="text-xs font-bold text-[#4E8A81] uppercase block">{t('case_study_solution')}</span>
                <p className="text-sm text-[#182026] leading-relaxed">{caseStudy.solution}</p>
              </div>
            </div>

            <BrandIdentitySection
              colorPalette={caseStudy.colorPalette}
              typography={caseStudy.typography}
              brandSpecs={caseStudy.brandSpecs}
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-white border border-[#E3ECEA]">
              {caseStudy.metrics.map((metric, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="text-xs text-[#64717A] flex items-center gap-1 font-medium">
                    <TrendingUp className="w-3 h-3 text-[#629F96]" />
                    {metric.label}
                  </span>
                  <p className="text-2xl font-bold text-[#629F96] tabular-nums">{metric.value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 p-6 sm:p-8 rounded-2xl bg-white border border-[#E3ECEA]">
              <h3 className="text-lg font-bold text-[#182026] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#629F96]" />
                {t('case_study_deliverables')}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#55626B]">
                {caseStudy.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#629F96] font-bold mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E3ECEA]">
              {caseStudy.liveUrl && (
                <a
                  href={caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
                >
                  <span>{t('case_study_live_btn')}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-full bg-white border border-[#DCE7E5] hover:border-[#629F96] text-[#182026] font-semibold text-xs cursor-pointer"
              >
                {language === 'ar' ? 'إغلاق' : language === 'fr' ? 'Fermer' : 'Close'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
