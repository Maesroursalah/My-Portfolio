import React, { useState } from 'react';
import { ArrowUpRight, Video, Palette, Printer, LayoutGrid } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from './LanguageContext';
import { onImageError } from '../lib/imgFallback';

interface GraphicDesignViewProps {
  onNavigateHome?: () => void;
  onSelectProject?: (projectId: string) => void;
}

type CategoryType = 'all' | 'social-media-ads' | 'logo' | 'print-works';

interface GraphicProjectItem {
  id: string;
  category: Exclude<CategoryType, 'all'>;
  categoryLabelKey: string;
  titleKey: string;
  descKey: string;
  countText: string;
  mediaType: 'image' | 'video' | 'empty';
  mediaSrc?: string;
  alt?: string;
  contain?: boolean;
}

export const GraphicDesignView: React.FC<GraphicDesignViewProps> = ({ onSelectProject }) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');

  const categories: { id: CategoryType; label: string; count: number; icon: React.FC<{ className?: string }> }[] = [
    { id: 'all', label: t('cat_all'), count: 6, icon: LayoutGrid },
    { id: 'social-media-ads', label: t('cat_social_media'), count: 2, icon: Video },
    { id: 'logo', label: t('cat_logo'), count: 1, icon: Palette },
    { id: 'print-works', label: t('cat_print'), count: 3, icon: Printer },
  ];

  const projects: GraphicProjectItem[] = [
    {
      id: 'ozonexpress',
      category: 'social-media-ads',
      categoryLabelKey: 'cat_social_media',
      titleKey: 'project_ozonexpress_title',
      descKey: 'project_ozonexpress_desc',
      countText: '6 Créations',
      mediaType: 'image',
      mediaSrc: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/ozonexpress01/FIRST.png',
      alt: 'Campagne OZONEXPRESS',
    },
    {
      id: 'momento-ads',
      category: 'social-media-ads',
      categoryLabelKey: 'cat_social_media',
      titleKey: 'project_momento_title',
      descKey: 'project_momento_desc',
      countText: '3 Spots Vidéo',
      mediaType: 'video',
      mediaSrc: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/momento%20ads/momento.webm',
      alt: 'Publicités Momento Watch',
    },
    {
      id: 'belive',
      category: 'logo',
      categoryLabelKey: 'cat_logo',
      titleKey: 'project_belive_title',
      descKey: 'project_belive_desc',
      countText: '3 Visuels',
      mediaType: 'image',
      mediaSrc: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/beliver/Beige%20Et%20Vert%20Elegant%20Moderne%20Et%20Simple%20Marque%20Beaut%C3%A9%20%20Logo%20-%201.png',
      alt: 'Identité & Logo BELIVE',
      contain: true,
    },
    {
      id: 'black-hole',
      category: 'print-works',
      categoryLabelKey: 'cat_print',
      titleKey: 'project_blackhole_title',
      descKey: 'project_blackhole_desc',
      countText: '10 Créations',
      mediaType: 'image',
      mediaSrc: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/black%20hole/Golden%20Bear%20Raglan%20Wool%20Varsity%20Jackets%20(1)%20copy.jpg',
      alt: 'Créations Black Hole - Veste Varsity & Streetwear',
    },
    {
      id: 'nixx-menu',
      category: 'print-works',
      categoryLabelKey: 'cat_print',
      titleKey: 'project_nixx_menu_title',
      descKey: 'project_nixx_menu_desc',
      countText: 'Print & Digital',
      mediaType: 'image',
      mediaSrc: 'https://cdn.jsdelivr.net/gh/Maesroursalah/portfolio@main/nixx%20menu_page-0001.jpg',
      alt: 'Design Éditorial NIXX Menu',
    },
    {
      id: 'habillage-motobikes',
      category: 'print-works',
      categoryLabelKey: 'cat_print',
      titleKey: 'project_habillage_motobikes_title',
      descKey: 'project_habillage_motobikes_desc',
      countText: '13 Créations',
      mediaType: 'image',
      mediaSrc: 'https://maesroursalah.github.io/portfolio/designed/R1/Gemini_Generated_Image_9de5bda9851cc26f.jpeg',
      alt: 'Habillage Motobikes — Kits Déco & Covering Moto',
    },
  ];

  const currentCategoryObj = categories.find((c) => c.id === selectedCategory) || categories[0];

  const visibleProjects = selectedCategory === 'all'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-7 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[70vh] space-y-6 sm:space-y-8">
      {/* Header Banner */}
      <div className="space-y-1.5 text-left rtl:text-right">
        <h1 className="text-2xl sm:text-5xl font-bold text-[#182026] tracking-tight">
          {t('graphic_view_title')}
        </h1>
      </div>

      {/* Unified Instant Category Bar (Horizontal swipeable on mobile, segmented on desktop) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs text-[#64717A] font-medium">
          <span>{t('graphic_filter_category')}</span>
          <span className="text-[#7A8790] hidden sm:inline">{t('graphic_categories_available')}</span>
        </div>

        <div className="flex sm:inline-flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1.5 rounded-2xl bg-[#F2F8F7] border border-[#DCE7E5] w-full sm:w-auto">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative z-10 min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl font-semibold text-xs transition-all duration-200 flex items-center gap-2 select-none cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#182026]'
                    : 'text-[#55626B] hover:text-[#182026]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryPill"
                    className="absolute inset-0 rounded-xl bg-white border border-[#DCE7E5] shadow-sm"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}

                <span className="relative z-10 flex items-center gap-2">
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#629F96]' : 'text-[#7A8790]'}`} />
                  <span>{cat.label}</span>
                </span>

                <span className={`relative z-10 text-[11px] font-semibold tabular-nums ${isActive ? 'text-[#629F96]' : 'text-[#7A8790]'}`}>
                  ({cat.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="pt-5 sm:pt-6 border-t border-[#E3ECEA]">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-2xl font-bold text-[#182026]">
            {currentCategoryObj.label} <span className="text-[#7A8790] font-medium text-sm sm:text-base tabular-nums">({visibleProjects.length})</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {visibleProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              onClick={() => onSelectProject?.(project.id)}
              className="group cursor-pointer rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] p-3.5 sm:p-4 space-y-3 sm:space-y-4 transition-all duration-300 shadow-[0_4px_20px_rgba(24,32,38,0.03)] hover:shadow-[0_12px_32px_rgba(98,159,150,0.12)] active:scale-[0.99]"
            >
              <div className={`relative aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden bg-[#F4F8F7] border border-[#E3ECEA] flex items-center justify-center ${project.contain ? 'p-4' : ''}`}>
                {project.mediaType === 'image' && project.mediaSrc && (
                  <img
                    src={project.mediaSrc}
                    alt={project.alt}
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
                  <div className="w-16 h-16 rounded-2xl bg-[#EDF6F5] border border-[#DCECE9] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Video className="w-7 h-7 text-[#629F96]" />
                  </div>
                )}

                <div className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3">
                  <div className="p-2 sm:p-2.5 rounded-full bg-white text-[#629F96] group-hover:bg-[#629F96] group-hover:text-white border border-[#DCE7E5] transition-colors shadow-sm">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="px-0.5 sm:px-1 space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#629F96] font-medium">
                  <span>{t(project.categoryLabelKey)}</span>
                  <span aria-hidden="true" className="text-[#C7D6D4]">·</span>
                  <span className="text-[#7A8790]">{project.countText}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#182026] group-hover:text-[#629F96] transition-colors">
                  {t(project.titleKey)}
                </h3>
                <p className="text-xs text-[#55626B] line-clamp-1">
                  {t(project.descKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
