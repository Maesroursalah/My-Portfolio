import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export const Process: React.FC = () => {
  const { t, language } = useLanguage();

  const processSteps = [
    {
      step: '01',
      title: language === 'ar' ? 'الاستكشاف والتحليل الاستراتيجي' : language === 'fr' ? 'Découverte & Alignement Stratégique' : 'Discovery & Strategic Alignment',
      subtitle: language === 'ar' ? 'البحث وتحديد الأهداف والنطاق' : language === 'fr' ? 'Recherche & Cadrage du Projet' : 'Scope & Research',
      description: language === 'ar' ? 'جلسات تشخيص متعمقة لفهم هوية العلامة والجمهور المستهدف وتحديد الأهداف التقنية والتصميمية بدقة.' : language === 'fr' ? 'Sessions d’immersion pour cerner l’identité de marque, les attentes des utilisateurs et établir une feuille de route claire.' : 'Deep-dive architectural workshops to map business objectives, user journeys, target audiences, and technical requirements.',
      keyActions: language === 'ar'
        ? ['تحليل متطلبات المشروع', 'أبحاث السوق والمنافسين', 'تحديد المتطلبات التقنية', 'تحديد الجدول الزمني']
        : language === 'fr'
        ? ['Cadrage des exigences', 'Analyse concurrentielle', 'Spécifications techniques', 'Feuille de route du projet']
        : ['Stakeholder Interviews', 'Competitor Landscape Audit', 'Technical Architecture Specs', 'Milestone & Delivery Roadmap']
    },
    {
      step: '02',
      title: language === 'ar' ? 'تصميم الهوية والأنظمة البصرية' : language === 'fr' ? 'Design de Marque & Direction Visuelle' : 'Identity & Visual Systems',
      subtitle: language === 'ar' ? 'الشعار ورموز التصميم و Figma' : language === 'fr' ? 'Identité & Design System' : 'Branding & Tokens',
      description: language === 'ar' ? 'ابتكار هوية بصرية متميزة تشمل الشعار ومجموعات الألوان ونظام التصميم الذري في Figma لضمان التناسق الكامل.' : language === 'fr' ? 'Création de l’identité graphique, des logos et d’un design system complet sous Figma pour une cohérence absolue.' : 'Crafting distinct brand identities, typography hierarchies, vector assets, and scalable Figma design systems with design tokens.',
      keyActions: language === 'ar'
        ? ['استكشاف مفاهيم الشعار', 'مكتبة مكونات Figma', 'أدلة إرشادات العلامة', 'نماذج تفاعلية عالية الدقة']
        : language === 'fr'
        ? ['Exploration de concepts de logo', 'Bibliothèque de composants Figma', 'Charte graphique complète', 'Prototypes haute fidélité']
        : ['Logo Concept Explorations', 'Figma Component Library', 'Brand Guidelines Manual', 'High-Fidelity UI Prototypes']
    },
    {
      step: '03',
      title: language === 'ar' ? 'التطوير البرمجي والهندسة المتقدمة' : language === 'fr' ? 'Ingénierie & Développement Moderne' : 'Frontend & Full-Stack Development',
      subtitle: language === 'ar' ? 'Next.js و TypeScript و Tailwind' : language === 'fr' ? 'Next.js & TypeScript' : 'Next.js & React 19',
      description: language === 'ar' ? 'تحويل التصاميم إلى تطبيقات ويب فائقة السرعة والاستجابة باستخدام أحدث تقنيات React و TypeScript مع مراعاة أعلى معايير الأمان.' : language === 'fr' ? 'Transformation des maquettes en plateformes web fluides et ultra-rapides avec React, TypeScript et Tailwind CSS.' : 'Translating approved designs into pixel-perfect, accessible, and performant web platforms with clean TypeScript architecture.',
      keyActions: language === 'ar'
        ? ['بنية برمجية معيارية', 'تنسيق متجاوب بالكامل', 'حركات وتفاعلات سلسة', 'ربط الخوادم وقواعد البيانات']
        : language === 'fr'
        ? ['Codebase TypeScript modulaire', 'Mise en page 100% responsive', 'Micro-animations fluides', 'Intégration d’APIs backend']
        : ['Modular TypeScript Codebase', 'Responsive Tailwind Styling', 'Fluid Motion & Interactions', 'API & Backend Integration']
    },
    {
      step: '04',
      title: language === 'ar' ? 'فحص الجودة والنشر والتحسين' : language === 'fr' ? 'Optimisation, Déploiement & Lancement' : 'Optimization, Launch & Handover',
      subtitle: language === 'ar' ? 'أداء 95+ و SEO والإطلاق' : language === 'fr' ? 'Lighthouse 95+ & Mise en Ligne' : '95+ Lighthouse & Handover',
      description: language === 'ar' ? 'فحوصات شاملة لمؤشرات Core Web Vitals والتوافق عبر الأجهزة، مع النشر السحابي الآمن وتوثيق كامل للأصول.' : language === 'fr' ? 'Tests rigoureux de performance, conformité SEO et mise en production avec documentation détaillée pour une autonomie totale.' : 'Rigorous performance audits, Core Web Vitals tuning, SEO optimization, and seamless cloud deployment with comprehensive handover.',
      keyActions: language === 'ar'
        ? ['تدقيق سرعة 95+ Lighthouse', 'فحص سهولة الوصول WCAG', 'النشر السحابي الآلي', 'تسليم الملفات والأصول الكاملة']
        : language === 'fr'
        ? ['Audit de vitesse 95+ Lighthouse', 'Vérification accessibilité WCAG', 'Mise en ligne cloud sécurisée', 'Passation complète des actifs']
        : ['95+ Lighthouse Audit', 'Cross-Browser & WCAG Testing', 'Automated Cloud Deployment', 'Asset & Documentation Handoff']
    }
  ];

  return (
    <section id="process" className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10 z-10 relative">
      {/* Section Header */}
      <div className="border-b border-[#E3ECEA] pb-5 sm:pb-6 space-y-1.5 sm:space-y-2">
        <p className="text-xs font-semibold text-[#629F96]">
          {t('process_kicker').replace(/^\d+\s*\/\/\s*/, '')}
        </p>
        <h2 className="text-2xl sm:text-5xl font-bold tracking-tight text-[#182026]">
          {t('process_title')}
        </h2>
        <p className="text-[#55626B] max-w-xl text-sm sm:text-lg leading-relaxed">
          {t('process_subtitle')}
        </p>
      </div>

      {/* 4-Step Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
        {processSteps.map((step, idx) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="group p-5 sm:p-8 rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] transition-all duration-300 shadow-[0_4px_20px_rgba(24,32,38,0.03)] hover:shadow-[0_12px_30px_rgba(98,159,150,0.12)] space-y-4 sm:space-y-5 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#EDF6F5] border border-[#DCECE9] flex items-center justify-center text-base font-bold text-[#629F96] tabular-nums">
                  {step.step}
                </div>
                <span className="text-xs font-medium text-[#7A8790]">
                  {step.subtitle}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#182026] tracking-tight">
                {step.title}
              </h3>

              <p className="text-sm text-[#55626B] leading-relaxed">
                {step.description}
              </p>
            </div>

            {/* Key Actions List */}
            <div className="pt-4 border-t border-[#EEF4F3] space-y-2.5">
              <span className="text-xs font-semibold text-[#182026] block">
                {t('process_milestones_label')}
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#55626B]">
                {step.keyActions.map((action, aIdx) => (
                  <li key={aIdx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#629F96] shrink-0" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
