import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CASE_STUDIES, GRAPHIC_PROJECTS } from '../data/portfolioData';
import { CaseStudy } from '../types';
import { ArrowRight, ArrowUpRight, Code2, Palette, LayoutGrid, Video } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { onImageError } from '../lib/imgFallback';

interface SelectedWorkProps {
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
  onSelectGraphicProject?: (projectId: string) => void;
  onViewAll?: () => void;
}

type DisciplineFilter = 'all' | 'web' | 'graphic';

export const SelectedWork: React.FC<SelectedWorkProps> = ({
  onSelectCaseStudy,
  onSelectGraphicProject,
  onViewAll,
}) => {
  const { t, language } = useLanguage();
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineFilter>('all');
  const shouldReduceMotion = useReducedMotion();

  const headingLabel =
    language === 'ar' ? 'أبرز المشاريع' : language === 'fr' ? 'Projets Sélectionnés' : 'Featured Projects';
  const viewAllLabel =
    language === 'ar' ? 'عرض جميع الأعمال' : language === 'fr' ? 'Voir Tous les Projets' : 'View All Projects';

  const subtitleLabel =
    language === 'ar'
      ? 'مجموعة مختارة تجمع بين تطوير مواقع الويب والتجارة الإلكترونية وتصاميم الجرافيك والهويات البصرية.'
      : language === 'fr'
      ? 'Une vitrine complète réunissant développement web e-commerce, identités de marque et créations graphiques.'
      : 'A complete showcase bringing together full-stack web platforms, brand identities, and graphic design works.';

  const filterOptions: { id: DisciplineFilter; label: string; count: number; icon: React.FC<{ className?: string }> }[] = [
    {
      id: 'all',
      label: language === 'ar' ? 'الكل' : language === 'fr' ? 'Tous les Projets' : 'All Works',
      count: CASE_STUDIES.length + GRAPHIC_PROJECTS.length,
      icon: LayoutGrid,
    },
    {
      id: 'web',
      label: language === 'ar' ? 'تطوير الويب' : language === 'fr' ? 'Développement Web' : 'Web Development',
      count: CASE_STUDIES.length,
      icon: Code2,
    },
    {
      id: 'graphic',
      label: language === 'ar' ? 'التصميم الجرافيكي' : language === 'fr' ? 'Design Graphique' : 'Graphic Design',
      count: GRAPHIC_PROJECTS.length,
      icon: Palette,
    },
  ];

  const webHeading =
    language === 'ar' ? 'تطوير الويب والمتاجر الإلكترونية' : language === 'fr' ? 'Développement Web & E-Commerce' : 'Web Development & E-Commerce';
  const graphicHeading =
    language === 'ar' ? 'التصميم الجرافيكي والهويات البصرية' : language === 'fr' ? 'Design Graphique & Identité Visuelle' : 'Graphic Design & Visual Identity';
  const openProjectLabel =
    language === 'ar' ? 'استعراض المشروع' : language === 'fr' ? 'Ouvrir le projet' : 'Open project';

  const showWeb = activeDiscipline === 'all' || activeDiscipline === 'web';
  const showGraphic = activeDiscipline === 'all' || activeDiscipline === 'graphic';

  return (
    <section id="work" className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 z-10 relative">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#182026]">
            {headingLabel}
          </h2>
          <p className="text-sm sm:text-base text-[#55626B] max-w-2xl leading-relaxed">
            {subtitleLabel}
          </p>
        </div>

        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#629F96] hover:text-[#4E8A81] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{viewAllLabel}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        )}
      </div>

      {/* Discipline Filter Bar (Horizontal swipeable on mobile, clean segmented control on desktop) */}
      <div className="flex sm:inline-flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1.5 rounded-2xl bg-[#F2F8F7] border border-[#DCE7E5] w-full sm:w-auto">
        {filterOptions.map((option) => {
          const isActive = activeDiscipline === option.id;
          const Icon = option.icon;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setActiveDiscipline(option.id)}
              className={`relative z-10 min-h-[42px] px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-colors duration-200 flex items-center gap-2 select-none cursor-pointer whitespace-nowrap shrink-0 ${
                isActive ? 'text-[#182026]' : 'text-[#55626B] hover:text-[#182026]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="selectedWorkTrackPill"
                  className="absolute inset-0 rounded-xl bg-white border border-[#DCE7E5] shadow-sm"
                  transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <Icon className={`relative z-10 w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#0D7366]' : 'text-[#7A8790]'}`} />
              <span className="relative z-10">{option.label}</span>
              <span className={`relative z-10 text-[11px] font-semibold tabular-nums ${isActive ? 'text-[#0D7366]' : 'text-[#7A8790]'}`}>
                ({option.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* 1. Web Development & Platforms */}
      {showWeb && (
        <div className="space-y-4">
          {activeDiscipline === 'all' && (
            <div className="flex items-center justify-between pt-1 border-b border-[#E3ECEA] pb-2.5">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#0D7366]" />
                <h3 className="text-base sm:text-lg font-bold text-[#182026]">{webHeading}</h3>
              </div>
              <span className="text-xs font-semibold text-[#64717A] tabular-nums">
                {CASE_STUDIES.length}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7">
            {CASE_STUDIES.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => onSelectCaseStudy(project)}
                className="group cursor-pointer rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] p-3.5 sm:p-4 space-y-3.5 sm:space-y-4 shadow-[0_4px_20px_rgba(24,32,38,0.03)] hover:shadow-[0_12px_32px_rgba(98,159,150,0.12)] transition-all duration-300 flex flex-col justify-between active:scale-[0.99]"
              >
                <div className="space-y-3 sm:space-y-4">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#F2F8F7] border border-[#E3ECEA]">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={onImageError}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>

                  <div className="px-0.5 sm:px-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base sm:text-xl font-bold text-[#182026] group-hover:text-[#629F96] transition-colors truncate">
                        {project.title}
                      </h3>
                      <span className="text-xs font-medium text-[#7A8790] tabular-nums shrink-0">
                        {project.year}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#64717A] font-medium">
                      <span>{project.category === 'Branding & Web' ? 'Identité & Web' : project.category}</span>
                      <span aria-hidden="true" className="text-[#C7D6D4]">·</span>
                      <span className="truncate">{project.client}</span>
                    </div>
                    {!project.isFeatured && (
                      <p className="text-xs sm:text-sm text-[#55626B] line-clamp-2 leading-relaxed pt-0.5">
                        {project.summary}
                      </p>
                    )}
                  </div>
                </div>

                {project.isFeatured && (
                  <div className="px-0.5 sm:px-1 pt-2.5 sm:pt-3 border-t border-[#EEF4F3] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#4E8A81]">
                      {openProjectLabel}
                    </span>
                    <span className="p-2 rounded-full bg-[#629F96] text-white group-hover:bg-[#4E8A81] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Graphic Design & Branding Works */}
      {showGraphic && (
        <div className="space-y-4">
          {activeDiscipline === 'all' && (
            <div className="flex items-center justify-between pt-2 border-b border-[#E3ECEA] pb-2.5">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#0D7366]" />
                <h3 className="text-base sm:text-lg font-bold text-[#182026]">{graphicHeading}</h3>
              </div>
              <span className="text-xs font-semibold text-[#64717A] tabular-nums">
                {GRAPHIC_PROJECTS.length}
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {GRAPHIC_PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                onClick={() => onSelectGraphicProject?.(project.id)}
                className="group cursor-pointer rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] p-2.5 sm:p-4 space-y-2.5 sm:space-y-3.5 transition-all duration-300 shadow-[0_4px_20px_rgba(24,32,38,0.03)] hover:shadow-[0_12px_32px_rgba(98,159,150,0.12)] active:scale-[0.99]"
              >
                <div className={`relative aspect-square sm:aspect-[4/3] rounded-xl overflow-hidden bg-[#F4F8F7] border border-[#E3ECEA] flex items-center justify-center ${project.contain ? 'p-3 sm:p-5' : ''}`}>
                  {project.mediaType === 'image' && project.mediaSrc && (
                    <img
                      src={project.mediaSrc}
                      alt={project.alt || t(project.titleKey)}
                      referrerPolicy="no-referrer"
                      onError={onImageError}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full ${project.contain ? 'object-contain' : 'object-cover'} group-hover:scale-105 transition-transform duration-500 ease-out`}
                    />
                  )}
                  {project.mediaType === 'video' && project.mediaSrc && (
                    <video
                      src={project.mediaSrc}
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out pointer-events-none"
                    />
                  )}
                  {project.mediaType === 'empty' && (
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-[#EDF6F5] border border-[#DCECE9] flex items-center justify-center">
                      <Video className="w-6 h-6 text-[#629F96]" />
                    </div>
                  )}

                  <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3">
                    <div className="p-1.5 sm:p-2 rounded-full bg-white text-[#629F96] group-hover:bg-[#629F96] group-hover:text-white border border-[#DCE7E5] transition-colors shadow-sm">
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                </div>

                <div className="px-0.5 space-y-0.5 sm:space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#0D7366] font-medium truncate">
                    <span className="truncate">{t(project.categoryLabelKey)}</span>
                    <span aria-hidden="true" className="text-[#C7D6D4]">·</span>
                    <span className="text-[#7A8790] shrink-0">{project.countText}</span>
                  </div>
                  <h4 className="text-sm sm:text-lg font-bold text-[#182026] group-hover:text-[#629F96] transition-colors truncate">
                    {t(project.titleKey)}
                  </h4>
                  <p className="hidden sm:block text-xs text-[#55626B] line-clamp-1">
                    {t(project.descKey)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Full-Width View All Button */}
      {onViewAll && (
        <button
          type="button"
          onClick={onViewAll}
          className="sm:hidden w-full min-h-[46px] px-5 py-3 rounded-full bg-[#F2F8F7] hover:bg-[#EDF6F5] border border-[#DCE7E5] text-sm font-semibold text-[#4E8A81] flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <span>{viewAllLabel}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </button>
      )}
    </section>
  );
};
