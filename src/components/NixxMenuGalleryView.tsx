import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Maximize2, X, ZoomIn, ZoomOut, RotateCcw, ExternalLink, BookOpen, Layers, CheckCircle2, Eye } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { onImageError } from '../lib/imgFallback';

interface NixxMenuGalleryViewProps {
  onBack: () => void;
}

export const NixxMenuGalleryView: React.FC<NixxMenuGalleryViewProps> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const MENU_IMAGE_URL = 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/nixx%20menu_page-0001.jpg';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
        setZoomLevel(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.35, 3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.35, 0.7));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <div className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[85vh] space-y-8">
      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#EDF6F5] border border-[#DCE7E5] hover:border-[#629F96] text-[#182026] text-xs font-semibold transition-all shadow-sm group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#629F96] group-hover:-translate-x-0.5 transition-transform rtl:rotate-180" />
          <span>{t('gallery_back_btn')}</span>
        </button>

        <span className="text-xs font-semibold uppercase tracking-wider text-[#629F96]">
          {t('cat_print')}
        </span>
      </div>

      {/* Project Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3ECEA] pb-6">
        <div className="space-y-2.5">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#182026] tracking-tight">
            NIXX MENU
          </h1>
          <p className="text-sm sm:text-base text-[#55626B] max-w-3xl leading-relaxed">
            {language === 'ar'
              ? 'تصميم راقٍ وشامل لقائمة طعام ومشروبات مطعم ولاونج NIXX الفاخر، مع مراعاة المعايير الطباعية الاحترافية والتنسيق البصري المتوازن وتكامل رمز QR الرقمي.'
              : language === 'fr'
              ? 'Conception sur mesure du menu gastronomique et de la carte des boissons pour le restaurant & lounge NIXX, alliant typographie éditoriale raffinée et préparation prépresse 300 DPI.'
              : 'Bespoke culinary menu layout & beverage catalog design for NIXX Restaurant & Lounge, featuring refined editorial typography, balanced grid alignment, and high-precision print production specs.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setZoomLevel(1);
              setIsLightboxOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#629F96] hover:bg-[#4E8A81] text-white text-xs font-semibold transition-all duration-200 cursor-pointer shadow-sm"
          >
            <Maximize2 className="w-4 h-4" />
            <span>{language === 'ar' ? 'تكبير وعرض كامل' : language === 'fr' ? 'Plein Écran' : 'Full Screen'}</span>
          </button>
        </div>
      </div>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="group relative rounded-3xl overflow-hidden bg-white border border-[#E3ECEA] hover:border-[#629F96] shadow-[0_8px_30px_rgba(24,32,38,0.05)] transition-all duration-300"
          >
            <div
              onClick={() => {
                setZoomLevel(1);
                setIsLightboxOpen(true);
              }}
              className="cursor-pointer relative overflow-hidden flex items-center justify-center p-3 sm:p-5 bg-[#F7FAF9]"
            >
              <img
                src={MENU_IMAGE_URL}
                alt="Design Éditorial NIXX Menu"
                referrerPolicy="no-referrer"
                onError={onImageError}
                loading="eager"
                decoding="async"
                className="w-full h-auto max-h-[75vh] object-contain rounded-2xl transition-transform duration-500 group-hover:scale-[1.01]"
              />

              <div className="absolute inset-0 bg-[#182026]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <div className="px-5 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-[#DCE7E5] text-[#182026] text-xs font-semibold flex items-center gap-2 shadow-lg">
                  <Eye className="w-4 h-4 text-[#629F96]" />
                  <span>{language === 'ar' ? 'انقر للمعاينة بالحجم الكامل' : language === 'fr' ? 'Cliquez pour agrandir' : 'Click to inspect full resolution'}</span>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5 bg-white border-t border-[#E3ECEA] flex items-center justify-end">
              <a
                href={MENU_IMAGE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EDF6F5] hover:bg-[#629F96] text-[#4E8A81] hover:text-white border border-[#DCE7E5] hover:border-[#629F96] text-xs font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'فتح الرابط الأصلي' : language === 'fr' ? 'Ouvrir HD' : 'Open Raw HD'}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Sidebar Specs & Highlights */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-white border border-[#E3ECEA] space-y-5 shadow-[0_4px_20px_rgba(24,32,38,0.03)]">
            <h2 className="text-lg font-bold text-[#182026] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#629F96]" />
              <span>{language === 'ar' ? 'مواصفات المشروع' : language === 'fr' ? 'Détails du Projet' : 'Project Specifications'}</span>
            </h2>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#F7FAF9] border border-[#EEF4F3] space-y-1">
                <span className="text-[#64717A] uppercase font-semibold block">{language === 'ar' ? 'العميل' : language === 'fr' ? 'Client' : 'Client'}</span>
                <span className="text-sm font-bold text-[#182026]">NIXX Restaurant &amp; Lounge</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F7FAF9] border border-[#EEF4F3] space-y-1">
                <span className="text-[#64717A] uppercase font-semibold block">{language === 'ar' ? 'التصنيف' : language === 'fr' ? 'Catégorie' : 'Category'}</span>
                <span className="text-sm font-bold text-[#182026]">{t('cat_print')}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F7FAF9] border border-[#EEF4F3] space-y-1">
                <span className="text-[#64717A] uppercase font-semibold block">{language === 'ar' ? 'مواصفات الطباعة' : language === 'fr' ? 'Impression' : 'Print Specs'}</span>
                <span className="text-sm font-bold text-[#182026]">Mise en page HD 300 DPI CMJN</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F7FAF9] border border-[#EEF4F3] space-y-1">
                <span className="text-[#64717A] uppercase font-semibold block">{language === 'ar' ? 'المخرجات' : language === 'fr' ? 'Livrables' : 'Deliverables'}</span>
                <span className="text-sm font-bold text-[#182026]">Menu Gastronomique, Boissons &amp; QR Digital</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-[#E3ECEA] space-y-4 shadow-[0_4px_20px_rgba(24,32,38,0.03)]">
            <h3 className="text-lg font-bold text-[#182026] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#629F96]" />
              <span>{language === 'ar' ? 'مميزات التصميم' : language === 'fr' ? 'Points Clés' : 'Design Highlights'}</span>
            </h3>

            <ul className="space-y-3 text-xs sm:text-sm text-[#55626B]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#629F96] shrink-0 mt-0.5" />
                <span>{language === 'ar' ? 'تناسق بصري متقدم وتوزيع هرمي للأطباق والأسعار' : language === 'fr' ? 'Hiérarchie visuelle équilibrée et lisibilité optimale' : 'Balanced visual hierarchy with refined menu categorizations'}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#629F96] shrink-0 mt-0.5" />
                <span>{language === 'ar' ? 'خطوط طباعية أنيقة مخصصة لقطاع الضيافة الفاخرة' : language === 'fr' ? 'Typographie haut de gamme adaptée au secteur de la gastronomie' : 'Luxury hospitality typography tailored for fine dining'}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#629F96] shrink-0 mt-0.5" />
                <span>{language === 'ar' ? 'جاهزية كاملة للطباعة مع هوامش أمان دقيقة' : language === 'fr' ? 'Gabarit prépresse prêt pour tirage avec fonds perdus précis' : 'Pre-press certified with bleed margins and color profiles'}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal with Zoom Controls */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 max-w-7xl w-full mx-auto pb-4 border-b border-[#E3ECEA]">
              <div className="flex items-center gap-3">
                <span className="text-base font-bold text-[#182026]">
                  NIXX MENU
                </span>
                <span className="text-xs font-semibold text-[#629F96] bg-[#EDF6F5] px-2.5 py-1 rounded-lg border border-[#DCE7E5] hidden sm:inline">
                  {Math.round(zoomLevel * 100)}%
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="p-2 rounded-xl bg-[#F7FAF9] hover:bg-[#EDF6F5] text-[#182026] hover:text-[#629F96] border border-[#DCE7E5] transition-colors cursor-pointer"
                  title="Zoom avant"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="p-2 rounded-xl bg-[#F7FAF9] hover:bg-[#EDF6F5] text-[#182026] hover:text-[#629F96] border border-[#DCE7E5] transition-colors cursor-pointer"
                  title="Zoom arrière"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleResetZoom}
                  className="p-2 rounded-xl bg-[#F7FAF9] hover:bg-[#EDF6F5] text-[#182026] hover:text-[#629F96] border border-[#DCE7E5] transition-colors cursor-pointer"
                  title="Réinitialiser le zoom"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsLightboxOpen(false);
                    setZoomLevel(1);
                  }}
                  className="p-2 rounded-xl bg-[#629F96] hover:bg-[#4E8A81] text-white transition-colors cursor-pointer ml-2"
                  title="Fermer (Échap)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto flex items-center justify-center p-2 sm:p-6">
              <div
                className="transition-transform duration-200 max-w-full max-h-full flex items-center justify-center"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <img
                  src={MENU_IMAGE_URL}
                  alt="Inspection Complète NIXX Menu"
                  referrerPolicy="no-referrer"
                  onError={onImageError}
                  className="max-h-[82vh] max-w-[90vw] object-contain rounded-2xl shadow-[0_16px_48px_rgba(24,32,38,0.12)] select-none"
                />
              </div>
            </div>

            <div className="max-w-7xl w-full mx-auto pt-3 flex items-center justify-between text-xs text-[#64717A] border-t border-[#E3ECEA]">
              <span>{language === 'ar' ? 'استخدم أزرار التكبير للفحص الدقيق' : language === 'fr' ? 'Utilisez les contrôles de zoom pour inspecter' : 'Use zoom controls to inspect typography & details'}</span>
              <span>ÉCHAP pour quitter</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
