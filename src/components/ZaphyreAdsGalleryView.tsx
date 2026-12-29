import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Video } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface ZaphyreAdsGalleryViewProps {
  onBack: () => void;
}

export const ZaphyreAdsGalleryView: React.FC<ZaphyreAdsGalleryViewProps> = ({ onBack }) => {
  const { t, language } = useLanguage();

  return (
    <div className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[75vh] space-y-8">
      {/* Top Navigation & Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#EDF6F5] border border-[#DCE7E5] hover:border-[#629F96] text-[#182026] text-xs font-semibold transition-all shadow-sm group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#629F96] group-hover:-translate-x-0.5 transition-transform rtl:rotate-180" />
          <span>{t('gallery_back_btn')}</span>
        </button>

        <div className="text-xs font-semibold text-[#64717A]">
          <span className="text-[#629F96]">{t('cat_social_media')}</span>
          <span className="mx-2 text-[#C7D6D4]">·</span>
          <span>
            {language === 'ar' ? 'مشروع فارغ' : language === 'fr' ? 'Projet vide' : 'Empty Project'}
          </span>
        </div>
      </div>

      {/* Project Header Banner */}
      <div className="space-y-2 border-b border-[#E3ECEA] pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#629F96]">
          ZAPHYRE PARFUMS · CAMPAGNE RÉSEAUX SOCIAUX
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#182026] tracking-tight">
          ZAPHYRE ADS
        </h1>
        <p className="text-sm sm:text-base text-[#55626B] max-w-3xl leading-relaxed">
          {language === 'ar'
            ? 'حملات إعلانية وتصاميم سوشيال ميديا ترويجية مخصصة لعلامة ZAPHYRE للعطور الفاخرة.'
            : language === 'fr'
            ? 'Campagnes publicitaires et créations pour réseaux sociaux pour la marque de luxe ZAPHYRE Parfums.'
            : 'High-impact social media advertising campaigns, motion videos, and promotional creatives tailored for ZAPHYRE Parfums.'}
        </p>
      </div>

      {/* Empty State Showcase Canvas */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-3xl bg-white border border-dashed border-[#C7DFDB] p-8 sm:p-16 text-center space-y-6 shadow-[0_8px_30px_rgba(24,32,38,0.04)] relative overflow-hidden"
      >
        <div className="relative z-10 max-w-lg mx-auto space-y-5">
          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-3xl bg-[#EDF6F5] border border-[#DCE7E5] flex items-center justify-center">
            <Video className="w-10 h-10 text-[#629F96] stroke-[1.5]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#182026]">
              {language === 'ar' ? 'المشروع فارغ حالياً' : language === 'fr' ? 'Projet Actuellement Vide' : 'Project Currently Empty'}
            </h2>
            <p className="text-xs sm:text-sm text-[#55626B] leading-relaxed">
              {language === 'ar'
                ? 'تم إنشاء مساحة مشروع ZAPHYRE ADS بنجاح وهي جاهزة لإضافة الفيديوهات الإعلانية والتصاميم الترويجية.'
                : language === 'fr'
                ? 'L’espace de projet ZAPHYRE ADS a été initialisé avec succès et est prêt à accueillir vos spots publicitaires et créations visuelles.'
                : 'The ZAPHYRE ADS project container is initialized and empty. Video commercials, ad banners, and motion creatives can be curated here.'}
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-xs transition-all shadow-[0_6px_20px_rgba(98,159,150,0.25)] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
              <span>{t('gallery_back_btn')}</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Project Meta Info Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-5 rounded-2xl bg-[#F7FAF9] border border-[#E3ECEA] space-y-1">
          <span className="text-[11px] font-semibold text-[#64717A] uppercase block">Client</span>
          <span className="text-base font-bold text-[#182026]">ZAPHYRE Parfums</span>
        </div>
        <div className="p-5 rounded-2xl bg-[#F7FAF9] border border-[#E3ECEA] space-y-1">
          <span className="text-[11px] font-semibold text-[#64717A] uppercase block">Catégorie</span>
          <span className="text-base font-bold text-[#182026]">{t('cat_social_media')}</span>
        </div>
        <div className="p-5 rounded-2xl bg-[#F7FAF9] border border-[#E3ECEA] space-y-1">
          <span className="text-[11px] font-semibold text-[#64717A] uppercase block">Format</span>
          <span className="text-base font-bold text-[#182026]">Vidéo Motion &amp; Publicités Sociales</span>
        </div>
      </div>
    </div>
  );
};
