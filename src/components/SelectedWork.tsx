import React from 'react';
import { motion } from 'motion/react';
import { CASE_STUDIES } from '../data/portfolioData';
import { CaseStudy } from '../types';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { onImageError } from '../lib/imgFallback';

interface SelectedWorkProps {
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
  onViewAll?: () => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onSelectCaseStudy, onViewAll }) => {
  const { t, language } = useLanguage();

  const headingLabel =
    language === 'ar' ? 'أبرز المشاريع' : language === 'fr' ? 'Projets Sélectionnés' : 'Featured Projects';
  const viewAllLabel =
    language === 'ar' ? 'عرض جميع الأعمال' : language === 'fr' ? 'Voir Tous les Projets' : 'View All Projects';

  return (
    <section id="work" className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 z-10 relative">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#182026]">
            {headingLabel}
          </h2>
          <p className="text-sm sm:text-base text-[#55626B] max-w-xl leading-relaxed">
            {t('work_subtitle')}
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

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7">
        {CASE_STUDIES.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            onClick={() => onSelectCaseStudy(project)}
            className="group cursor-pointer rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] p-3.5 sm:p-4 space-y-3.5 sm:space-y-4 shadow-[0_4px_20px_rgba(24,32,38,0.03)] hover:shadow-[0_12px_32px_rgba(98,159,150,0.12)] transition-all duration-300 flex flex-col justify-between active:scale-[0.99]"
          >
            <div className="space-y-3 sm:space-y-4">
              {/* Clean Thumbnail Container */}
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

              {/* Clean Typography Card Body */}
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
                  Ouvrir le projet
                </span>
                <span className="p-2 rounded-full bg-[#629F96] text-white group-hover:bg-[#4E8A81] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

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
