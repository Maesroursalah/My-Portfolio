import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Palette, Layout, PenTool, Layers, Code2, ShoppingBag, Zap, CheckCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface ServicesProps {
  onDiscuss?: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onDiscuss }) => {
  const { t, language } = useLanguage();
  const [activeTrack, setActiveTrack] = useState<'Design' | 'Development'>('Design');
  const prefersReducedMotion = useReducedMotion();

  const getIcon = (iconName: string) => {
    const cls = "w-5 h-5 text-[#629F96]";
    switch (iconName) {
      case 'Palette':
        return <Palette className={cls} />;
      case 'Layout':
        return <Layout className={cls} />;
      case 'PenTool':
        return <PenTool className={cls} />;
      case 'Code2':
        return <Code2 className={cls} />;
      case 'ShoppingBag':
        return <ShoppingBag className={cls} />;
      case 'Zap':
        return <Zap className={cls} />;
      default:
        return <Layers className={cls} />;
    }
  };

  const designServices = [
    {
      id: 'design-systems',
      title: language === 'ar' ? 'أنظمة التصميم ورموز Figma الذرية' : language === 'fr' ? 'Design Systems Atomiques & Tokens' : 'Atomic Design Systems & Tokens',
      tagline: language === 'ar' ? 'مكتبات العناصر، رموز الألوان والتوثيق البرمجي' : language === 'fr' ? 'Tokens Figma, bibliothèques de composants & documentation' : 'Figma design tokens, component libraries & documentation',
      description: language === 'ar' ? 'توحيد العناصر البصرية في رموز تصميم معيارية (الألوان، الخطوط، المسافات، أنماط العرض الفاتحة والداكنة) مع أدلة شاملة للمطورين.' : language === 'fr' ? 'Standardisation des éléments visuels en tokens atomiques évolutifs (couleurs, typographie, espacement, thèmes) avec spécifications techniques.' : 'Standardizing visual elements into scalable atomic design tokens (colors, typography, spacing, themes) with comprehensive developer specs.',
      deliverables: language === 'ar'
        ? ['مكتبة مكونات Figma ورموز التصميم', 'رموز التباين وسهولة الوصول WCAG AAA', 'دليل المكونات التفاعلية للمطورين', 'بنية الثيم الفاتح والداكن', 'تسليم الواجهات البرمجية للمطورين']
        : language === 'fr'
        ? ['Bibliothèque de composants Figma & Tokens', 'Tokens d’accessibilité et contraste WCAG AAA', 'Guides de composants interactifs & spécifications', 'Infrastructure de thèmes clair & sombre', 'Handoff de design UI multi-plateforme']
        : ['Figma Component Library & Design Tokens', 'WCAG AAA Accessibility Contrast Tokens', 'Interactive Component Guidelines & Specs', 'Light & Dark Mode Theme Infrastructure', 'Cross-Platform UI Design Handoff'],
      timeline: language === 'ar' ? 'تخصص أساسي' : language === 'fr' ? 'Compétence Clé' : 'Core Competency',
      impactArea: language === 'ar' ? 'تناسق بصري 100%' : language === 'fr' ? 'Zéro Incohérence UI' : 'Zero UI Inconsistency',
      iconName: 'Palette'
    },
    {
      id: 'ui-ux-architecture',
      title: language === 'ar' ? 'تصميم واجهات وتجربة المستخدم UI/UX' : language === 'fr' ? 'Architecture UI/UX & Design Produit' : 'Product UI/UX & Information Architecture',
      tagline: language === 'ar' ? 'مسارات المستخدم، نماذج عالية الدقة وبروتوتايب تفاعلي' : language === 'fr' ? 'Flux utilisateurs, UI haute fidélité & prototypes interactifs' : 'User flows, high-fidelity UI & interactive prototypes',
      description: language === 'ar' ? 'واجهات برمجية مبنية على أبحاث سلوك المستخدمين للأنظمة المعقدة ولوحات البيانات السريعة ومنصات SaaS متعددة الخطوات.' : language === 'fr' ? 'Interfaces d’applications web pensées pour les flux complexes, les portails SaaS multi-étapes et les tableaux de bord à haute densité.' : 'Research-backed web application interfaces engineered for complex workflows, multi-step SaaS portals, and high-frequency dashboards.',
      deliverables: language === 'ar'
        ? ['هندسة المعلومات ورسم مسارات الاستخدام', 'مخططات شبكية وواجهات عالية الدقة', 'نماذج تفاعلية قابلة للنقر على Figma', 'تفاعلات دقيقة وحركات سلسة للواجهات', 'تقييم سهولة الاستخدام والمواصفات']
        : language === 'fr'
        ? ['Cartographie des flux utilisateurs & architecture d’information', 'Wireframes haute fidélité & mises en page d’application', 'Prototypes Figma interactifs cliquables', 'Micro-interactions du parcours utilisateur', 'Évaluation de l’utilisabilité & spécifications']
        : ['User Flow Mapping & Information Architecture', 'High-Fidelity Wireframes & App Layouts', 'Clickable Interactive Figma Prototypes', 'User Journey Micro-Interactions', 'Usability Evaluation & Design Specs'],
      timeline: language === 'ar' ? 'تخصص أساسي' : language === 'fr' ? 'Compétence Clé' : 'Core Competency',
      impactArea: language === 'ar' ? '+65% سرعة إنجاز المهام' : language === 'fr' ? '+65% Rapidité de Flux' : '+65% Workflow Speed',
      iconName: 'Layout'
    },
    {
      id: 'brand-art-direction',
      title: language === 'ar' ? 'الهوية البصرية والأنظمة التجارية' : language === 'fr' ? 'Identité de Marque & Direction Artistique' : 'Product Identity & Brand Systems',
      tagline: language === 'ar' ? 'اللغة البصرية للعلامة، الخطوط والدليل الإرشادي' : language === 'fr' ? 'Langage visuel de marque, typographie & identité d’entreprise' : 'Visual brand language, typography & corporate identity',
      description: language === 'ar' ? 'ابتكار هويات بصرية متكاملة للمنتجات الرقمية والشركات الناشئة والمؤسسات تبرز الريادة السوقية.' : language === 'fr' ? 'Création d’identités visuelles cohérentes pour produits numériques, startups technologiques et suites logicielles d’entreprise.' : 'Creating cohesive visual identities for digital products, tech ventures, and enterprise software suites that convey market leadership.',
      deliverables: language === 'ar'
        ? ['الهوية التجارية والمبادئ التوجيهية البصرية', 'تراتبية الخطوط وقواعد التنسيق الطباعي', 'مكتبة الأيقونات والرسوم الفيكتورية', 'قوالب المواد الرقمية والمطبوعة', 'الدليل الإرشادي الشامل ومستودع الأصول']
        : language === 'fr'
        ? ['Identité visuelle de marque & charte graphique', 'Échelle typographique personnalisée & règles d’association', 'Bibliothèque d’iconographie & d’illustrations vectorielles', 'Modèles de supports imprimés et numériques', 'Manuel de marque & référentiel d’actifs visuels']
        : ['Corporate Brand Identity & Visual Guidelines', 'Custom Typography Scale & Pairing Rules', 'Iconography & Vector Illustration Library', 'Digital & Print Collateral Templates', 'Brand Manual & Visual Asset Repository'],
      timeline: language === 'ar' ? 'تخصص أساسي' : language === 'fr' ? 'Compétence Clé' : 'Core Competency',
      impactArea: language === 'ar' ? '100% تماسك بصري' : language === 'fr' ? '100% Cohérence de Marque' : '100% Brand Cohesion',
      iconName: 'PenTool'
    }
  ];

  const devServices = [
    {
      id: 'nextjs-web-apps',
      title: language === 'ar' ? 'برمجة وتطوير Next.js 15 و React 19' : language === 'fr' ? 'Ingénierie Next.js 15 & React 19' : 'Next.js 15 & React 19 Engineering',
      tagline: language === 'ar' ? 'منصات ويب حديثة متكاملة مبنية للأداء الفائق وقابلية التوسع' : language === 'fr' ? 'Plateformes web modernes full-stack pour la performance et l’échelle' : 'Modern full-stack web platforms built for performance & scale',
      description: language === 'ar' ? 'تطبيقات ويب للإنتاج الفعلي مبنية بتقنيات Next.js App Router و React Server Components و TypeScript وأنماط معمارية نظيفة.' : language === 'fr' ? 'Applications web de production développées avec Next.js App Router, React Server Components, TypeScript et une architecture propre.' : 'Production web applications engineered with Next.js App Router, React Server Components, TypeScript, and clean architectural patterns.',
      deliverables: language === 'ar'
        ? ['بنية برمجية معيارية ونظيفة بـ TypeScript', 'تنسيقات متجاوبة بتقنية Tailwind CSS v4', 'حركات تفاعلية فائقة السلاسة بـ Framer Motion', 'إدارة الحالة والربط مع الواجهات البرمجية APIs', 'النشر السحابي الآلي والحاويات المدارة']
        : language === 'fr'
        ? ['Architecture TypeScript modulaire et propre', 'Mises en page responsives Tailwind CSS v4', 'Animations et micro-interactions Framer Motion', 'Gestion d’état & intégration d’APIs', 'Déploiement conteneurisé et cloud automatisé']
        : ['Clean Modular TypeScript Architecture', 'Tailwind CSS v4 Responsive Layouts', 'Framer Motion / Micro-Interaction Animation', 'State Management & API Integration', 'Automated Container & Cloud Deployment'],
      timeline: language === 'ar' ? 'تخصص أساسي' : language === 'fr' ? 'Compétence Clé' : 'Core Competency',
      impactArea: language === 'ar' ? 'معايير الإنتاج الاحترافي' : language === 'fr' ? 'Niveau Production' : 'Production Grade',
      iconName: 'Code2'
    },
    {
      id: 'ecommerce-headless',
      title: language === 'ar' ? 'متاجر التجارة الإلكترونية المتقدمة Headless' : language === 'fr' ? 'E-Commerce Headless & Moteurs Web' : 'Headless E-Commerce & Web Engines',
      tagline: language === 'ar' ? 'واجهات شراء سريعة ومحسنة لمعدلات التحويل العالية' : language === 'fr' ? 'Boutiques à forte conversion & architectures transactionnelles' : 'High-conversion storefronts & transactional UI architectures',
      description: language === 'ar' ? 'متاجر رقمية مخصصة ومصممة للتحميل في أقل من ثانية، مع خيارات تخصيص المنتجات وتدفقات الدفع السلسة.' : language === 'fr' ? 'Vitrines numériques sur-mesure conçues pour un chargement instantané, des configurateurs personnalisés et des flux d’achat fluides.' : 'Custom digital storefronts engineered for sub-second page loads, custom configurators, and seamless international checkout flows.',
      deliverables: language === 'ar'
        ? ['واجهات تفاعلية لتخصيص المنتجات', 'ربط بوابات الدفع الإلكتروني الآمنة', 'تحسين سلة الشراء ومعدلات إتمام الطلب', 'مزامنة المخزون والواجهات البرمجية REST', 'تتبع التحليلات والبيانات اللحظية']
        : language === 'fr'
        ? ['Interface de configuration de produit interactive', 'Intégration de passerelles de paiement sécurisées', 'Optimisation de la conversion panier & commande', 'Synchronisation d’inventaire & APIs REST', 'Analytique en temps réel & suivi pixels']
        : ['Interactive Product Configurator UI', 'Secure Payment Gateway Integrations', 'Cart & Checkout Conversion Optimization', 'Inventory & REST API Synchronization', 'Real-time Analytics & Pixel Tracking'],
      timeline: language === 'ar' ? 'تخصص أساسي' : language === 'fr' ? 'Compétence Clé' : 'Core Competency',
      impactArea: language === 'ar' ? 'سرعة استجابة فورية' : language === 'fr' ? 'Vitesse Sous la Seconde' : 'Sub-Second Speed',
      iconName: 'ShoppingBag'
    },
    {
      id: 'performance-seo',
      title: language === 'ar' ? 'تحسين الأداء وسرعة Core Web Vitals' : language === 'fr' ? 'Core Web Vitals & Optimisation Frontend' : 'Core Web Vitals & Frontend Optimization',
      tagline: language === 'ar' ? 'إعادة ضبط التطبيقات لتحقيق درجات 95+ في مؤشرات Lighthouse' : language === 'fr' ? 'Optimisation pour atteindre un score Lighthouse de 95+' : 'Refactoring web applications for 95+ Lighthouse scores',
      description: language === 'ar' ? 'تحسين تقني عميق للقضاء على انزياح التنسيق (CLS) وتسريع تحميل أكبر عنصر مرئي (LCP) ومطابقة أعلى المعايير.' : language === 'fr' ? 'Optimisation technique poussée pour éliminer les décalages de mise en page (CLS), accélérer le LCP et respecter les SLA d’entreprise.' : 'Deep technical optimization to eliminate layout shifts (CLS), reduce largest contentful paint (LCP), and meet strict enterprise SLA performance targets.',
      deliverables: language === 'ar'
        ? ['تشخيص وإصلاح مؤشرات Core Web Vitals', 'خطوط أنابيب ضغط وتحسين الصور والأصول', 'تقسيم الكود وتقليل حجم حزم التحميل', 'مطابقة معايير سهولة الوصول WCAG AA', 'بنية البيانات المنظمة وتحسين محركات البحث SEO']
        : language === 'fr'
        ? ['Diagnostic & refactorisation Core Web Vitals', 'Pipelines d’optimisation des images & ressources', 'Découpage du code & réduction du bundle', 'Conformité d’accessibilité WCAG AA', 'Architecture de données structurées & SEO']
        : ['Core Web Vitals Diagnosis & Refactoring', 'Image & Asset Optimization Pipelines', 'Code Splitting & Bundle Size Minimization', 'WCAG AA Accessibility Compliance Fixes', 'Structured Data & Schema SEO Architecture'],
      timeline: language === 'ar' ? 'تخصص أساسي' : language === 'fr' ? 'Compétence Clé' : 'Core Competency',
      impactArea: language === 'ar' ? 'درجة 95+ في Lighthouse' : language === 'fr' ? 'Score Lighthouse 95+' : 'Lighthouse 95+',
      iconName: 'Zap'
    }
  ];

  const currentTrackItems = activeTrack === 'Design' ? designServices : devServices;
  const currentTrackTitle = activeTrack === 'Design' ? t('track_design_sub') : t('track_dev_sub');
  const currentTrackDesc = activeTrack === 'Design' ? t('track_design_desc') : t('track_dev_desc');

  const handleSelectServiceForContact = (serviceTitle: string) => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      const event = new CustomEvent('select-service', { detail: serviceTitle });
      window.dispatchEvent(event);
    } else if (onDiscuss) {
      onDiscuss();
    }
  };

  return (
    <section id="services" className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10 z-10 relative">
      {/* Section Header */}
      <div className="flex flex-col gap-5 sm:gap-7 border-b border-[#E3ECEA] pb-6 sm:pb-8">
        <div className="space-y-1.5 sm:space-y-2">
          <h2 className="text-2xl sm:text-5xl font-bold tracking-tight text-[#182026]">
            {t('services_title')}
          </h2>
          <p className="text-[#55626B] max-w-2xl text-sm sm:text-lg leading-relaxed">
            {t('services_subtitle')}
          </p>
        </div>

        {/* Primary Discipline Switcher: Design vs Development */}
        <div
          role="tablist"
          aria-label={language === 'ar' ? 'التبديل بين التصميم والبرمجة' : language === 'fr' ? 'Basculer entre Design et Développement' : 'Switch between Design and Development'}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 w-full p-1.5 sm:p-2 rounded-2xl bg-[#F2F8F7] border border-[#DCE7E5]"
        >
          <motion.button
            type="button"
            role="tab"
            aria-selected={activeTrack === 'Design'}
            onClick={() => setActiveTrack('Design')}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            className={`group relative overflow-hidden flex items-center justify-between gap-3 sm:gap-4 px-4 py-3.5 sm:px-6 sm:py-5 rounded-xl text-left rtl:text-right transition-colors duration-200 cursor-pointer border ${
              activeTrack === 'Design'
                ? 'text-white border-[#4E8A81]'
                : 'bg-white text-[#182026] border-[#DCE7E5] hover:border-[#629F96] hover:bg-[#FAFDFC]'
            }`}
          >
            {activeTrack === 'Design' && (
              <motion.span
                layoutId="services-track-active-bg"
                transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 bg-[#629F96] shadow-[0_12px_28px_rgba(98,159,150,0.28)] overflow-hidden pointer-events-none"
                aria-hidden="true"
              >
                {!prefersReducedMotion && (
                  <motion.span
                    initial={{ x: '-120%' }}
                    animate={{ x: ['-120%', '220%'] }}
                    transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 4.5, ease: 'easeInOut' }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg]"
                  />
                )}
              </motion.span>
            )}

            <div className="relative z-10 flex items-center gap-4 min-w-0">
              <motion.div
                animate={prefersReducedMotion ? undefined : { scale: activeTrack === 'Design' ? 1.04 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 ${
                  activeTrack === 'Design'
                    ? 'bg-white/20 text-white'
                    : 'bg-[#EDF6F5] text-[#629F96] group-hover:bg-[#629F96] group-hover:text-white'
                }`}
              >
                <Palette className="w-6 h-6" />
              </motion.div>
              <div className="min-w-0">
                <span className="text-base sm:text-lg font-bold tracking-tight block truncate">
                  {language === 'ar' ? 'التصميم الجرافيكي و UI/UX' : language === 'fr' ? 'Design Graphique & UI/UX' : 'Graphic Design & UI/UX'}
                </span>
                <span
                  className={`text-xs sm:text-sm block truncate transition-colors duration-200 ${
                    activeTrack === 'Design' ? 'text-white/90' : 'text-[#55626B]'
                  }`}
                >
                  {language === 'ar'
                    ? 'الهوية البصرية، Figma وأنظمة التصميم'
                    : language === 'fr'
                    ? 'Identité visuelle, Figma & Design Systems'
                    : 'Brand identity, Figma & Design Systems'}
                </span>
              </div>
            </div>

            <span
              className={`relative z-10 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-200 ${
                activeTrack === 'Design'
                  ? 'border-white bg-white/15'
                  : 'border-[#C5D6D3] group-hover:border-[#629F96]'
              }`}
              aria-hidden="true"
            >
              {activeTrack === 'Design' && (
                <>
                  {!prefersReducedMotion && (
                    <motion.span
                      animate={{ scale: [1, 1.8, 1], opacity: [0.45, 0, 0.45] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full bg-white/40"
                    />
                  )}
                  <motion.span
                    layoutId="services-track-dot"
                    transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 450, damping: 28 }}
                    className="w-2.5 h-2.5 rounded-full bg-white relative z-10"
                  />
                </>
              )}
            </span>
          </motion.button>

          <motion.button
            type="button"
            role="tab"
            aria-selected={activeTrack === 'Development'}
            onClick={() => setActiveTrack('Development')}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            className={`group relative overflow-hidden flex items-center justify-between gap-3 sm:gap-4 px-4 py-3.5 sm:px-6 sm:py-5 rounded-xl text-left rtl:text-right transition-colors duration-200 cursor-pointer border ${
              activeTrack === 'Development'
                ? 'text-white border-[#4E8A81]'
                : 'bg-white text-[#182026] border-[#DCE7E5] hover:border-[#629F96] hover:bg-[#FAFDFC]'
            }`}
          >
            {activeTrack === 'Development' && (
              <motion.span
                layoutId="services-track-active-bg"
                transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 bg-[#629F96] shadow-[0_12px_28px_rgba(98,159,150,0.28)] overflow-hidden pointer-events-none"
                aria-hidden="true"
              >
                {!prefersReducedMotion && (
                  <motion.span
                    initial={{ x: '-120%' }}
                    animate={{ x: ['-120%', '220%'] }}
                    transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 4.5, ease: 'easeInOut' }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg]"
                  />
                )}
              </motion.span>
            )}

            <div className="relative z-10 flex items-center gap-4 min-w-0">
              <motion.div
                animate={prefersReducedMotion ? undefined : { scale: activeTrack === 'Development' ? 1.04 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3 ${
                  activeTrack === 'Development'
                    ? 'bg-white/20 text-white'
                    : 'bg-[#EDF6F5] text-[#629F96] group-hover:bg-[#629F96] group-hover:text-white'
                }`}
              >
                <Code2 className="w-6 h-6" />
              </motion.div>
              <div className="min-w-0">
                <span className="text-base sm:text-lg font-bold tracking-tight block truncate">
                  {language === 'ar' ? 'تطوير وبرمجة الويب' : language === 'fr' ? 'Développement Web' : 'Web Development'}
                </span>
                <span
                  className={`text-xs sm:text-sm block truncate transition-colors duration-200 ${
                    activeTrack === 'Development' ? 'text-white/90' : 'text-[#55626B]'
                  }`}
                >
                  {language === 'ar'
                    ? 'React، Next.js، المتاجر والأداء الفائق'
                    : language === 'fr'
                    ? 'React, Next.js, E-commerce & Performance'
                    : 'React, Next.js, E-Commerce & Speed'}
                </span>
              </div>
            </div>

            <span
              className={`relative z-10 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-200 ${
                activeTrack === 'Development'
                  ? 'border-white bg-white/15'
                  : 'border-[#C5D6D3] group-hover:border-[#629F96]'
              }`}
              aria-hidden="true"
            >
              {activeTrack === 'Development' && (
                <>
                  {!prefersReducedMotion && (
                    <motion.span
                      animate={{ scale: [1, 1.8, 1], opacity: [0.45, 0, 0.45] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full bg-white/40"
                    />
                  )}
                  <motion.span
                    layoutId="services-track-dot"
                    transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 450, damping: 28 }}
                    className="w-2.5 h-2.5 rounded-full bg-white relative z-10"
                  />
                </>
              )}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Active Track Intro Banner */}
      <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#EDF6F5] via-[#F4FAF9] to-white border border-[#DCECE9] flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[#629F96] block">
            {activeTrack === 'Design' ? t('track_design_btn') : t('track_engineering_btn')}
          </span>
          <h3 className="text-lg sm:text-2xl font-bold text-[#182026]">
            {currentTrackTitle}
          </h3>
          <p className="text-xs sm:text-base text-[#55626B] max-w-2xl leading-relaxed">
            {currentTrackDesc}
          </p>
        </div>

        <button
          onClick={() => handleSelectServiceForContact(activeTrack === 'Design' ? 'Senior Product Designer & Frontend Lead' : 'Next.js & React 19 Web Architecture')}
          className="w-full md:w-auto justify-center shrink-0 min-h-[44px] px-6 py-3 rounded-full bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
        >
          <span>{t('service_request_btn')}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {currentTrackItems.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            className="group p-4 sm:p-7 rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] transition-all duration-300 shadow-[0_4px_20px_rgba(24,32,38,0.03)] hover:shadow-[0_12px_30px_rgba(98,159,150,0.12)] flex flex-col justify-between space-y-4 sm:space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="p-2.5 rounded-xl bg-[#EDF6F5] border border-[#DCECE9]">
                  {getIcon(service.iconName)}
                </div>
                <span className="text-xs font-medium text-[#629F96]">
                  {service.impactArea || service.timeline}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-bold text-[#182026] tracking-tight">
                  {service.title}
                </h4>
                <p className="text-xs text-[#7A8790] font-medium">{service.tagline}</p>
              </div>

              <p className="text-sm text-[#55626B] leading-relaxed">
                {service.description}
              </p>

              {/* Deliverables checklist */}
              <div className="space-y-2 pt-3 border-t border-[#EEF4F3]">
                <span className="text-xs font-semibold text-[#182026] block">
                  {t('service_deliverables_label')}
                </span>
                <ul className="space-y-1.5 text-xs text-[#55626B]">
                  {service.deliverables.map((item, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-[#629F96] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
