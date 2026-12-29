import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Maximize2, X, ChevronLeft, ChevronRight, Play, Pause, LayoutGrid, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { onImageError } from '../lib/imgFallback';

interface HabillageMotobikesGalleryViewProps {
  onBack: () => void;
}

type BikeModelFilter = 'ALL' | 'CR150' | 'MT05' | 'R1' | 'R1 CROSS PLAN' | 'SH HONDA' | 'MT-07' | 'TMAX';

interface MotobikeCoverItem {
  url: string;
  model: Exclude<BikeModelFilter, 'ALL'>;
  title: string;
  description: string;
}

export const HabillageMotobikesGalleryView: React.FC<HabillageMotobikesGalleryViewProps> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'slide' | 'grid'>('slide');
  const [selectedModel, setSelectedModel] = useState<BikeModelFilter>('ALL');

  const MOTOBIKE_COVERS: MotobikeCoverItem[] = [
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/R1/Gemini_Generated_Image_9de5bda9851cc26f.jpeg',
      model: 'R1',
      title: language === 'ar' ? 'Yamaha R1 — التصميم 01' : language === 'fr' ? 'Yamaha R1 — Design 01' : 'Yamaha R1 — Design 01',
      description: language === 'ar' ? 'طقم تغليف وتصميم جرافيكي رياضي لدراجة Yamaha R1' : language === 'fr' ? 'Kit déco et habillage intégral sur-mesure pour Yamaha R1' : 'Full custom racing decal kit & bodywork wrap for Yamaha R1',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/R1/Gemini_Generated_Image_fc93bdc2a8a1382a.jpeg',
      model: 'R1',
      title: language === 'ar' ? 'Yamaha R1 — التصميم 02' : language === 'fr' ? 'Yamaha R1 — Design 02' : 'Yamaha R1 — Design 02',
      description: language === 'ar' ? 'نسخة إضافية بتفاصيل لونية جريئة لهيكل Yamaha R1' : language === 'fr' ? 'Déclinaison graphique haute précision pour carénage Yamaha R1' : 'Alternate high-contrast fairing livery concept for Yamaha R1',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/R1%20CROSS%20PLAN/Gemini_Generated_Image_8d8f9e2b977d715d.jpeg',
      model: 'R1 CROSS PLAN',
      title: language === 'ar' ? 'R1 Crossplane — التصميم 01' : language === 'fr' ? 'R1 Crossplane — Design 01' : 'R1 Crossplane — Design 01',
      description: language === 'ar' ? 'تغليف مخصص مستوحى من الحلبات لدراجة R1 Crossplane' : language === 'fr' ? 'Habillage racing et lignes aérodynamiques pour R1 Crossplane' : 'Track-inspired aerodynamic livery wrap for R1 Crossplane',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/R1%20CROSS%20PLAN/Gemini_Generated_Image_cc3a31600c7b2657.jpeg',
      model: 'R1 CROSS PLAN',
      title: language === 'ar' ? 'R1 Crossplane — التصميم 02' : language === 'fr' ? 'R1 Crossplane — Design 02' : 'R1 Crossplane — Design 02',
      description: language === 'ar' ? 'توزيع هندسي متناسق على الخزان والجوانب لـ R1 Crossplane' : language === 'fr' ? 'Composition géométrique complète réservoir et flancs pour R1 Crossplane' : 'Geometric tank & side-fairing graphic layout for R1 Crossplane',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/tmax/Gemini_Generated_Image_932dbad1f3683593.jpeg',
      model: 'TMAX',
      title: language === 'ar' ? 'Yamaha TMAX — التصميم 01' : language === 'fr' ? 'Yamaha TMAX — Design 01' : 'Yamaha TMAX — Design 01',
      description: language === 'ar' ? 'تصميم تغليف فاخر ومخصص لسكوتر Yamaha TMAX' : language === 'fr' ? 'Kit déco urbain et sportif sur-mesure pour Yamaha TMAX' : 'Bespoke urban sport graphic wrap for Yamaha TMAX',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/tmax/Gemini_Generated_Image_8f55d3669415234a%20%281%29.jpeg',
      model: 'TMAX',
      title: language === 'ar' ? 'Yamaha TMAX — التصميم 02' : language === 'fr' ? 'Yamaha TMAX — Design 02' : 'Yamaha TMAX — Design 02',
      description: language === 'ar' ? 'لمسات جمالية حادة وخطوط عصرية لهيكل Yamaha TMAX' : language === 'fr' ? 'Habillage intégral aux finitions dynamiques pour Yamaha TMAX' : 'Precision fairing wrap finish crafted for Yamaha TMAX',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/mt07/Gemini_Generated_Image_69fa0dd491193c2b.jpeg',
      model: 'MT-07',
      title: language === 'ar' ? 'Yamaha MT-07 — التصميم 01' : language === 'fr' ? 'Yamaha MT-07 — Design 01' : 'Yamaha MT-07 — Design 01',
      description: language === 'ar' ? 'طقم ملصقات عصري يبرز خطوط دراجة Yamaha MT-07' : language === 'fr' ? 'Habillage agressif mettant en valeur les courbes de la MT-07' : 'Modern street-fighter decal kit accentuating MT-07 lines',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/mt07/Gemini_Generated_Image_6ccfd7e05c571933.jpeg',
      model: 'MT-07',
      title: language === 'ar' ? 'Yamaha MT-07 — التصميم 02' : language === 'fr' ? 'Yamaha MT-07 — Design 02' : 'Yamaha MT-07 — Design 02',
      description: language === 'ar' ? 'تباين لوني متكامل ومخصص لخزان وجوانب MT-07' : language === 'fr' ? 'Déclinaison graphique contrastée réservoir et écopes pour MT-07' : 'Contrasting tank & air-scoop wrap variation for MT-07',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/MT05/Gemini_Generated_Image_65d1a16d938b4d05.jpeg',
      model: 'MT05',
      title: language === 'ar' ? 'MT05 — التصميم 01' : language === 'fr' ? 'MT05 — Design 01' : 'MT05 — Design 01',
      description: language === 'ar' ? 'تصميم تغليف احترافي متكامل لدراجة MT05' : language === 'fr' ? 'Kit déco personnalisé et finitions vinyle pour MT05' : 'Custom vinyl wrap & graphic livery concept for MT05',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/SH%20HONDA/Gemini_Generated_Image_8625ae3fc6741d92.jpeg',
      model: 'SH HONDA',
      title: language === 'ar' ? 'Honda SH — التصميم 01' : language === 'fr' ? 'Honda SH — Design 01' : 'Honda SH — Design 01',
      description: language === 'ar' ? 'تصميم تغليف أنيق ومميز لدراجة Honda SH' : language === 'fr' ? 'Habillage élégant et protecteur sur-mesure pour Honda SH' : 'Clean custom body wrap styling for Honda SH',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/SH%20HONDA/Gemini_Generated_Image_ecf54a0116bca93d.jpeg',
      model: 'SH HONDA',
      title: language === 'ar' ? 'Honda SH — التصميم 02' : language === 'fr' ? 'Honda SH — Design 02' : 'Honda SH — Design 02',
      description: language === 'ar' ? 'نسخة إضافية بخطوط عصرية وتفاصيل متقنة لـ Honda SH' : language === 'fr' ? 'Variante graphique complète et harmonisée pour Honda SH' : 'Signature graphic wrap variation tailored for Honda SH',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/CR150/Gemini_Generated_Image_09b36628fb0d45d5.jpeg',
      model: 'CR150',
      title: language === 'ar' ? 'CR150 — التصميم 01' : language === 'fr' ? 'CR150 — Design 01' : 'CR150 — Design 01',
      description: language === 'ar' ? 'طقم ملصقات وتغليف قوي ومخصص لدراجة CR150' : language === 'fr' ? 'Kit déco dynamique prêt à imprimer pour CR150' : 'Custom racing graphic kit & full wrap for CR150',
    },
    {
      url: 'https://maesroursalah.github.io/portfolio/designed/CR150/Gemini_Generated_Image_465bee09e137b057.jpeg',
      model: 'CR150',
      title: language === 'ar' ? 'CR150 — التصميم 02' : language === 'fr' ? 'CR150 — Design 02' : 'CR150 — Design 02',
      description: language === 'ar' ? 'تشكيلة لونية جريئة ومطبوعات عالية الجودة لـ CR150' : language === 'fr' ? 'Version alternative haute visibilité pour CR150' : 'High-impact alternate wrap concept for CR150',
    },
  ];

  const modelTabs: { id: BikeModelFilter; label: string }[] = [
    { id: 'ALL', label: language === 'ar' ? 'الكل' : language === 'fr' ? 'Tous' : 'All' },
    { id: 'R1', label: 'R1' },
    { id: 'R1 CROSS PLAN', label: 'R1 Cross Plan' },
    { id: 'TMAX', label: 'TMAX' },
    { id: 'MT-07', label: 'MT-07' },
    { id: 'MT05', label: 'MT05' },
    { id: 'SH HONDA', label: 'SH Honda' },
    { id: 'CR150', label: 'CR150' },
  ];

  const filteredCovers = selectedModel === 'ALL'
    ? MOTOBIKE_COVERS
    : MOTOBIKE_COVERS.filter((item) => item.model === selectedModel);

  const safeIndex = currentIndex < filteredCovers.length ? currentIndex : 0;
  const activeItem = filteredCovers[safeIndex] || MOTOBIKE_COVERS[0];

  const handleModelChange = (model: BikeModelFilter) => {
    setSelectedModel(model);
    setDirection(0);
    setCurrentIndex(0);
  };

  const handleNext = useCallback(() => {
    if (filteredCovers.length === 0) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % filteredCovers.length);
  }, [filteredCovers.length]);

  const handlePrev = useCallback(() => {
    if (filteredCovers.length === 0) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + filteredCovers.length) % filteredCovers.length);
  }, [filteredCovers.length]);

  const goToSlide = (index: number) => {
    setDirection(index > safeIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isPlaying || isLightboxOpen || viewMode === 'grid' || filteredCovers.length <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, isLightboxOpen, viewMode, filteredCovers.length, handleNext]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.96,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
      },
    }),
  };

  return (
    <div className="py-7 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[85vh] space-y-6 sm:space-y-8">
      {/* Header & Controls */}
      <div className="space-y-4 sm:space-y-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-white hover:bg-[#EDF6F5] border border-[#DCE7E5] hover:border-[#629F96] text-[#182026] text-xs font-semibold transition-all shadow-sm group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#629F96] group-hover:-translate-x-0.5 transition-transform rtl:rotate-180" />
          <span>{t('gallery_back_btn')}</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3ECEA] pb-5 sm:pb-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#629F96]">
              {t('cat_print')}
            </p>
            <h1 className="text-2xl sm:text-5xl font-extrabold text-[#182026] tracking-tight">
              HABILLAGE MOTOBIKES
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

        {/* Model Filter Bar (Horizontal swipeable rail on mobile) */}
        <div className="flex sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar p-1.5 rounded-2xl bg-[#F2F8F7] border border-[#DCE7E5]">
          {modelTabs.map((tab) => {
            const isActive = selectedModel === tab.id;
            const count = tab.id === 'ALL'
              ? MOTOBIKE_COVERS.length
              : MOTOBIKE_COVERS.filter((item) => item.model === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleModelChange(tab.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white text-[#182026] border border-[#DCE7E5] shadow-sm'
                    : 'text-[#55626B] hover:text-[#182026]'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[11px] tabular-nums ${isActive ? 'text-[#629F96]' : 'text-[#7A8790]'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SLIDE VIEW */}
      {viewMode === 'slide' ? (
        <div className="space-y-6">
          <div className="relative w-full max-w-3xl mx-auto rounded-3xl overflow-hidden bg-white border border-[#E3ECEA] shadow-[0_12px_36px_rgba(24,32,38,0.06)] p-4 sm:p-6">
            <div className="relative aspect-square max-h-[440px] sm:max-h-[480px] w-full mx-auto rounded-2xl overflow-hidden bg-[#F7FAF9] border border-[#EEF4F3] flex items-center justify-center">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={`${selectedModel}-${safeIndex}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 flex items-center justify-center p-3"
                >
                  <img
                    src={activeItem.url}
                    alt={activeItem.title}
                    referrerPolicy="no-referrer"
                    onError={onImageError}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain select-none rounded-xl"
                  />
                </motion.div>
              </AnimatePresence>

              {filteredCovers.length > 1 && (
                <>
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
                </>
              )}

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
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#629F96]">
                  {activeItem.model}
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-[#182026]">
                  {activeItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#55626B] line-clamp-1">
                  {activeItem.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {filteredCovers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="px-3 py-1.5 rounded-lg bg-[#F7FAF9] border border-[#DCE7E5] text-[#182026] hover:border-[#629F96] hover:text-[#629F96] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? t('gallery_pause') : t('gallery_play')}</span>
                  </button>
                )}
                <span className="text-xs font-semibold text-[#4E8A81] px-2.5 py-1.5 rounded-lg bg-[#EDF6F5] border border-[#DCE7E5] tabular-nums">
                  {safeIndex + 1} / {filteredCovers.length}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2.5 overflow-x-auto py-2">
            {filteredCovers.map((img, idx) => (
              <button
                type="button"
                key={img.url}
                onClick={() => goToSlide(idx)}
                className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer bg-[#F7FAF9] ${
                  safeIndex === idx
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
          {filteredCovers.map((img, idx) => (
            <motion.div
              key={img.url}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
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
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#629F96] block">
                  {img.model}
                </span>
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
                  {activeItem.title}
                </h3>
                <span className="text-xs font-semibold text-[#629F96] tabular-nums">
                  {safeIndex + 1} {t('gallery_of')} {filteredCovers.length}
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
                src={activeItem.url}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                onError={onImageError}
                loading="lazy"
                decoding="async"
                className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-[0_16px_48px_rgba(24,32,38,0.12)] select-none"
              />

              {filteredCovers.length > 1 && (
                <>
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
                </>
              )}
            </div>

            <div className="text-center text-xs sm:text-sm text-[#55626B] max-w-xl mx-auto pt-2">
              {activeItem.description}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
