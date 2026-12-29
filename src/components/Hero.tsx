import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from './LanguageContext';
import { onImageError } from '../lib/imgFallback';

interface HeroProps {
  onNavigate?: (page: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();
  const heroRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.6]);

  const handleNav = (pageId: string) => {
    if (onNavigate) {
      onNavigate(pageId);
    } else {
      const el = document.querySelector(`#${pageId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const greetingText =
    language === 'ar'
      ? 'مرحباً، أنا مسرور صلاح الدين'
      : language === 'fr'
      ? 'Bonjour, je suis Salah Eddine'
      : "Hi, I'm Salah Eddine";

  const headlineLine1 =
    language === 'ar'
      ? 'أصمم هويات بصرية وأبني'
      : language === 'fr'
      ? 'Je Crée des Sites & Identités'
      : 'I Design Brands & Websites';

  const headlineAccent =
    language === 'ar'
      ? 'تجارب ويب متكاملة.'
      : language === 'fr'
      ? 'Qui Marquent les Esprits.'
      : 'That Create Impact.';

  const leadBio =
    language === 'ar'
      ? 'مصمم جرافيك ومطور ويب متكامل أجمع بين الإبداع البصري والهندسة البرمجية لبناء هويات وتجارب رقمية حديثة وسريعة.'
      : language === 'fr'
      ? 'Designer Graphique & Développeur Web alliant créativité visuelle et rigueur technique pour bâtir des expériences numériques performantes.'
      : 'A Graphic Designer & Web Developer blending visual storytelling with clean engineering to build modern, responsive, and high-performing digital experiences.';

  const btnSecondaryLabel =
    language === 'ar'
      ? 'تواصل معي'
      : language === 'fr'
      ? 'Me Contacter'
      : 'About & Contact';

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b lg:bg-gradient-to-br from-[#EAF5F3] via-[#F8FCFB] to-[#FFFFFF] border-b border-[#E3ECEA] lg:min-h-[calc(100vh-72px)] flex items-center"
    >
      {/* Mobile & Tablet Atmospheric Background Portrait Stage (Unboxed, feathered into canvas) */}
      <div className="lg:hidden pointer-events-none absolute top-0 inset-x-0 h-[330px] sm:h-[390px] z-0 overflow-hidden">
        {/* Subtle studio geometry behind portrait */}
        <div className="absolute left-1/2 -translate-x-1/2 top-2 w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] rounded-full border border-[#629F96]/20" />
        <div className="absolute left-1/2 -translate-x-1/2 top-7 w-[240px] h-[240px] sm:w-[285px] sm:h-[285px] rounded-full border border-dashed border-[#0D7366]/15" />

        {/* Feathered portrait frame */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[440px] h-full"
          style={{
            WebkitMaskImage: 'radial-gradient(ellipse 80% 82% at 50% 35%, #000000 48%, transparent 95%)',
            maskImage: 'radial-gradient(ellipse 80% 82% at 50% 35%, #000000 48%, transparent 95%)',
          }}
        >
          <img
            src="https://maesroursalah.github.io/portfolio/Modern%20Mint%20Portfolio%20Portrait.png"
            alt={PERSONAL_INFO.name}
            referrerPolicy="no-referrer"
            onError={onImageError}
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Bottom seamless dissolve into foreground typography */}
        <div className="absolute inset-x-0 bottom-0 h-44 sm:h-48 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/95 to-transparent" />
      </div>

      {/* Desktop Split Background Portrait (100% uncropped on lg+) */}
      <motion.div
        style={{ y, opacity }}
        className="hidden lg:flex pointer-events-none absolute inset-0 z-0 overflow-hidden justify-end items-center"
      >
        <div className="relative w-auto h-full aspect-square flex items-center justify-end">
          <img
            src="https://maesroursalah.github.io/portfolio/Modern%20Mint%20Portfolio%20Portrait.png"
            alt={PERSONAL_INFO.name}
            referrerPolicy="no-referrer"
            onError={onImageError}
            decoding="async"
            className="w-full h-full object-contain object-right"
          />
          <div className="absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[#F7FBFA] via-[#F7FBFA]/70 to-transparent rtl:left-auto rtl:right-0 rtl:bg-gradient-to-l" />
        </div>
      </motion.div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[240px] sm:pt-[280px] pb-8 lg:py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-4 sm:space-y-5 text-left rtl:text-right"
          >
            <p className="text-sm sm:text-base font-bold text-[#0D7366] tracking-wide drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)]">
              {greetingText}
            </p>

            <h1 className="text-[30px] leading-[1.12] sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#182026] [text-wrap:balance]">
              {headlineLine1}{' '}
              <span className="text-[#629F96] block sm:inline">{headlineAccent}</span>
            </h1>

            <p className="text-[15px] sm:text-lg text-[#55626B] leading-relaxed max-w-xl">
              {leadBio}
            </p>

            {/* Primary & Secondary Actions (Thumb-friendly on mobile) */}
            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleNav('work')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 sm:px-6 py-3 rounded-full bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-sm shadow-[0_6px_20px_rgba(98,159,150,0.28)] transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>{t('hero_view_works')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => handleNav('about')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 sm:px-6 py-3 rounded-full bg-white hover:bg-[#EDF6F5] text-[#182026] border border-[#DCE7E5] hover:border-[#629F96] font-semibold text-sm shadow-sm transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>{btnSecondaryLabel}</span>
              </button>
            </div>

            {/* Clean Unboxed Metadata Strip */}
            <div className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#55626B] font-medium">
              <span>{t('hero_city')}</span>
              <span aria-hidden="true" className="text-[#9CB7B3]">·</span>
              <span>{t('hero_tag_brand')}</span>
              <span aria-hidden="true" className="text-[#9CB7B3]">·</span>
              <span>{t('hero_tag_web')}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
