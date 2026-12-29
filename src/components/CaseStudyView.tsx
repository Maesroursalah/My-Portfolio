import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CaseStudy } from '../types';
import { ExternalLink, Calendar, Layers, ArrowLeft, Globe, ArrowUpRight, Monitor, LayoutDashboard, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { onImageError } from '../lib/imgFallback';

interface CaseStudyViewProps {
  caseStudy: CaseStudy;
  onBack: () => void;
}

export const CaseStudyView: React.FC<CaseStudyViewProps> = ({ caseStudy, onBack }) => {
  const screenshots = Array.from(
    new Set(
      (caseStudy.screenshots && caseStudy.screenshots.length > 0
        ? caseStudy.screenshots
        : [caseStudy.heroImage, ...(caseStudy.gallery || [])]
      ).filter(Boolean)
    )
  );
  const dashboardShots = Array.from(
    new Set(
      (caseStudy.dashboardSpecs?.screenshots && caseStudy.dashboardSpecs.screenshots.length > 0
        ? caseStudy.dashboardSpecs.screenshots
        : caseStudy.dashboardSpecs?.previewImage
        ? [caseStudy.dashboardSpecs.previewImage]
        : []
      ).filter(Boolean)
    )
  );
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const [activeDashboardShot, setActiveDashboardShot] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isDashboardLightboxOpen, setIsDashboardLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveScreenshot(0);
    setActiveDashboardShot(0);
    setIsLightboxOpen(false);
    setIsDashboardLightboxOpen(false);
  }, [caseStudy]);

  useEffect(() => {
    if (!isLightboxOpen && !isDashboardLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
        setIsDashboardLightboxOpen(false);
      }
      if (isDashboardLightboxOpen && dashboardShots.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveDashboardShot((prev) => (prev + 1) % dashboardShots.length);
        }
        if (e.key === 'ArrowLeft') {
          setActiveDashboardShot((prev) => (prev - 1 + dashboardShots.length) % dashboardShots.length);
        }
      } else if (isLightboxOpen && screenshots.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveScreenshot((prev) => (prev + 1) % screenshots.length);
        }
        if (e.key === 'ArrowLeft') {
          setActiveScreenshot((prev) => (prev - 1 + screenshots.length) % screenshots.length);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, isDashboardLightboxOpen, screenshots.length, dashboardShots.length]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-8 z-10 relative">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-[#E3ECEA] pb-4">
        <button
          type="button"
          onClick={onBack}
          className="self-start inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-white hover:bg-[#EDF6F5] border border-[#DCE7E5] hover:border-[#629F96] text-[#182026] text-xs font-semibold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#629F96] rtl:rotate-180" />
          <span>Retour aux Projets</span>
        </button>

        {caseStudy.liveUrl && (
          <motion.a
            href={caseStudy.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="group relative overflow-hidden inline-flex items-center justify-between sm:justify-start gap-3.5 px-5 sm:px-6 py-3 rounded-2xl bg-gradient-to-r from-[#3D766E] via-[#629F96] to-[#4E8A81] text-white shadow-[0_12px_30px_rgba(78,138,129,0.34)] hover:shadow-[0_16px_40px_rgba(78,138,129,0.48)] ring-1 ring-white/25 cursor-pointer"
          >
            {/* Animated light sheen sweeping across the principal CTA */}
            <motion.span
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: ['-120%', '220%'] }}
              transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.8, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />

            <span className="relative z-10 flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 backdrop-blur-sm flex items-center justify-center shrink-0 group-hover:bg-white/25 transition-colors">
                <Globe className="w-4 h-4 text-white group-hover:rotate-12 transition-transform duration-300" />
              </span>

              <span className="flex flex-col text-left rtl:text-right leading-tight">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E6F3F1]">
                  Projet en Ligne
                </span>
                <span className="text-sm font-bold tracking-tight text-white">
                  Visiter le Site Web
                </span>
              </span>
            </span>

            <span className="relative z-10 ml-1 w-7 h-7 rounded-full bg-white text-[#3D766E] flex items-center justify-center shadow-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0">
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </span>
          </motion.a>
        )}
      </div>

      {/* Hero Header & Title */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-5"
      >
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#64717A] border-b border-[#EEF4F3] pb-4 font-medium">
          <span className="flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[#629F96]" />
            Client : <strong className="text-[#182026] font-semibold">{caseStudy.client}</strong>
          </span>
          <span aria-hidden="true" className="text-[#C7D6D4]">·</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#629F96]" />
            Année : <strong className="text-[#182026] font-semibold tabular-nums">{caseStudy.year}</strong>
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#182026]">
          {caseStudy.title}
        </h1>

        <p className="text-lg sm:text-xl text-[#55626B] max-w-4xl leading-relaxed">
          {caseStudy.summary}
        </p>

        {/* Project Specification Metadata Table */}
        {(caseStudy.projectType || caseStudy.industry || caseStudy.targetAudience || caseStudy.coreFocus) && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl bg-[#F7FAF9] border border-[#E3ECEA] text-xs">
            {caseStudy.projectType && (
              <div className="space-y-1">
                <span className="font-semibold text-[#629F96] block">Type de Projet</span>
                <span className="text-[#182026] font-medium text-sm">{caseStudy.projectType}</span>
              </div>
            )}
            {caseStudy.industry && (
              <div className="space-y-1">
                <span className="font-semibold text-[#629F96] block">Secteur</span>
                <span className="text-[#182026] font-medium text-sm">{caseStudy.industry}</span>
              </div>
            )}
            {caseStudy.targetAudience && (
              <div className="space-y-1">
                <span className="font-semibold text-[#629F96] block">Public Cible</span>
                <span className="text-[#182026] font-medium text-sm">{caseStudy.targetAudience}</span>
              </div>
            )}
            {caseStudy.coreFocus && (
              <div className="space-y-1">
                <span className="font-semibold text-[#629F96] block">Axe Principal</span>
                <span className="text-[#182026] font-medium text-sm">{caseStudy.coreFocus}</span>
              </div>
            )}
          </div>
        )}
      </motion.div>

      {/* WEBSITE SCREENSHOTS SHOWCASE ZONE */}
      {screenshots.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          aria-label="Captures d'Écran du Site"
          className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] shadow-[0_6px_28px_rgba(24,32,38,0.04)] space-y-4 sm:space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#EDF6F5] border border-[#DCE7E5] text-[#629F96] flex items-center justify-center shrink-0">
                <Monitor className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#182026] leading-tight">
                  Captures d&apos;Écran du Site
                </h2>
                <p className="text-xs text-[#64717A]">
                  Aperçus visuels de l&apos;interface &amp; boutique en ligne
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#4E8A81] px-2.5 py-1 rounded-lg bg-[#EDF6F5] border border-[#DCE7E5] tabular-nums">
                {activeScreenshot + 1} / {screenshots.length}
              </span>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7FAF9] hover:bg-[#EDF6F5] border border-[#DCE7E5] hover:border-[#629F96] text-xs font-semibold text-[#182026] hover:text-[#4E8A81] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#629F96]" />
                <span className="hidden sm:inline">Agrandir</span>
              </button>
            </div>
          </div>

          {/* Browser-Framed Main Screenshot Stage */}
          <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-[#DCE7E5] bg-[#F7FAF9] shadow-inner">
            {/* Minimal Browser Top Chrome */}
            <div className="px-4 py-2 bg-white border-b border-[#E3ECEA] flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DCE7E5]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#DCE7E5]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#629F96]/60" />
              </div>
              <div className="flex-1 max-w-md mx-auto px-3 py-1 rounded-lg bg-[#F7FAF9] border border-[#EEF4F3] text-[11px] font-mono text-[#64717A] truncate text-center">
                {caseStudy.liveUrl || `${caseStudy.title.toLowerCase()}.app`}
              </div>
              <div className="text-[11px] font-medium text-[#64717A] hidden sm:block shrink-0 tabular-nums">
                Vue {String(activeScreenshot + 1).padStart(2, '0')}
              </div>
            </div>

            {/* Active Screenshot Image */}
            <div className="relative h-[220px] sm:h-[340px] lg:h-[400px] max-h-[50vh] w-full bg-[#F2F8F7] p-2 sm:p-3 overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={screenshots[activeScreenshot]}
                  src={screenshots[activeScreenshot]}
                  alt={`${caseStudy.title} capture ${activeScreenshot + 1}`}
                  referrerPolicy="no-referrer"
                  onError={onImageError}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setIsLightboxOpen(true)}
                  className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg cursor-zoom-in select-none"
                />
              </AnimatePresence>

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveScreenshot((prev) => (prev - 1 + screenshots.length) % screenshots.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/95 hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] hover:border-[#629F96] shadow-md transition-all cursor-pointer"
                    aria-label="Capture précédente"
                  >
                    <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveScreenshot((prev) => (prev + 1) % screenshots.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/95 hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] hover:border-[#629F96] shadow-md transition-all cursor-pointer"
                    aria-label="Capture suivante"
                  >
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.section>
      )}

      {/* 1. PROJECT OVERVIEW */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] shadow-[0_4px_20px_rgba(24,32,38,0.03)] space-y-2.5 sm:space-y-3">
        <h3 className="text-lg sm:text-xl font-bold text-[#182026]">
          01. Aperçu du Projet
        </h3>
        <p className="text-sm sm:text-base text-[#55626B] leading-relaxed">
          {caseStudy.process}
        </p>
      </div>

      {/* DASHBOARD ADMIN & CONTRÔLE PRODUITS SECTION */}
      {caseStudy.dashboardSpecs && (
        <section
          aria-label={caseStudy.dashboardSpecs.title}
          className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#F4FAF9] via-white to-[#EDF6F5] border border-[#9CC6C0] shadow-[0_8px_30px_rgba(78,138,129,0.08)] space-y-5 sm:space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCECE9] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#629F96] text-white flex items-center justify-center shrink-0 shadow-sm">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#182026] leading-tight">
                  {caseStudy.dashboardSpecs.title}
                </h3>
                <p className="text-xs font-medium text-[#4E8A81]">
                  {caseStudy.dashboardSpecs.subtitle}
                </p>
              </div>
            </div>

            {dashboardShots.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#4E8A81] px-2.5 py-1 rounded-lg bg-white border border-[#DCE7E5] tabular-nums">
                  {activeDashboardShot + 1} / {dashboardShots.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIsDashboardLightboxOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#EDF6F5] border border-[#DCE7E5] hover:border-[#629F96] text-xs font-semibold text-[#182026] hover:text-[#4E8A81] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#629F96]" />
                  <span className="hidden sm:inline">Agrandir</span>
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {dashboardShots.length > 0 && (
              <div className="lg:col-span-6 space-y-3 relative">
                <div className="relative rounded-2xl overflow-hidden border border-[#DCE7E5] bg-[#F2F8F7] shadow-sm">
                  <button
                    type="button"
                    onClick={() => setIsDashboardLightboxOpen(true)}
                    className="group relative w-full aspect-[16/10] p-2 cursor-zoom-in flex items-center justify-center"
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={dashboardShots[activeDashboardShot]}
                        src={dashboardShots[activeDashboardShot]}
                        alt={`${caseStudy.title} — Tableau de Bord Contrôle Produits (${activeDashboardShot + 1})`}
                        referrerPolicy="no-referrer"
                        onError={onImageError}
                        initial={{ opacity: 0, scale: 0.99 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.99 }}
                        transition={{ duration: 0.2 }}
                        className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-300 select-none"
                      />
                    </AnimatePresence>
                  </button>

                  {dashboardShots.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDashboardShot(
                            (prev) => (prev - 1 + dashboardShots.length) % dashboardShots.length
                          )
                        }
                        aria-label="Capture dashboard précédente"
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/95 hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] hover:border-[#629F96] shadow-md transition-all cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDashboardShot((prev) => (prev + 1) % dashboardShots.length)
                        }
                        aria-label="Capture dashboard suivante"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/95 hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] hover:border-[#629F96] shadow-md transition-all cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                      </button>
                    </>
                  )}
                </div>

                {dashboardShots.length > 1 && (
                  <p className="text-[11px] text-[#64717A] tabular-nums">
                    Capture Dashboard {String(activeDashboardShot + 1).padStart(2, '0')} sur {dashboardShots.length}
                  </p>
                )}
              </div>
            )}

            <div className={`${dashboardShots.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-5`}>
              <p className="text-sm sm:text-base text-[#55626B] leading-relaxed">
                {caseStudy.dashboardSpecs.summary}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4 pt-3 border-t border-[#DCECE9]">
                {caseStudy.dashboardSpecs.highlights.map((hl, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <span className="text-xs text-[#64717A] block">{hl.label}</span>
                    <span className="text-sm font-bold text-[#182026] tabular-nums">{hl.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#DCECE9]">
            {caseStudy.dashboardSpecs.modules.map((mod, idx) => (
              <div key={idx} className="space-y-1.5">
                <h4 className="text-sm font-bold text-[#182026] flex items-center gap-2">
                  <span className="text-[#629F96] tabular-nums">0{idx + 1}.</span>
                  <span>{mod.title}</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#55626B] leading-relaxed">
                  {mod.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 2. DESIGN SYSTEM & BRAND IDENTITY */}
      {caseStudy.designSystemSpecs && (
        <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] shadow-[0_4px_20px_rgba(24,32,38,0.03)] space-y-3.5 sm:space-y-4">
          <h3 className="text-lg sm:text-xl font-bold text-[#182026]">
            02. Design System &amp; Identité de Marque
          </h3>
          <p className="text-sm sm:text-base text-[#55626B] leading-relaxed">
            {caseStudy.designSystemSpecs.summary}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
            {caseStudy.designSystemSpecs.colors.map((c, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA]">
                <div
                  className="w-10 h-10 rounded-xl border border-[#DCE7E5] shrink-0 shadow-inner"
                  style={{ backgroundColor: c.hex }}
                />
                <div className="min-w-0">
                  <span className="text-sm font-bold text-[#182026] block">{c.name}</span>
                  <span className="text-xs font-mono text-[#629F96] break-all">{c.role} ({c.hex})</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#64717A] italic">
            {caseStudy.designSystemSpecs.footerNote}
          </p>
        </div>
      )}

      {/* 3. THE CHALLENGE & CORE SOLUTIONS */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] shadow-[0_4px_20px_rgba(24,32,38,0.03)] space-y-4 sm:space-y-5">
        <h3 className="text-lg sm:text-xl font-bold text-[#182026]">
          03. Le Défi &amp; Solutions Clés
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-1.5 sm:space-y-2">
            <span className="text-xs font-bold text-[#55626B] uppercase tracking-wider block">Le Défi</span>
            <p className="text-sm text-[#55626B] leading-relaxed">
              {caseStudy.problem}
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-[#EDF6F5] border border-[#DCECE9] space-y-1.5 sm:space-y-2">
            <span className="text-xs font-bold text-[#4E8A81] uppercase tracking-wider block">Solution Principale</span>
            <p className="text-sm text-[#182026] leading-relaxed">
              {caseStudy.solution}
            </p>
          </div>
        </div>
      </div>

      {/* 4. MY ROLE */}
      {caseStudy.myRoleSpecs && (
        <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] shadow-[0_4px_20px_rgba(24,32,38,0.03)] space-y-3.5 sm:space-y-4">
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-bold text-[#182026]">
              04. Mon Rôle — {caseStudy.myRoleSpecs.title}
            </h3>
            <p className="text-sm text-[#55626B]">
              {caseStudy.myRoleSpecs.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-1 sm:pt-2">
            {caseStudy.myRoleSpecs.responsibilities.map((resp, idx) => (
              <div key={idx} className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-1">
                <span className="text-xs font-bold text-[#629F96] block">{resp.title}</span>
                <p className="text-xs text-[#55626B] leading-relaxed">{resp.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. KEY PLATFORM FEATURES */}
      {caseStudy.keyPlatformFeatures && caseStudy.keyPlatformFeatures.length > 0 && (
        <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] shadow-[0_4px_20px_rgba(24,32,38,0.03)] space-y-3.5 sm:space-y-4">
          <h3 className="text-lg sm:text-xl font-bold text-[#182026]">
            05. Fonctionnalités Clés de la Plateforme
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {caseStudy.keyPlatformFeatures.map((feat, idx) => (
              <div key={idx} className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-1.5">
                <h4 className="text-sm font-bold text-[#182026] flex items-center gap-2">
                  <span className="text-[#629F96] tabular-nums">0{idx + 1}.</span>
                  {feat.title}
                </h4>
                <p className="text-xs text-[#55626B] leading-relaxed">{feat.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. PROJECT RESULTS & STRATEGIC TAKEAWAYS */}
      {caseStudy.strategicTakeaway && (
        <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] shadow-[0_4px_20px_rgba(24,32,38,0.03)] space-y-3.5 sm:space-y-4">
          <h3 className="text-lg sm:text-xl font-bold text-[#182026]">
            06. Résultats du Projet &amp; Enseignements Stratégiques
          </h3>
          <p className="text-sm sm:text-base text-[#55626B] leading-relaxed">
            {caseStudy.strategicTakeaway.summary}
          </p>
          <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-[#EDF6F5] border border-[#DCECE9] space-y-1.5">
            <span className="text-xs font-bold text-[#4E8A81] uppercase tracking-wider block">Enseignement Clé de Croissance</span>
            <p className="text-sm text-[#182026] leading-relaxed italic">
              &laquo;&nbsp;{caseStudy.strategicTakeaway.keyGrowthTakeaway}&nbsp;&raquo;
            </p>
          </div>
        </div>
      )}

      {/* Bottom Action Footer Links */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-6 pt-5 sm:pt-6 border-t border-[#E3ECEA]">
        <div>
          {caseStudy.liveUrl && (
            <a
              href={caseStudy.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[46px] px-7 py-3.5 rounded-full bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-sm inline-flex items-center justify-center gap-2.5 transition-all shadow-sm"
            >
              <span>Voir le Site en Ligne</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={onBack}
          className="w-full sm:w-auto min-h-[46px] px-7 py-3.5 rounded-full bg-white border border-[#DCE7E5] hover:border-[#629F96] text-[#182026] font-semibold text-xs transition-all cursor-pointer flex items-center justify-center"
        >
          Retour aux Projets
        </button>
      </div>

      {/* Fullscreen Screenshot Lightbox */}
      <AnimatePresence>
        {((isLightboxOpen && screenshots.length > 0) || (isDashboardLightboxOpen && dashboardShots.length > 0)) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-[#E3ECEA] pb-4">
              <div>
                <h3 className="text-lg font-bold text-[#182026]">
                  {isDashboardLightboxOpen
                    ? `${caseStudy.title} — Dashboard Capture ${String(activeDashboardShot + 1).padStart(2, '0')}`
                    : `${caseStudy.title} — Capture ${String(activeScreenshot + 1).padStart(2, '0')}`}
                </h3>
                <span className="text-xs font-semibold text-[#629F96] tabular-nums">
                  {isDashboardLightboxOpen
                    ? `${activeDashboardShot + 1} sur ${dashboardShots.length}`
                    : `${activeScreenshot + 1} sur ${screenshots.length}`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsLightboxOpen(false);
                  setIsDashboardLightboxOpen(false);
                }}
                className="p-2.5 rounded-full bg-[#F7FAF9] text-[#182026] hover:text-[#629F96] border border-[#DCE7E5] hover:border-[#629F96] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center p-4">
              <img
                src={isDashboardLightboxOpen ? dashboardShots[activeDashboardShot] : screenshots[activeScreenshot]}
                alt={
                  isDashboardLightboxOpen
                    ? `${caseStudy.title} dashboard plein écran ${activeDashboardShot + 1}`
                    : `${caseStudy.title} capture plein écran ${activeScreenshot + 1}`
                }
                referrerPolicy="no-referrer"
                onError={onImageError}
                decoding="async"
                className="max-w-full max-h-[78vh] object-contain rounded-2xl shadow-[0_16px_48px_rgba(24,32,38,0.12)] border border-[#E3ECEA] select-none"
              />

              {(isDashboardLightboxOpen ? dashboardShots.length > 1 : screenshots.length > 1) && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      isDashboardLightboxOpen
                        ? setActiveDashboardShot((prev) => (prev - 1 + dashboardShots.length) % dashboardShots.length)
                        : setActiveScreenshot((prev) => (prev - 1 + screenshots.length) % screenshots.length)
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] shadow-lg transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      isDashboardLightboxOpen
                        ? setActiveDashboardShot((prev) => (prev + 1) % dashboardShots.length)
                        : setActiveScreenshot((prev) => (prev + 1) % screenshots.length)
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white hover:bg-[#629F96] text-[#182026] hover:text-white border border-[#DCE7E5] shadow-lg transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6 rtl:rotate-180" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
