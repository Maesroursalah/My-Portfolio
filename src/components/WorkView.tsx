import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CASE_STUDIES } from '../data/portfolioData';
import { CaseStudy } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { onImageError } from '../lib/imgFallback';

interface WorkViewProps {
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
  onNavigateHome?: () => void;
}

export const WorkView: React.FC<WorkViewProps> = ({ onSelectCaseStudy }) => {
  const { t } = useLanguage();
  const [subFilter, setSubFilter] = useState<string>('All');

  const websiteDevProjects = CASE_STUDIES.filter(
    (item) => item.category === 'Web Dev' || item.category === 'UI/UX' || item.tags.some(tag => tag.includes('Next.js') || tag.includes('React') || tag.includes('E-Commerce'))
  );

  const devFilters = [
    { id: 'All', label: t('dev_filter_all') },
    { id: 'Next.js & React', label: t('dev_filter_nextjs') },
    { id: 'Headless E-Commerce', label: t('dev_filter_ecommerce') },
    { id: 'Fintech & SaaS', label: t('dev_filter_saas') },
    { id: 'Design System Code', label: t('dev_filter_design_system') }
  ];

  const filteredProjects = websiteDevProjects.filter((project) => {
    if (subFilter === 'All') return true;
    if (subFilter === 'Next.js & React') return project.tags.some(tag => tag.includes('Next.js') || tag.includes('React') || tag.includes('TypeScript'));
    if (subFilter === 'Headless E-Commerce') return project.tags.some(tag => tag.includes('E-Commerce') || tag.includes('Store'));
    if (subFilter === 'Fintech & SaaS') return project.tags.some(tag => tag.includes('Fintech') || tag.includes('Dashboard') || tag.includes('Medical'));
    if (subFilter === 'Design System Code') return project.tags.some(tag => tag.includes('Design System') || tag.includes('Tailwind'));
    return true;
  });

  return (
    <div className="space-y-6 sm:space-y-10 py-7 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="space-y-2.5 sm:space-y-3 text-left rtl:text-right border-b border-[#E3ECEA] pb-5 sm:pb-6">
        <h1 className="text-2xl sm:text-5xl font-bold text-[#182026] tracking-tight">
          {t('dev_view_title')}
        </h1>

        <p className="text-[#55626B] font-sans text-sm sm:text-lg max-w-3xl leading-relaxed">
          {t('dev_view_subtitle')}
        </p>

        {/* Single-line horizontal scrollable filter bar on mobile */}
        <div className="pt-2 flex md:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-1">
          {devFilters.map((f) => {
            const isActive = subFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setSubFilter(f.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#629F96] text-white shadow-sm'
                    : 'bg-[#F2F8F7] text-[#55626B] hover:text-[#182026] hover:bg-[#E7F3F1] border border-[#DCE7E5]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
        {filteredProjects.map((project, idx) => {
          if (project.isFeatured) {
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                onClick={() => onSelectCaseStudy(project)}
                className="md:col-span-2 group cursor-pointer rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#F4FAF9] via-white to-[#EDF6F5] border border-[#9CC6C0] hover:border-[#4E8A81] p-4 sm:p-7 transition-all duration-300 shadow-[0_12px_36px_rgba(78,138,129,0.10)] hover:shadow-[0_18px_46px_rgba(78,138,129,0.18)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-stretch">
                  <div className="lg:col-span-6 flex items-center justify-center rounded-xl sm:rounded-2xl overflow-hidden bg-[#9E9E9E] border border-[#E3ECEA] aspect-[16/10]">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={onImageError}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>

                  <div className="lg:col-span-6 flex flex-col justify-between space-y-4 sm:space-y-6 py-1 sm:py-2">
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#64717A]">
                        <span className="font-semibold text-[#4E8A81]">Projet Phare</span>
                        <span aria-hidden="true" className="text-[#C7D6D4]">·</span>
                        <span>{project.category === 'Branding & Web' ? 'Identité & Web' : project.category}</span>
                        <span aria-hidden="true" className="text-[#C7D6D4]">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="text-2xl sm:text-4xl font-bold text-[#182026] group-hover:text-[#4E8A81] transition-colors tracking-tight">
                        {project.title}
                      </h3>
                    </div>

                    <div className="pt-3 sm:pt-4 border-t border-[#DCECE9] flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#4E8A81] group-hover:text-[#182026] transition-colors">
                        Ouvrir le projet
                      </span>
                      <div className="p-2.5 rounded-full bg-[#629F96] text-white group-hover:bg-[#4E8A81] transition-colors shadow-sm">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          }

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              onClick={() => onSelectCaseStudy(project)}
              className="group cursor-pointer rounded-2xl sm:rounded-3xl bg-white border border-[#E3ECEA] hover:border-[#629F96] p-4 sm:p-5 space-y-3.5 sm:space-y-4 transition-all duration-300 shadow-[0_4px_24px_rgba(24,32,38,0.04)] hover:shadow-[0_14px_34px_rgba(98,159,150,0.14)]"
            >
              {/* Thumbnail Image Container */}
              <div className="relative aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-[#F2F8F7] border border-[#E3ECEA]">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  onError={onImageError}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                <div className="absolute bottom-3 right-3">
                  <div className="p-2.5 rounded-full bg-white text-[#629F96] group-hover:bg-[#629F96] group-hover:text-white border border-[#DCE7E5] transition-colors shadow-md">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Details Section */}
              <div className="px-0.5 sm:px-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-2xl font-bold text-[#182026] group-hover:text-[#629F96] transition-colors">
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
                <p className="text-xs sm:text-sm text-[#55626B] line-clamp-2 leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
