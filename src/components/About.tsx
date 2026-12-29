import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Palette,
  Code,
  Zap,
  Smartphone,
  MessageCircle,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Compass,
  FileCode2,
  Wrench,
  Lightbulb
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from './LanguageContext';

export const About: React.FC = () => {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="about" className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-14 z-10 relative">
      {/* Section Header */}
      <div className="border-b border-[#E3ECEA] pb-4 sm:pb-6">
        <h2 className="text-2xl sm:text-5xl font-bold tracking-tight text-[#182026]">
          {t('about_title')}
        </h2>
      </div>

      {/* Hero Narrative & Introduction Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch"
      >
        {/* Main Intro Hero Box */}
        <div className="lg:col-span-12 p-5 sm:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#EDF6F5] via-[#F6FBFA] to-white border border-[#DCECE9] shadow-[0_6px_28px_rgba(24,32,38,0.04)] flex flex-col justify-between space-y-5 sm:space-y-6">
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#629F96]">
              <span>SALAH EDDINE MESROUR</span>
              <span aria-hidden="true" className="text-[#B8CECA]">·</span>
              <span className="text-[#64717A]">{t('about_location')}</span>
            </div>

            <h3 className="text-xl sm:text-4xl font-bold text-[#182026] leading-tight tracking-tight">
              {t('about_greeting_prefix')} <span className="text-[#629F96]">{t('about_greeting_name')}</span>.
            </h3>

            <p className="text-sm sm:text-xl text-[#3A464E] leading-relaxed max-w-4xl">
              {t('about_quote')}
            </p>
          </div>

          <div className="pt-4 sm:pt-5 border-t border-[#DCECE9] flex flex-wrap gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-[#55626B]">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#629F96] shrink-0" />
              <span>{t('about_tag_brand')}</span>
            </div>
            <div className="flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-[#629F96] shrink-0" />
              <span>{t('about_tag_web')}</span>
            </div>
          </div>
        </div>

        {/* Narrative & Approach Side Boxes */}
        <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="p-5 sm:p-7 rounded-2xl bg-white border border-[#E3ECEA] space-y-2.5 sm:space-y-3 shadow-[0_4px_20px_rgba(24,32,38,0.03)]">
            <div className="flex items-center gap-2.5 text-[#629F96] text-xs font-bold uppercase tracking-wider">
              <div className="p-2 rounded-lg bg-[#EDF6F5]">
                <Lightbulb className="w-4 h-4" />
              </div>
              <span>{t('about_bespoke_title')}</span>
            </div>
            <p className="text-sm sm:text-base text-[#55626B] leading-relaxed">
              {t('about_bespoke_desc')}
            </p>
          </div>

          <div className="p-5 sm:p-7 rounded-2xl bg-white border border-[#E3ECEA] space-y-2.5 sm:space-y-3 shadow-[0_4px_20px_rgba(24,32,38,0.03)]">
            <div className="flex items-center gap-2.5 text-[#629F96] text-xs font-bold uppercase tracking-wider">
              <div className="p-2 rounded-lg bg-[#EDF6F5]">
                <Compass className="w-4 h-4" />
              </div>
              <span>{t('about_structural_title')}</span>
            </div>
            <p className="text-sm sm:text-base text-[#55626B] leading-relaxed">
              {t('about_structural_desc')}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Core Skills & Technologies Showcase */}
      <div className="space-y-5 sm:space-y-8 pt-2 sm:pt-4">
        <div className="space-y-1.5 sm:space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#629F96] uppercase tracking-wider">
            <Wrench className="w-4 h-4" />
            <span>{t('about_toolkit_kicker')}</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-bold text-[#182026] tracking-tight">
            {t('about_toolkit_title')}
          </h3>
          <p className="text-[#55626B] text-sm sm:text-base max-w-3xl">
            {t('about_toolkit_desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
          {/* Brand Identity & Design */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] hover:border-[#629F96] space-y-4 sm:space-y-6 shadow-[0_4px_24px_rgba(24,32,38,0.03)] transition-colors"
          >
            <div className="flex items-center gap-3 border-b border-[#EEF4F3] pb-3.5 sm:pb-4">
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#EDF6F5] text-[#629F96] border border-[#DCECE9]">
                <Palette className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-lg sm:text-xl font-bold text-[#182026]">
                  {t('about_design_toolkit_title')}
                </h4>
                <span className="text-xs text-[#7A8790] font-medium block">{t('about_design_toolkit_sub')}</span>
              </div>
            </div>

            <div className="space-y-2.5 sm:space-y-3.5">
              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#629F96]">
                    Design Vectoriel &amp; Identité
                  </span>
                  <span className="text-[11px] font-medium text-[#7A8790]">
                    Adobe Illustrator
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#182026]">
                  Logos, Chartes Graphiques, Directives de Marque &amp; Actifs Vectoriels
                </p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#629F96]">
                    Visuels &amp; Compositing
                  </span>
                  <span className="text-[11px] font-medium text-[#7A8790]">
                    Adobe Photoshop
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#182026]">
                  Retouche d&apos;Images, Concepts Visuels &amp; Compositing Digital
                </p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#629F96]">
                    Prototypage UI/UX
                  </span>
                  <span className="text-[11px] font-medium text-[#7A8790]">
                    Figma
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#182026]">
                  Maquettes d&apos;Interfaces, Wireframing &amp; Design Systems
                </p>
              </div>
            </div>
          </motion.div>

          {/* Web Development & Architecture */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] hover:border-[#629F96] space-y-4 sm:space-y-6 shadow-[0_4px_24px_rgba(24,32,38,0.03)] transition-colors"
          >
            <div className="flex items-center gap-3 border-b border-[#EEF4F3] pb-3.5 sm:pb-4">
              <div className="p-2.5 sm:p-3 rounded-xl bg-[#EDF6F5] text-[#629F96] border border-[#DCECE9]">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-lg sm:text-xl font-bold text-[#182026]">
                  {t('about_dev_toolkit_title')}
                </h4>
                <span className="text-xs text-[#7A8790] font-medium block">{t('about_dev_toolkit_sub')}</span>
              </div>
            </div>

            <div className="space-y-2.5 sm:space-y-3.5">
              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#629F96]">
                    Ingénierie Front-End
                  </span>
                  <span className="text-[11px] font-medium text-[#7A8790]">
                    Frameworks UI
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#182026]">
                  HTML5, CSS3, JavaScript Moderne (ES6+), Tailwind CSS
                </p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#629F96]">
                    Back-End &amp; Logique
                  </span>
                  <span className="text-[11px] font-medium text-[#7A8790]">
                    Serveur &amp; APIs
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#182026]">
                  Node.js, Architecture JavaScript Sur Mesure, Intégration d&apos;APIs
                </p>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#629F96]">
                    Environnement &amp; Versionning
                  </span>
                  <span className="text-[11px] font-medium text-[#7A8790]">
                    Pipeline Dev
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#182026]">
                  VS Code, Git, GitHub
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Philosophy Grid */}
      <div className="space-y-8 pt-6 border-t border-[#E3ECEA]">
        <div className="space-y-1.5">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#182026] tracking-tight">
            {t('about_principles_title')}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="p-7 rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] transition-all duration-300 space-y-4 shadow-[0_4px_20px_rgba(24,32,38,0.03)] flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[#EDF6F5] text-[#629F96] border border-[#DCECE9] w-fit">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="text-xl font-bold text-[#182026]">
                {t('about_perf_title')}
              </h4>
              <p className="text-sm text-[#55626B] leading-relaxed">
                {t('about_perf_desc')}
              </p>
            </div>
            <div className="pt-3 border-t border-[#EEF4F3] text-xs font-semibold text-[#629F96]">
              Chargement Ultra-Rapide &amp; Fluide
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="p-7 rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] transition-all duration-300 space-y-4 shadow-[0_4px_20px_rgba(24,32,38,0.03)] flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[#EDF6F5] text-[#629F96] border border-[#DCECE9] w-fit">
                <Smartphone className="w-5 h-5" />
              </div>
              <h4 className="text-xl font-bold text-[#182026]">
                {t('about_responsive_title')}
              </h4>
              <p className="text-sm text-[#55626B] leading-relaxed">
                {t('about_responsive_desc')}
              </p>
            </div>
            <div className="pt-3 border-t border-[#EEF4F3] text-xs font-semibold text-[#629F96]">
              Précision Pixel-Perfect sur Tous Écrans
            </div>
          </motion.div>
        </div>
      </div>

      {/* Call to Action Box: Let's Build Something Amazing Together */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="p-5 sm:p-12 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#EDF6F5] via-[#F4FAF9] to-[#FFFFFF] border border-[#DCECE9] shadow-[0_10px_36px_rgba(98,159,150,0.08)] space-y-5 sm:space-y-6"
      >
        <div className="max-w-3xl space-y-2 sm:space-y-3">
          <h3 className="text-xl sm:text-4xl font-bold text-[#182026] tracking-tight">
            {t('contact_title')}
          </h3>
          <p className="text-sm sm:text-lg text-[#55626B] leading-relaxed">
            {t('contact_subtitle')}
          </p>
        </div>

        {/* Contact CTA buttons (Full-width stack on narrow mobile) */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
          <a
            href={PERSONAL_INFO.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="min-h-[46px] px-6 py-3 rounded-full bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-sm transition-all shadow-[0_6px_20px_rgba(98,159,150,0.28)] flex items-center justify-center gap-2 group"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{t('chat_whatsapp')}</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="min-h-[46px] px-5 sm:px-6 py-3 rounded-full bg-white hover:bg-[#F7FAF9] border border-[#DCE7E5] hover:border-[#629F96] text-[#182026] font-semibold text-sm transition-all flex items-center justify-center gap-2 group shadow-sm"
          >
            <Mail className="w-4 h-4 text-[#629F96] shrink-0" />
            <span className="truncate">{PERSONAL_INFO.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="min-h-[44px] px-4 py-3 rounded-full bg-white hover:bg-[#EDF6F5] border border-[#DCE7E5] hover:border-[#629F96] text-[#55626B] font-medium text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            title="Copier l'e-mail dans le presse-papiers"
          >
            {copiedEmail ? (
              <>
                <Check className="w-4 h-4 text-[#4E8A81]" />
                <span className="text-[#4E8A81] font-semibold">{t('email_copied')}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#629F96]" />
                <span>{t('copy_email')}</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </section>
  );
};
