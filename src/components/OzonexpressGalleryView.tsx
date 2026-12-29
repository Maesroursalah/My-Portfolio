import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Maximize2, X, ChevronLeft, ChevronRight, Play, Pause, LayoutGrid, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { onImageError } from '../lib/imgFallback';

interface OzonexpressGalleryViewProps {
  onBack: () => void;
}

export const OzonexpressGalleryView: React.FC<OzonexpressGalleryViewProps> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'slide' | 'grid'>('slide');

  const OZONEXPRESS_IMAGES = [
    {
      url: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/ozonexpress01/FIRST.png',
      title: language === 'ar' ? 'الحملة الإعلانية البصرية 01' : language === 'fr' ? 'Campagne Visuelle 01' : 'Visual Campaign 01',
      description: language === 'ar' ? 'تصميم إعلاني ترويجي رئيسي عالي التأثير' : language === 'fr' ? 'Campagne publicitaire visuelle promotionnelle' : 'Hero promotional visual advertising campaign'
    },
    {
      url: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/ozonexpress01/GI.png',
      title: language === 'ar' ? 'الحملة الإعلانية البصرية 02' : language === 'fr' ? 'Campagne Visuelle 02' : 'Visual Campaign 02',
      description: language === 'ar' ? 'تصميم جرافيكي يبرز هوية وترويج العلامة' : language === 'fr' ? 'Graphisme d’identité de marque et promotion' : 'Brand identity & promotion graphic'
    },
    {
      url: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/ozonexpress01/OI.png',
      title: language === 'ar' ? 'الحملة الإعلانية البصرية 03' : language === 'fr' ? 'Campagne Visuelle 03' : 'Visual Campaign 03',
      description: language === 'ar' ? 'إبراز مزايا وخصائص المنتجات بأسلوب إبداعي' : language === 'fr' ? 'Création visuelle mettant en valeur les fonctionnalités' : 'Product feature highlight creative'
    },
    {
      url: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/ozonexpress01/POST.png',
      title: language === 'ar' ? 'منشورات شبكات التواصل الاجتماعي' : language === 'fr' ? 'Publication Réseaux Sociaux' : 'Social Media Post',
      description: language === 'ar' ? 'تصاميم منشورات متناسقة وجاذبة لزيادة التفاعل' : language === 'fr' ? 'Design de publication engageant pour flux social' : 'Engaging feed post design'
    },
    {
      url: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/ozonexpress01/TETOUANE.png',
      title: language === 'ar' ? 'إعلان ترويجي لمدينة تطوان' : language === 'fr' ? 'Annonce Promotionnelle Tétouan' : 'Tetouan Promotion Ad',
      description: language === 'ar' ? 'عروض خاصة وإعلانات موجهة للمناطق الجغرافية' : language === 'fr' ? 'Offres spéciales et publication régionale' : 'Special offers & regional social post'
    },
    {
      url: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/ozonexpress01/Untitled-16.png',
      title: language === 'ar' ? 'إعلان إبداعي لهوية العلامة' : language === 'fr' ? 'Bannière Créative de Marque' : 'Brand Creative Ad',
      description: language === 'ar' ? 'بانر إعلاني عالي التحويل لمنصات التسويق' : language === 'fr' ? 'Bannière promotionnelle à fort taux de conversion' : 'High-conversion promotional banner'
    }
  ];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % OZONEXPRESS_IMAGES.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + OZONEXPRESS_IMAGES.length) % OZONEXPRESS_IMAGES.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isPlaying || isLightboxOpen || viewMode === 'grid') return;
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, currentIndex, isLightboxOpen, viewMode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.96
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 }
      }
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.96,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 }
      }
    })
  };

  return (
    <div className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[85vh] space-y-8">
      {/* Header & Controls */}
      <div className="space-y-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#EDF6F5] border border-[#DCE7E5] hover:border-[#629F96] text-[#182026] text-xs font-semibold transition-all shadow-sm group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#629F96] group-hover:-translate-x-0.5 transition-transform rtl:rotate-180" />
          <span>{t('gallery_back_btn')}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3ECEA] pb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#629F96]">
              {t('cat_print')}
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#182026] tracking-tight">
              OZONEXPRESS
            </h1>
          </div>

          <div className="flex items-center bg-[#F7FAF9] border border-[#DCE7E5] rounded-xl p-1 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('slide')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'slide'
                  ? 'bg-white text-[#629F96] shadow-sm border border-[#E3ECEA]'
                  : 'text-[#64717A] hover:text-[#182026]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{t('gallery_view_slideshow')}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-[#629F96] shadow-sm border border-[#E3ECEA]'
                  : 'text-[#64717A] hover:text-[#182026]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{t('gallery_view_grid')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* SLIDE VIEW */}
      {viewMode === 'slide' ? (
        <div className="space-y-6">
          <div className="relative w-full max-w-3xl mx-auto rounded-3xl overflow-hidden bg-white border border-[#E3ECEA] shadow-[0_12px_36px_rgba(24,32,38,0.06)] p-4 sm:p-6">
            <div className="relative aspect-square max-h-[440px] sm:max-h-[480px] w-full mx-auto rounded-2xl overflow-hidden bg-[#F7FAF9] border border-[#EEF4F3] flex items-center justify-center">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 flex items-center justify-center p-3"
                >
                  <img
                    src={OZONEXPRESS_IMAGES[currentIndex].url}
                    alt={OZONEXPRESS_IMAGES[currentIndex].title}
                    referrerPolicy="no-referrer"
                    onError={onImageError}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain select-none rounded-xl"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/95 hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] hover:border-[#629F96] shadow-md transition-all z-20 cursor-pointer"
                aria-label="Diapositive précédente"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 rtl:rotate-180" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/95 hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] hover:border-[#629F96] shadow-md transition-all z-20 cursor-pointer"
                aria-label="Diapositive suivante"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 rtl:rotate-180" />
              </button>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="absolute top-3 right-3 p-2.5 rounded-full bg-white/95 hover:bg-[#EDF6F5] text-[#629F96] border border-[#DCE7E5] shadow-sm transition-colors z-20 cursor-pointer"
                title={t('gallery_click_zoom')}
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#182026]">
                  {OZONEXPRESS_IMAGES[currentIndex].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#55626B] line-clamp-1">
                  {OZONEXPRESS_IMAGES[currentIndex].description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-3 py-1.5 rounded-lg bg-[#F7FAF9] border border-[#DCE7E5] text-[#182026] hover:border-[#629F96] hover:text-[#629F96] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? t('gallery_pause') : t('gallery_play')}</span>
                </button>
                <span className="text-xs font-semibold text-[#4E8A81] px-2.5 py-1.5 rounded-lg bg-[#EDF6F5] border border-[#DCE7E5]">
                  {currentIndex + 1} / {OZONEXPRESS_IMAGES.length}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 overflow-x-auto py-2">
            {OZONEXPRESS_IMAGES.map((img, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer bg-[#F7FAF9] ${
                  currentIndex === idx
                    ? 'border-[#629F96] scale-105 shadow-md'
                    : 'border-[#E3ECEA] opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  referrerPolicy="no-referrer"
                  onError={onImageError}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {OZONEXPRESS_IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              onClick={() => {
                setCurrentIndex(idx);
                setIsLightboxOpen(true);
              }}
              className="group cursor-pointer rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] p-3.5 space-y-3 transition-all duration-300 shadow-[0_4px_20px_rgba(24,32,38,0.03)] hover:shadow-[0_12px_32px_rgba(98,159,150,0.12)]"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden bg-[#F7FAF9] border border-[#EEF4F3] flex items-center justify-center p-2">
                <img
                  src={img.url}
                  alt={img.title}
                  referrerPolicy="no-referrer"
                  onError={onImageError}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 rounded-lg"
                />
                <div className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/95 text-[#629F96] border border-[#DCE7E5] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="px-1">
                <h4 className="text-sm font-bold text-[#182026] group-hover:text-[#629F96] transition-colors">
                  {img.title}
                </h4>
                <p className="text-xs text-[#64717A] line-clamp-1">{img.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-[#E3ECEA] pb-4">
              <div>
                <h3 className="text-lg font-bold text-[#182026]">
                  {OZONEXPRESS_IMAGES[currentIndex].title}
                </h3>
                <span className="text-xs font-semibold text-[#629F96]">
                  {currentIndex + 1} {t('gallery_of')} {OZONEXPRESS_IMAGES.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="p-2.5 rounded-full bg-[#F7FAF9] text-[#182026] hover:text-[#629F96] border border-[#DCE7E5] hover:border-[#629F96] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center p-4">
              <img
                src={OZONEXPRESS_IMAGES[currentIndex].url}
                alt={OZONEXPRESS_IMAGES[currentIndex].title}
                referrerPolicy="no-referrer"
                onError={onImageError}
                decoding="async"
                className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-[0_16px_48px_rgba(24,32,38,0.12)] select-none"
              />

              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] shadow-lg transition-all cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] shadow-lg transition-all cursor-pointer"
              >
                <ChevronRight className="w-6 h-6 rtl:rotate-180" />
              </button>
            </div>

            <div className="text-center text-xs sm:text-sm text-[#55626B] max-w-xl mx-auto pt-2">
              {OZONEXPRESS_IMAGES[currentIndex].description}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
