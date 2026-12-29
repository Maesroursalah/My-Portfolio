import { CaseStudy, ServiceTrack, ToolStack, TimelineItem, Testimonial, StatItem, SkillItem, SoftwareToolGroup, GraphicProjectItem } from '../types';

const MAGICOO_WEBSITE_SCREENSHOTS = [
  "https://maesroursalah.github.io/portfolio/MS%20SCREENSHOTS/Capture%20d%27%C3%A9cran%202026-12-28%20031302.png",
  "https://maesroursalah.github.io/portfolio/MS%20SCREENSHOTS/Capture%20d%27%C3%A9cran%202026-12-28%20031325.png",
  "https://maesroursalah.github.io/portfolio/MS%20SCREENSHOTS/Capture%20d%27%C3%A9cran%202026-12-28%20031406.png",
  "https://maesroursalah.github.io/portfolio/MS%20SCREENSHOTS/Capture%20d%27%C3%A9cran%202026-12-28%20032025.png",
  "https://maesroursalah.github.io/portfolio/MS%20SCREENSHOTS/Capture%20d%27%C3%A9cran%202026-12-28%20032107.png",
  "https://maesroursalah.github.io/portfolio/MS%20SCREENSHOTS/Capture%20d%27%C3%A9cran%202026-12-28%20032206.png",
  "https://maesroursalah.github.io/portfolio/MS%20SCREENSHOTS/Capture%20d%27%C3%A9cran%202026-12-28%20032254.png",
  "https://maesroursalah.github.io/portfolio/MS%20SCREENSHOTS/Capture%20d%27%C3%A9cran%202026-12-28%20032320.png",
  "https://maesroursalah.github.io/portfolio/MS%20SCREENSHOTS/Capture%20d%27%C3%A9cran%202026-12-28%20032349.png",
  "https://maesroursalah.github.io/portfolio/MS%20SCREENSHOTS/Capture%20d%27%C3%A9cran%202026-12-28%20032425.png"
];

const MAGICOO_DASHBOARD_SCREENSHOTS = [
  "https://maesroursalah.github.io/portfolio/MS%20DASHBOARD/Capture%20d%27%C3%A9cran%202026-12-28%20032626.png",
  "https://maesroursalah.github.io/portfolio/MS%20DASHBOARD/Capture%20d%27%C3%A9cran%202026-12-28%20032711.png",
  "https://maesroursalah.github.io/portfolio/MS%20DASHBOARD/Capture%20d%27%C3%A9cran%202026-12-28%20032750.png",
  "https://maesroursalah.github.io/portfolio/MS%20DASHBOARD/Capture%20d%27%C3%A9cran%202026-12-28%20032825.png",
  "https://maesroursalah.github.io/portfolio/MS%20DASHBOARD/Capture%20d%27%C3%A9cran%202026-12-28%20032850.png",
  "https://maesroursalah.github.io/portfolio/MS%20DASHBOARD/Capture%20d%27%C3%A9cran%202026-12-28%20032912.png",
  "https://maesroursalah.github.io/portfolio/MS%20DASHBOARD/Capture%20d%27%C3%A9cran%202026-12-28%20032954.png",
  "https://maesroursalah.github.io/portfolio/MS%20DASHBOARD/Capture%20d%27%C3%A9cran%202026-12-28%20033026.png",
  "https://maesroursalah.github.io/portfolio/MS%20DASHBOARD/Capture%20d%27%C3%A9cran%202026-12-28%20033055.png",
  "https://maesroursalah.github.io/portfolio/MS%20DASHBOARD/Capture%20d%27%C3%A9cran%202026-12-28%20033135.png"
];

export const PERSONAL_INFO = {
  name: "MESROUR SALAH EDDINE",
  logo: "https://maesroursalah.github.io/portfolio/Teal%20Infinity%20Loop%20Emblem.png",
  title: "Designer Graphique x Développeur Web",
  tagline: "Designer Graphique & Développeur Web indépendant (profil hybride) disponible pour un poste à temps plein.",
  bio: "Je suis un créateur pluridisciplinaire spécialisé dans la conception d'identités de marque de bout en bout et le développement web. De la création de logos uniques et de chartes graphiques complètes à l'écriture d'un code propre pour des sites web sur mesure, je veille à ce que chaque point de contact soit visuellement marquant et techniquement optimisé.",
  avatar: "https://i.postimg.cc/WbzYf3hk/Untitled-design-(37).png",
  location: "Casablanca Sidi Maarouf, Maroc",
  email: "messroursalah@gmail.com",
  phone: "0652297244",
  whatsapp: "https://wa.me/212652297244",
  availability: "Disponible pour un poste à temps plein (Designer Graphique x Développeur Web)",
  socials: {
    behance: "https://behance.net/mesroursalaheddine",
    dribbble: "https://dribbble.net/mesroursalah",
    github: "https://github.com/Maesroursalah",
    linkedin: "https://linkedin.com/in/mesroursalaheddine",
    instagram: "https://instagram.com/mesrour.design",
  }
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "magicoo-store",
    title: "MAGICOO STORE",
    client: "MAGICOO STORE",
    year: "2025",
    category: "Branding & Web",
    isFeatured: true,
    tags: ["E-Commerce", "Boutique en Ligne", "Dashboard Admin", "Next.js & React", "Design System", "Store"],
    thumbnail: "https://maesroursalah.github.io/portfolio/Untitled%20Design%20%284%29.png",
    heroImage: MAGICOO_WEBSITE_SCREENSHOTS[0],
    summary: "Écosystème Complet : Boutique E-Commerce & Tableau de Bord de Contrôle Produits",
    projectType: "Boutique Web (Front-Office) + Dashboard Admin (Back-Office)",
    industry: "E-Commerce & Retail Lifestyle",
    targetAudience: "Acheteurs en ligne & Équipe de gestion catalogue / stock",
    coreFocus: "Architecture Dual-Interface : Vente Client & Contrôle Produits Temps Réel",
    process: "MAGICOO STORE est une solution e-commerce complète combinant une vitrine commerciale fluide pour les clients finaux et un tableau de bord d'administration dédié au pilotage des produits. Conçue de bout en bout, la plateforme relie directement la gestion des fiches produits, des tarifs et des stocks SKU au catalogue en ligne sans friction technique.",
    designSystemSpecs: {
      summary: "L'identité visuelle relie l'univers éditorial de la boutique et la lisibilité analytique du tableau de bord administrateur autour d'une palette cohérente :",
      colors: [
        { name: "Sauge Minérale", hex: "#629F96", role: "Accent Principal & États Actifs", textColor: "#ffffff" },
        { name: "Noir Obsidienne", hex: "#182026", role: "Sidebar Admin & Typographie", textColor: "#ffffff" },
        { name: "Ivoire Studio", hex: "#FAF9F6", role: "Toile Boutique & Lisibilité", textColor: "#000000" }
      ],
      footerNote: "Un langage visuel unifié permettant aux équipes internes de gérer le catalogue avec précision tout en offrant une expérience client raffinée."
    },
    problem: "Les boutiques classiques séparent souvent la vitrine client et la gestion des stocks sur des outils lourds, ce qui ralentit la mise à jour des prix, la gestion des références SKU et la réactivité lors des ruptures.",
    solution: "Développement d'un écosystème unifié : une boutique e-commerce rapide côté client et un Dashboard Admin sur mesure permettant de contrôler chaque produit (stock, prix, statut actif/masqué, variantes) et de suivre les commandes en temps réel.",
    myRoleSpecs: {
      title: "Architecte UI/UX & Développeur Full-Stack (Site + Dashboard)",
      description: "Conception et développement intégral des deux volets complémentaires de la plateforme :",
      responsibilities: [
        { title: "Boutique E-Commerce (Front-Office)", text: "Design éditorial du catalogue, fiches produits détaillées, filtres rapides et tunnel panier fluide." },
        { title: "Dashboard Admin (Back-Office)", text: "Création de l'interface de contrôle produits : gestion SKU, mise à jour des stocks, tarifs et statuts de publication." },
        { title: "Synchronisation & Performance", text: "Liaison directe entre les modifications du panneau d'administration et l'affichage temps réel sur le site." }
      ]
    },
    techStackTools: [
      "Figma",
      "React 19",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Dashboard CRUD Produits"
    ],
    keyPlatformFeatures: [
      { title: "Boutique E-Commerce Haute Conversion", text: "Grille produit claire, ajout rapide au panier et navigation responsive pensée mobile-first." },
      { title: "Tableau de Contrôle Produits (CRUD)", text: "Interface dédiée pour ajouter, modifier ou masquer des produits et ajuster les prix en un clic." },
      { title: "Monitoring Stock & Alertes SKU", text: "Suivi instantané des quantités disponibles avec indicateurs visuels de stock faible ou rupture." },
      { title: "Analytique Ventes & Commandes", text: "Vue synthétique des performances commerciales, suivi des commandes et gestion des statuts." }
    ],
    dashboardSpecs: {
      title: "Tableau de Bord Admin — Contrôle Produits",
      subtitle: "Back-Office Centralisé · Synchronisation Instantanée Boutique ↔ Stock",
      summary: "Le cœur opérationnel de MAGICOO STORE : un panneau d'administration conçu pour piloter l'ensemble du catalogue produit sans dépendance technique. Chaque modification de stock, tarif ou visibilité est répercutée immédiatement sur la boutique en ligne.",
      previewImage: MAGICOO_DASHBOARD_SCREENSHOTS[0],
      screenshots: MAGICOO_DASHBOARD_SCREENSHOTS,
      highlights: [
        { label: "Catalogue SKU", value: "CRUD Complet" },
        { label: "Contrôle Stock", value: "Temps Réel" },
        { label: "Tarification", value: "Édition Directe" },
        { label: "Publication", value: "Toggle Actif / Masqué" }
      ],
      modules: [
        { title: "Gestion des Fiches Produits", text: "Création et édition des titres, visuels, descriptions, catégories et variantes directement depuis le tableau de bord." },
        { title: "Contrôle d'Inventaire & Alertes", text: "Suivi des quantités par référence SKU avec badges automatiques (En stock, Stock faible) pour anticiper les réassorts." },
        { title: "Pilotage Prix & Statut en 1 Clic", text: "Ajustement rapide des tarifs et interrupteur de visibilité permettant d'activer ou retirer un produit instantanément." },
        { title: "Suivi des Ventes & Commandes", text: "Graphique d'activité commerciale et file de traitement des commandes clients centralisée." }
      ]
    },
    strategicTakeaway: {
      summary: "MAGICOO STORE réunit l'attractivité d'une boutique moderne et la puissance d'un back-office sur mesure pour un contrôle total des produits.",
      keyGrowthTakeaway: "Donner au propriétaire un dashboard clair et réactif pour gérer stock, prix et commandes accélère la mise en marché et élimine les erreurs d'inventaire."
    },
    metrics: [
      { label: "Architecture", value: "Site + Dashboard" },
      { label: "Contrôle Produits", value: "Temps Réel" },
      { label: "Gestion Stock", value: "SKU & Alertes" },
      { label: "Expérience Client", value: "Mobile-First" }
    ],
    deliverables: [
      "Boutique E-Commerce complète (Front-Office client)",
      "Dashboard Admin de gestion et contrôle des produits",
      "Module inventaire SKU avec alertes de stock automatiques",
      "Édition directe des prix, visuels et statuts de publication",
      "Graphiques de suivi des ventes et gestion des commandes"
    ],
    gallery: MAGICOO_WEBSITE_SCREENSHOTS,
    screenshots: MAGICOO_WEBSITE_SCREENSHOTS,
    liveUrl: "https://magicoostore.github.io/FINAL-website/"
  },
  {
    id: "zaphyre",
    title: "ZAPHYRE",
    client: "ZAPHYRE Parfums",
    year: "2025",
    category: "Branding & Web",
    tags: ["E-Commerce", "Parfumerie de Luxe", "B2B / B2C", "Expérience de Marque"],
    thumbnail: "https://noureddinelmobaraki-web.github.io/nl-audio-cdn/BG.SITES/1.png",
    heroImage: "https://noureddinelmobaraki-web.github.io/nl-audio-cdn/BG.SITES/1.png",
    summary: "Écosystème E-Commerce de Parfums de Prestige & Expérience de Marque",
    projectType: "Écosystème E-Commerce (B2C & Vente en Gros B2B)",
    industry: "Haute Parfumerie & Cosmétiques",
    targetAudience: "Clients particuliers & Grossistes / Distributeurs de parfums",
    coreFocus: "Direction Artistique UI & Logistique de Livraison Localisée",
    process: "ZAPHYRE est une plateforme e-commerce minimaliste et haut de gamme dédiée à la présentation de fragrances d'exception. Bâtie sur une architecture commerciale hybride, la plateforme répond à un double circuit : offrir des coffrets de parfums sur mesure aux particuliers (B2C) et proposer un accès rapide aux acheteurs professionnels et distributeurs agréés (B2B). L'objectif était de créer une expérience digitale d'élite intégrant la logistique locale au cœur d'un univers de luxe.",
    designSystemSpecs: {
      summary: "La stratégie visuelle a été conçue pour transmettre élégance, prestige et lisibilité absolue. En rupture avec les boutiques surchargées, l'interface repose sur une palette contrastée et maîtrisée :",
      colors: [
        { name: "Bleu Saphir Profond", hex: "#0E1E38", role: "Autorité Principale", textColor: "#ffffff" },
        { name: "Or Désert Mat", hex: "#D4AF37", role: "Accents de Luxe", textColor: "#000000" }
      ],
      footerNote: "Cette palette assure une hiérarchie nette entre les appels à l'action, les états de navigation et les gammes sélectives tout en préservant une lecture fluide."
    },
    problem: "La friction B2C/B2B : concevoir une mise en page intuitive qui met en avant les coffrets particuliers (« Les Packs de Zaphyre ») tout en offrant aux comptes professionnels (« Grossiste Parfum ») un portail rapide vers les catalogues en gros avec quantité minimale de commande stricte (MOQ : 24 pièces).",
    solution: "Intégration de livraison localisée : mise en place d'un module fluide de calcul des frais de port directement dans le tunnel d'achat (« Votre Ville »). Le système adapte automatiquement les tarifs de transport urbain et affiche les forfaits par ville à travers les principaux pôles économiques.",
    myRoleSpecs: {
      title: "Designer & Développeur Full-Stack Principal",
      description: "En tant que Designer & Développeur Full-Stack principal, j'ai assuré la maîtrise complète de l'architecture système, du prototypage produit jusqu'au déploiement final :",
      responsibilities: [
        { title: "Identité Visuelle & UX", text: "Création des hiérarchies typographiques, des design systems UI et des grilles de présentation responsives." },
        { title: "Ingénierie Logistique", text: "Intégration de sélecteurs de livraison en temps réel gérant les barèmes tarifaires selon chaque ville." },
        { title: "Développement Frontend", text: "Développement d'interfaces modulaires et optimisées garantissant un parcours d'achat fluide mobile-first." }
      ]
    },
    techStackTools: [],
    keyPlatformFeatures: [
      { title: "Portail à Double Niveau", text: "Parcours ciblés séparant proprement l'expérience client particulier de l'accès catalogue réservé aux grossistes." },
      { title: "Moteur Matriciel de Livraison", text: "Sélecteur interactif par ville ajustant automatiquement les frais d'expédition dès la validation du panier." },
      { title: "Navigation Minimaliste Épurée", text: "Grilles de filtrage segmentées par profils (Tout, Homme, Femme, Unisexe, Packs, Grossiste)." }
    ],
    strategicTakeaway: {
      summary: "La mise en production a doté ZAPHYRE d'une vitrine digitale crédible et structurée, alliant esthétique de haute parfumerie et exigences commerciales avancées.",
      keyGrowthTakeaway: "Associer une direction artistique affirmée (Saphir & Or) à un module de livraison localisé renforce la confiance des acheteurs et augmente nettement la conversion en B2C comme en B2B."
    },
    metrics: [
      { label: "Canaux de Vente", value: "B2C / B2B" },
      { label: "Standard MOQ", value: "24 Pcs" },
      { label: "Module Logistique", value: "Temps réel" },
      { label: "Conversion Panier", value: "Optimisée" }
    ],
    deliverables: [
      "Architecture UX/UI complète & grilles responsives",
      "Parcours différenciés Particuliers & Catalogue Grossiste",
      "Design System de luxe Saphir & Or",
      "Module de calcul de livraison par ville (« Votre Ville »)",
      "Navigation par filtres (Tout, Homme, Femme, Unisexe, Packs, Grossiste)",
      "Parcours d'achat optimisé Mobile-First"
    ],
    gallery: [
      "https://maesroursalah.github.io/portfolio/zaphyre%20screenshots/Capture%20d%27%C3%A9cran%202026-12-28%20024446.png",
      "https://maesroursalah.github.io/portfolio/zaphyre%20screenshots/Capture%20d%27%C3%A9cran%202026-12-28%20024617.png",
      "https://maesroursalah.github.io/portfolio/zaphyre%20screenshots/Capture%20d%27%C3%A9cran%202026-12-28%20024705.png",
      "https://maesroursalah.github.io/portfolio/zaphyre%20screenshots/Capture%20d%27%C3%A9cran%202026-12-28%20024759.png",
      "https://maesroursalah.github.io/portfolio/zaphyre%20screenshots/Capture%20d%27%C3%A9cran%202026-12-28%20024834.png"
    ],
    screenshots: [
      "https://maesroursalah.github.io/portfolio/zaphyre%20screenshots/Capture%20d%27%C3%A9cran%202026-12-28%20024446.png",
      "https://maesroursalah.github.io/portfolio/zaphyre%20screenshots/Capture%20d%27%C3%A9cran%202026-12-28%20024617.png",
      "https://maesroursalah.github.io/portfolio/zaphyre%20screenshots/Capture%20d%27%C3%A9cran%202026-12-28%20024705.png",
      "https://maesroursalah.github.io/portfolio/zaphyre%20screenshots/Capture%20d%27%C3%A9cran%202026-12-28%20024759.png",
      "https://maesroursalah.github.io/portfolio/zaphyre%20screenshots/Capture%20d%27%C3%A9cran%202026-12-28%20024834.png"
    ],
    liveUrl: "https://zaphyre.netlify.app/",
    behanceUrl: "https://behance.net/mesroursalaheddine",
    colorPalette: [
      { name: "Noir Obsidienne", hex: "#0F0706", role: "Toile Principale / Fond Profond", textColor: "#ffffff" },
      { name: "Velours Pourpre Profond", hex: "#381B19", role: "Bordures Structurelles & Cadres", textColor: "#ffffff" },
      { name: "Or Rose Métallisé", hex: "#D68379", role: "Accent Principal & Dorure", textColor: "#000000" },
      { name: "Crème Soie Chaude", hex: "#FFF8F0", role: "Typographie Serif & Contraste", textColor: "#000000" },
      { name: "Or Oud Royal", hex: "#E5C158", role: "Détails Flacon & Emblème", textColor: "#000000" }
    ],
    typography: {
      displayFont: "Playfair Display / Cormorant Garamond",
      displayUsage: "Titres Serif de Luxe & Nomenclature Produits (Titres, Éditions)",
      arabicFont: "Amiri / Calligraphie Naskh Traditionnelle",
      arabicUsage: "Slogan Officiel : « فن العطر الراقي » (L'Art de la Fragrance Raffinée)",
      bodyFont: "Plus Jakarta Sans / Outfit",
      bodyUsage: "Contrôles E-Commerce, Notes Olfactives, Fiches Techniques & Navigation",
      sampleText: "ZAPHYRE — L'essence du luxe — Extrait de Parfum 100ml",
      arabicSampleText: "زافير — فن العطر الراقي — عطور فاخرة مخصصة"
    },
    brandSpecs: {
      logoConcept: "Monogramme « Z » sur mesure entrelacé dans des anneaux dorés concentriques et une trame géométrique étoilée, symbolisant le patrimoine de la haute parfumerie.",
      slogan: "L'essence du luxe — فن العطر الراقي",
      packagingSpecs: "Flacon en cristal lourd 100ml avec capot magnétique obsidienne, marquage à chaud or rose et coffret écrin doublé velours.",
      architecture: "Application e-commerce headless déployée sur Netlify (zaphyre.netlify.app) avec rendu ultra-rapide et support bilingue LTR/RTL.",
      scentPyramid: {
        top: ["Bergamote de Calabre", "Safran d'Iran", "Cardamome Verte"],
        heart: ["Rose de Mai (Grasse)", "Jasmin Sambac", "Iris Noir Noble"],
        base: ["Oud Royal du Laos", "Ambre Gris Intense", "Bois de Santal", "Vanille de Madagascar"]
      }
    }
  },
  {
    id: "momento",
    title: "MOMENTO",
    client: "Casa Watch Boutique",
    year: "2025",
    category: "Branding & Web",
    tags: ["Horlogerie", "E-Commerce de Luxe", "CRO & Panier Moyen", "Vente Directe"],
    thumbnail: "https://noureddinelmobaraki-web.github.io/nl-audio-cdn/BG.SITES/2.png",
    heroImage: "https://noureddinelmobaraki-web.github.io/nl-audio-cdn/BG.SITES/2.png",
    summary: "Casa Watch Boutique • Plateforme E-Commerce Horlogère & Architecture à Haute Conversion",
    projectType: "Plateforme E-Commerce de Luxe (Direct-to-Consumer)",
    industry: "Horlogerie & Montres de Prestige",
    targetAudience: "Maroc (Clientèle à forte intention d'achat)",
    coreFocus: "Optimisation du Panier Moyen (AOV) & Tunnel Panier Sans Friction",
    process: "MOMENTO (Casa Watch Boutique) est une boutique e-commerce stylisée et orientée performance mettant en valeur des garde-temps d'exception. Conçue autour des leviers de conversion locaux, la plateforme allie le prestige de l'horlogerie traditionnelle à des parcours transactionnels optimisés pour le commerce social à forte vélocité.",
    designSystemSpecs: {
      summary: "L'interface écarte toute surcharge visuelle pour privilégier un langage éditorial digne des lookbooks internationaux. L'intégration explicite d'ancres de réassurance comme « Photos Réelles » et « Paiement à la livraison » lève immédiatement les freins à l'achat dès la découverte.",
      colors: [
        { name: "Ivoire Doux / Crème", hex: "#FDFBF7", role: "Toile Anti-Fatigue", textColor: "#000000" },
        { name: "Noir Obsidienne", hex: "#111111", role: "Contraste Transactionnel", textColor: "#ffffff" },
        { name: "Or Mat", hex: "#C5A059", role: "Signature Horlogère", textColor: "#000000" }
      ],
      footerNote: "Typographie éditoriale et gestion généreuse des espaces négatifs pensées pour maximiser prestige et taux de transformation."
    },
    problem: "1. Navigation Catalogue & Sélection : structurer un répertoire multi-marques (53 modèles) sans alourdir la navigation. 2. Maximiser le panier moyen : augmenter la valeur de chaque commande. 3. Suppression des frictions : réduire l'abandon lors des tunnels multi-étapes.",
    solution: "1. Carrousel Horizontal Structuré : cartes de collections distinctes (Homme / Femme) associées à un filtre fluide par maison horlogère (Boss, Cartier, Casio). 2. Vente Additionnelle Native : ajout en un clic du coffret cadeau (« Avez-vous besoin du coffret de la montre ? +25 dh ») directement dans le tiroir panier. 3. Tiroir de Commande Intégré : formulaire en une étape calculant dynamiquement les frais par ville (ex. Casablanca 20 dh).",
    myRoleSpecs: {
      title: "Direction Artistique, CRO & Ingénierie Marché Local",
      description: "Prise en charge complète du design éditorial, de l'optimisation du taux de conversion (CRO) et de l'intégration logistique locale :",
      responsibilities: [
        { title: "Direction Artistique & UI", text: "Mise en scène typographique via des polices Serif éditoriales et une composition aérée haut de gamme." },
        { title: "Optimisation de Conversion (CRO)", text: "Déploiement d'appels à l'action incitatifs et d'un tiroir panier instantané orienté passage à l'acte." },
        { title: "Ingénierie Locale", text: "Intégration des protocoles locaux : calcul automatique des frais par ville et paiement à la livraison." }
      ]
    },
    techStackTools: [
      "Figma",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Tunnel Panier Tiroir",
      "Upsell Natif Panier",
      "Logistique Dynamique par Ville"
    ],
    keyPlatformFeatures: [
      { title: "Filtres Multi-Niveaux Fluides", text: "Contrôles rapides permettant de filtrer instantanément par genre et par marque horlogère (Boss, Cartier, Casio)." },
      { title: "Fiches Produits Haute Intention", text: "Affichage tarifaire épuré, liens d'action clairs et carrousels photo macro valorisant l'authenticité des finitions." },
      { title: "Tunnel de Commande en Tiroir", text: "Panier dynamique gérant quantités en direct, ajout du coffret cadeau et frais de livraison calculés en temps réel." }
    ],
    strategicTakeaway: {
      summary: "L'architecture de MOMENTO constitue un modèle idéal pour le e-commerce de luxe local et évolutif. En intégrant l'upsell au cœur du panier dans un écrin éditorial soigné, la boutique rassure le client tout en maximisant la marge par commande.",
      keyGrowthTakeaway: "Enseignement UX : la haute conversion ne nécessite pas de bannières promotionnelles agressives. Une direction artistique soignée associée à une commande fluide en une étape surclasse les schémas classiques."
    },
    metrics: [
      { label: "Taille du Catalogue", value: "53 Modèles" },
      { label: "Moteur de Commande", value: "Tiroir 1 Étape" },
      { label: "Upsell Panier", value: "Natif +25 DH" },
      { label: "Gage de Confiance", value: "Cash à Livraison" }
    ],
    deliverables: [
      "Direction Artistique éditoriale & Lookbook Casa Watch Boutique",
      "Carrousel de filtres multi-marques (Boss, Cartier, Casio)",
      "Tiroir panier coulissant avec ajout Coffret Cadeau (« +25 dh »)",
      "Tunnel de commande en 1 étape avec tarif par ville (Casablanca 20 dh)",
      "Badges de réassurance locaux (« Photos Réelles » & « Paiement à la livraison »)",
      "Galerie produit haute précision macro"
    ],
    gallery: [
      "https://maesroursalah.github.io/portfolio/momento%20screenshots/Capture%20d%27%C3%A9cran%202026-12-29%20022519.png",
      "https://maesroursalah.github.io/portfolio/momento%20screenshots/Capture%20d%27%C3%A9cran%202026-12-29%20022656.png",
      "https://maesroursalah.github.io/portfolio/momento%20screenshots/Capture%20d%27%C3%A9cran%202026-12-29%20022725.png",
      "https://maesroursalah.github.io/portfolio/momento%20screenshots/Capture%20d%27%C3%A9cran%202026-12-29%20022824.png",
      "https://maesroursalah.github.io/portfolio/momento%20screenshots/Capture%20d%27%C3%A9cran%202026-12-29%20022903.png"
    ],
    screenshots: [
      "https://maesroursalah.github.io/portfolio/momento%20screenshots/Capture%20d%27%C3%A9cran%202026-12-29%20022519.png",
      "https://maesroursalah.github.io/portfolio/momento%20screenshots/Capture%20d%27%C3%A9cran%202026-12-29%20022656.png",
      "https://maesroursalah.github.io/portfolio/momento%20screenshots/Capture%20d%27%C3%A9cran%202026-12-29%20022725.png",
      "https://maesroursalah.github.io/portfolio/momento%20screenshots/Capture%20d%27%C3%A9cran%202026-12-29%20022824.png",
      "https://maesroursalah.github.io/portfolio/momento%20screenshots/Capture%20d%27%C3%A9cran%202026-12-29%20022903.png"
    ],
    liveUrl: "https://momentowatch.github.io/ma/",
    colorPalette: [
      { name: "Ivoire Doux / Crème", hex: "#FDFBF7", role: "Toile Anti-Fatigue", textColor: "#000000" },
      { name: "Noir Obsidienne", hex: "#111111", role: "Contraste Transactionnel", textColor: "#ffffff" },
      { name: "Or Mat", hex: "#C5A059", role: "Signature Horlogère", textColor: "#000000" }
    ],
    typography: {
      displayFont: "Didot / Playfair Display",
      displayUsage: "Titres Serif Éditoriaux, Maisons Horlogères & Nomenclature Modèles",
      bodyFont: "Plus Jakarta Sans / Swiss Clean Sans",
      bodyUsage: "Fiches techniques, sélecteurs de villes et commandes du panier",
      sampleText: "MOMENTO — Casa Watch Boutique — Garde-Temps d'Exception"
    },
    brandSpecs: {
      logoConcept: "Typographie Serif minimaliste à l'interlettrage maîtrisé, évoquant la tradition horlogère suisse et l'élégance d'une boutique casablancaise.",
      slogan: "Casa Watch Boutique • Étude de Cas E-Commerce de Luxe",
      packagingSpecs: "Option coffret cadeau de présentation (« Coffret Montre ») intégrée directement dans le mini-panier (+25 DH)."
    }
  }
];

export const SERVICE_TRACKS: ServiceTrack[] = [
  {
    track: "Design",
    subtitle: "Stratégie UI/UX d'Entreprise & Design Systems",
    description: "Architecture de tokens de design accessibles, bibliothèques atomiques Figma et interfaces centrées utilisateur pour logiciels complexes.",
    items: [
      {
        id: "design-systems",
        title: "Design Systems Atomiques & Tokens",
        tagline: "Tokens Figma, bibliothèques de composants & documentation",
        description: "Standardisation des éléments visuels en tokens atomiques évolutifs (couleurs, typographie, espacements, thèmes) avec spécifications développeurs.",
        deliverables: [
          "Bibliothèque de composants Figma & Tokens",
          "Tokens d'accessibilité et contraste WCAG AAA",
          "Guides interactifs & spécifications de composants",
          "Infrastructure thèmes clair & sombre",
          "Handoff UI multi-plateforme"
        ],
        timeline: "Compétence Clé",
        impactArea: "Zéro Incohérence UI",
        iconName: "Palette"
      },
      {
        id: "ui-ux-architecture",
        title: "UI/UX Produit & Architecture d'Information",
        tagline: "Flux utilisateurs, UI haute fidélité & prototypes interactifs",
        description: "Interfaces web basées sur l'ergonomie pour flux complexes, portails SaaS multi-étapes et tableaux de bord à haute fréquence.",
        deliverables: [
          "Cartographie des parcours & architecture d'information",
          "Wireframes haute fidélité & écrans d'application",
          "Prototypes Figma cliquables",
          "Micro-interactions du parcours utilisateur",
          "Audit d'utilisabilité & spécifications"
        ],
        timeline: "Compétence Clé",
        impactArea: "+65% Rapidité de Flux",
        iconName: "Layout"
      },
      {
        id: "brand-art-direction",
        title: "Identité Produit & Systèmes de Marque",
        tagline: "Langage visuel, typographie & identité d'entreprise",
        description: "Création d'identités visuelles cohérentes pour produits numériques, startups technologiques et suites logicielles d'entreprise.",
        deliverables: [
          "Identité visuelle & charte graphique d'entreprise",
          "Échelle typographique personnalisée",
          "Bibliothèque d'iconographie & illustrations vectorielles",
          "Supports imprimés et numériques",
          "Manuel de marque & référentiel d'actifs"
        ],
        timeline: "Compétence Clé",
        impactArea: "100% Cohérence de Marque",
        iconName: "PenTool"
      }
    ]
  },
  {
    track: "Development",
    subtitle: "Ingénierie Web Full-Stack & Architecture React",
    description: "Traduction des spécifications en codebases modulaires et propres sous Next.js 15 & React 19 pensées pour la vitesse et la sécurité.",
    items: [
      {
        id: "nextjs-web-apps",
        title: "Ingénierie Next.js 15 & React 19",
        tagline: "Plateformes web full-stack bâties pour la performance",
        description: "Applications web de production développées avec Next.js App Router, React Server Components, TypeScript et une architecture saine.",
        deliverables: [
          "Architecture TypeScript modulaire et propre",
          "Mises en page responsives Tailwind CSS v4",
          "Animations & micro-interactions Framer Motion",
          "Gestion d'état & intégration d'API",
          "Déploiement cloud & conteneurisé automatisé"
        ],
        timeline: "Compétence Clé",
        impactArea: "Niveau Production",
        iconName: "Code2"
      },
      {
        id: "ecommerce-headless",
        title: "E-Commerce Headless & Moteurs Web",
        tagline: "Boutiques à forte conversion & architectures transactionnelles",
        description: "Boutiques sur mesure optimisées pour un chargement sous la seconde, configurateurs interactifs et tunnels de paiement fluides.",
        deliverables: [
          "Configurateur produit interactif",
          "Intégration de passerelles de paiement sécurisées",
          "Optimisation conversion panier & commande",
          "Synchronisation stocks & API REST",
          "Analytique temps réel & suivi pixels"
        ],
        timeline: "Compétence Clé",
        impactArea: "Vitesse Sous la Seconde",
        iconName: "ShoppingBag"
      },
      {
        id: "performance-seo",
        title: "Core Web Vitals & Optimisation Frontend",
        tagline: "Refonte applicative pour des scores Lighthouse 95+",
        description: "Optimisation technique poussée pour éliminer les décalages de mise en page (CLS), réduire le LCP et respecter les SLA d'entreprise.",
        deliverables: [
          "Diagnostic & refactorisation Core Web Vitals",
          "Pipelines d'optimisation images & médias",
          "Code splitting & réduction du bundle",
          "Mises en conformité accessibilité WCAG AA",
          "Données structurées Schema & SEO technique"
        ],
        timeline: "Compétence Clé",
        impactArea: "Lighthouse 95+",
        iconName: "Zap"
      }
    ]
  }
];

export const TOOL_STACK: ToolStack[] = [
  { name: "Figma", category: "Design", experience: "9+ ans", icon: "Figma", color: "#F24E1E" },
  { name: "Adobe Illustrator", category: "Design", experience: "8+ ans", icon: "PenTool", color: "#FF9A00" },
  { name: "Adobe Photoshop", category: "Design", experience: "8+ ans", icon: "Image", color: "#31A8FF" },
  { name: "After Effects", category: "Design", experience: "6+ ans", icon: "Film", color: "#9999FF" },
  { name: "Next.js 15", category: "Development", experience: "5+ ans", icon: "Globe", color: "#000000" },
  { name: "React 19", category: "Development", experience: "6+ ans", icon: "Atom", color: "#61DAFB" },
  { name: "TypeScript", category: "Development", experience: "5+ ans", icon: "FileCode", color: "#3178C6" },
  { name: "Tailwind CSS v4", category: "Development", experience: "5+ ans", icon: "Wind", color: "#06B6D4" },
  { name: "Motion / Framer", category: "Development", experience: "4+ ans", icon: "Layers", color: "#0055FF" },
  { name: "Node.js & Express", category: "Development", experience: "5+ ans", icon: "Server", color: "#339933" },
  { name: "Git & GitHub", category: "Workflow", experience: "7+ ans", icon: "GitBranch", color: "#F05032" },
  { name: "Vercel / Cloud", category: "Workflow", experience: "5+ ans", icon: "Cloud", color: "#000000" },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2024 — Présent",
    role: "Lead Designer & Ingénieur Frontend Senior",
    company: "Apex Digital Agency",
    location: "Casablanca Sidi Maarouf, Maroc",
    description: "Architecture de plateformes digitales d'entreprise, systèmes de design graphique et applications web React/Next.js en profil hybride.",
    skills: ["Next.js", "Design Systems", "Stratégie Produit", "TypeScript", "Direction Technique"]
  },
  {
    year: "2022 — 2024",
    role: "Ingénieur Produit UI/UX Senior",
    company: "TechPulse Enterprise Solutions",
    location: "Casablanca, Maroc",
    description: "Conception et développement d'applications fintech multi-devises, tableaux de bord médicaux et systèmes e-commerce à fort trafic.",
    skills: ["Tokens Figma", "Tailwind CSS", "React 18", "UX Fintech", "APIs REST"]
  },
  {
    year: "2020 — 2022",
    role: "Développeur UI/UX & Frontend",
    company: "Global Media Systems",
    location: "Casablanca Sidi Maarouf, Maroc",
    description: "Développement de portails web responsives, logiciels de gestion internes et interfaces clients conformes aux normes WCAG.",
    skills: ["React", "Composants UI", "Accessibilité (WCAG)", "TypeScript", "HTML5/CSS3"]
  },
  {
    year: "2018 — 2020",
    role: "Designer Visuel & Spécialiste Frontend",
    company: "Creative Vision Studio",
    location: "Casablanca, Maroc",
    description: "Création d'identités visuelles d'entreprise, campagnes motion design et intégrations web responsives pour marques commerciales.",
    skills: ["Illustrator", "Photoshop", "After Effects", "Typographie", "Ingénierie Web"]
  }
];

export const STATS: StatItem[] = [];

export const GRAPHIC_BRAND_SKILLS = {
  title: "Compétences Design Graphique & Marque",
  items: [
    {
      name: "Identité de Marque & Stratégie",
      skills: ["Création de Logos", "Identité Visuelle", "Charte Graphique", "Storytelling de Marque"]
    },
    {
      name: "Design Graphique & Impression",
      skills: ["Typographie", "Théorie des Couleurs", "Mise en Page", "Packaging", "Prépresse & Print", "Affiches & Art Vectoriel"]
    },
    {
      name: "Design Digital & Réseaux Sociaux",
      skills: ["Kits Réseaux Sociaux", "Publicités Digitales", "Bannières", "Supports Marketing"]
    },
    {
      name: "Design UI/UX",
      skills: ["Wireframing", "Prototypage", "Parcours Utilisateur", "Design d'Interface", "Design Systems"]
    }
  ]
};

export const WEB_DEV_SKILLS = {
  title: "Compétences Développement Web & Technique",
  items: [
    {
      name: "Développement Front-End",
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "Frameworks CSS Modernes (Tailwind CSS, Bootstrap)"]
    },
    {
      name: "Web Design & Plateformes CMS",
      skills: ["Web Design Responsive", "Webflow", "WordPress", "Elementor"]
    },
    {
      name: "Performance & Standards",
      skills: ["Compatibilité Multi-Navigateurs", "Accessibilité Web (WCAG)", "Bases SEO", "Optimisation de Vitesse"]
    },
    {
      name: "Déploiement & Gestion",
      skills: ["Configuration de Domaines", "Gestion d'Hébergement", "cPanel", "Contrôle de Version (Git/GitHub)"]
    }
  ]
};

export const SOFTWARE_TOOLS: SoftwareToolGroup[] = [
  {
    category: "Design & Identité",
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign"]
  },
  {
    category: "UI/UX & Prototypage",
    tools: ["Figma", "Adobe XD"]
  },
  {
    category: "Développement & Code",
    tools: ["VS Code", "Git", "GitHub"]
  },
  {
    category: "Contenu & Web",
    tools: ["WordPress", "Webflow"]
  }
];

export const SKILLS: SkillItem[] = [];

export const TESTIMONIALS: Testimonial[] = [];

export const CLIENT_LOGOS = [
  { name: "MAGICOO STORE", logo: "MAGICOO STORE" },
  { name: "PRISM", logo: "PRISM" },
  { name: "ZAPHYRE", logo: "ZAPHYRE" },
  { name: "MOMENTO", logo: "MOMENTO" },
  { name: "OZONEXPRESS", logo: "OZONEXPRESS" },
  { name: "BELIVER", logo: "BELIVER" }
];

export const PROCESS_STEPS: Array<{
  step: string;
  title: string;
  subtitle: string;
  description: string;
  keyActions: string[];
}> = [];

export const GRAPHIC_PROJECTS: GraphicProjectItem[] = [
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

