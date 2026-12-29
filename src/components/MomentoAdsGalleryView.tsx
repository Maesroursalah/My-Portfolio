import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Maximize2, X, ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, LayoutGrid, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface MomentoAdsGalleryViewProps {
  onBack: () => void;
}

export const MomentoAdsGalleryView: React.FC<MomentoAdsGalleryViewProps> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'slide' | 'grid'>('slide');
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const mainVideoRef = useRef<HTMLVideoElement | null>(null);

  const MOMENTO_ADS_VIDEOS = [
    {
      url: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/momento%20ads/momento.webm',
      title: language === 'ar' ? 'إعلان فيديو مميز لعلامة Momento' : language === 'fr' ? 'Spot Vidéo de Marque Momento' : 'Momento Brand Video Ad',
      description: language === 'ar' ? 'إعلان حركي ديناميكي يعكس هوية العلامة التجارية بدقة وجاذبية' : language === 'fr' ? 'Publicité vidéo dynamique mettant en valeur l’identité de marque' : 'Dynamic motion ad showcasing signature brand identity'
    },
    {
      url: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/momento%20ads/270%20dhs.webm',
      title: language === 'ar' ? 'إعلان العرض الترويجي (270 درهم)' : language === 'fr' ? 'Offre Promotionnelle (270 DHS)' : 'Promotional Offer Ad (270 DHS)',
      description: language === 'ar' ? 'إعلان فيديو ترويجي عالي التحويل لمنصات التجارة الإلكترونية' : language === 'fr' ? 'Vidéo promotionnelle e-commerce à fort impact de conversion' : 'High-impact e-commerce promotional video ad'
    },
    {
      url: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/momento%20ads/%2B4.webm',
      title: language === 'ar' ? 'إعلان ميزات وقيمة المنتج' : language === 'fr' ? 'Spot Fonctionnalités & Valeur Produit' : 'Product Feature & Value Video Ad',
      description: language === 'ar' ? 'محتوى فيديو تفاعلي محسن لحملات التواصل الاجتماعي وزيادة المبيعات' : language === 'fr' ? 'Création vidéo engageante optimisée pour les flux sociaux' : 'Engaging motion creative optimized for social feed conversions'
    }
  ];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % MOMENTO_ADS_VIDEOS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + MOMENTO_ADS_VIDEOS.length) % MOMENTO_ADS_VIDEOS.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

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

  const togglePlay = () => {
    if (mainVideoRef.current) {
      if (isPlaying) {
        mainVideoRef.current.pause();
        setIsPlaying(false);
      } else {
        mainVideoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (mainVideoRef.current) {
      mainVideoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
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
              {t('cat_social_media')}
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#182026] tracking-tight">
              MOMENTO ADS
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
            <div className="relative aspect-[9/16] sm:aspect-square max-h-[500px] w-full mx-auto rounded-2xl overflow-hidden bg-[#F7FAF9] border border-[#EEF4F3] flex items-center justify-center">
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
                  <video
                    ref={mainVideoRef}
                    key={MOMENTO_ADS_VIDEOS[currentIndex].url}
                    src={MOMENTO_ADS_VIDEOS[currentIndex].url}
                    autoPlay
                    loop
                    playsInline
                    muted={isMuted}
                    className="w-full h-full object-contain rounded-xl"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/95 hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] hover:border-[#629F96] shadow-md transition-all z-20 cursor-pointer"
                aria-label="Vidéo précédente"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 rtl:rotate-180" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/95 hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] hover:border-[#629F96] shadow-md transition-all z-20 cursor-pointer"
                aria-label="Vidéo suivante"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 rtl:rotate-180" />
              </button>

              <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-2.5 rounded-full bg-white/95 hover:bg-[#EDF6F5] text-[#629F96] border border-[#DCE7E5] shadow-sm transition-colors cursor-pointer"
                  title={isMuted ? 'Activer le son' : 'Couper le son'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="p-2.5 rounded-full bg-white/95 hover:bg-[#EDF6F5] text-[#629F96] border border-[#DCE7E5] shadow-sm transition-colors cursor-pointer"
                  title={t('gallery_click_zoom')}
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#182026]">
                  {MOMENTO_ADS_VIDEOS[currentIndex].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#55626B] line-clamp-1">
                  {MOMENTO_ADS_VIDEOS[currentIndex].description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="px-3 py-1.5 rounded-lg bg-[#F7FAF9] border border-[#DCE7E5] text-[#182026] hover:border-[#629F96] hover:text-[#629F96] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? t('gallery_pause') : t('gallery_play')}</span>
                </button>
                <span className="text-xs font-semibold text-[#4E8A81] px-2.5 py-1.5 rounded-lg bg-[#EDF6F5] border border-[#DCE7E5]">
                  {currentIndex + 1} / {MOMENTO_ADS_VIDEOS.length}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 overflow-x-auto py-2">
            {MOMENTO_ADS_VIDEOS.map((vid, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`relative w-24 h-24 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-[#F7FAF9] cursor-pointer ${
                  currentIndex === idx
                    ? 'border-[#629F96] scale-105 shadow-md'
                    : 'border-[#E3ECEA] opacity-75 hover:opacity-100'
                }`}
              >
                <video
                  src={vid.url}
                  muted
                  playsInline
                  className="w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute inset-0 bg-[#182026]/20 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-[#629F96] shadow-sm">
                    <Play className="w-4 h-4 fill-current" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOMENTO_ADS_VIDEOS.map((vid, idx) => (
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
              <div className="relative aspect-[9/16] sm:aspect-square rounded-xl overflow-hidden bg-[#F7FAF9] border border-[#EEF4F3] flex items-center justify-center">
                <video
                  src={vid.url}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/95 text-[#629F96] border border-[#DCE7E5] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="px-1">
                <h4 className="text-sm font-bold text-[#182026] group-hover:text-[#629F96] transition-colors">
                  {vid.title}
                </h4>
                <p className="text-xs text-[#64717A] line-clamp-1">{vid.description}</p>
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
                  {MOMENTO_ADS_VIDEOS[currentIndex].title}
                </h3>
                <span className="text-xs font-semibold text-[#629F96]">
                  {currentIndex + 1} {t('gallery_of')} {MOMENTO_ADS_VIDEOS.length}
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
              <video
                key={MOMENTO_ADS_VIDEOS[currentIndex].url}
                src={MOMENTO_ADS_VIDEOS[currentIndex].url}
                autoPlay
                controls
                playsInline
                className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-[0_16px_48px_rgba(24,32,38,0.12)]"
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
              {MOMENTO_ADS_VIDEOS[currentIndex].description}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
