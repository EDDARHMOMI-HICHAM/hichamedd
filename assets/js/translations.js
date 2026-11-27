/**
 * HICHAM EDD — COMPLETE BILINGUAL TRANSLATION SYSTEM
 * Languages: Français ('fr' - Default) & Moroccan Darija ('darija')
 * 100% Comprehensive Coverage (FAQ, Legal, Calculator, Modals, Badges)
 */

const translations = {
  // =========================================================================
  // FRANÇAIS (DEFAULT)
  // =========================================================================
  fr: {
    dir: "ltr",
    langName: "Français",
    code: "fr",
    flag: "🇫🇷",
    siteTitle: "Hicham Eddarhmoumi | Graphic Designer & Monteur Vidéo Maroc",
    translatingText: "Traduction en français en cours...",
    
    // Top Announcement Bar
    announcement: "🔥 Offre Spéciale : -30% de réduction valable 30 jours à partir du 15 Novembre 2026 ! Devis & Facture Légale",
    
    // Navigation (Must be whitespace-nowrap on single line)
    nav: {
      home: "Accueil",
      services: "Services & Packs",
      portfolio: "Portfolio",
      blog: "Articles",
      about: "À propos",
      contact: "Contact",
      challenge: "🏆 Défi Créatif"
    },
    
    // CTAs
    cta: {
      whatsapp: "WhatsApp Direct",
    download_cert: "📥 Télécharger le certificat (Image)",
      view_packs: "Voir les Tarifs",
      free_quote: "Demander un Devis",
      discuss_project: "Parler de votre projet",
      book_sprint: "Réserver ce sprint",
      read_article: "Lire l'article complet",
      back_to_blog: "← Retour aux articles",
      reserve_sprint: "Réserver une journée de sprint →",
      other_articles: "Lire d'autres articles",
      view_reel: "Voir la vidéo (Reel)",
      view_instagram: "Voir le carrousel (1080×1350)",
      view_brandbook: "Consulter la charte (10 slides)",
      send_message: "Envoyer le message & Réserver"
    },
    
    // Hero Section
    hero: {
      online_status: "En ligne • Disponible cette semaine pour nouveaux projets",
      badge: "⚡ Designer & Monteur Vidéo IA à la journée pour Startups & Agences",
      title_part1: "Travaillez avec un Designer Dédié par Jour",
      title_part2: "(Per Day) Sans Engagements Long Terme",
      subtitle: "Lancement de produit, campagnes publicitaires, génération et montage de vidéos par Intelligence Artificielle (IA) et montage professionnel par journée d'immersion : réactivité immédiate, Devis préalable et Facture légale conforme au Maroc.",
      badge1: "Livraison rapide dans les délais",
      badge2: "Devis & Facture Légale Maroc",
      badge3: "Échange direct sur WhatsApp",
      exp_years: "3+ Ans",
      exp_label: "D'expérience",
      location: "Agadir & Tout le Maroc (En ligne)",
      role_badge: "Lead Designer chez SehaLink",
      cta: "Réserver une journée",
      audit_btn: "📊 Diagnostiquer votre marque",
      whatsapp_btn: "WhatsApp 06 53 34 25 03"
    },

    // Tools Ticker
    tools: {
      heading: "Logiciels et outils créatifs maîtrisés avec précision"
    },

    // Audiences
    audiences: {
      title: "À qui s'adresse cette formule par jour (Per Day) ?",
      subtitle: "Une solution agile et économique taillée sur mesure pour les entreprises marocaines qui refusent la lourdeur du recrutement traditionnel.",
      card1_badge: "Startups & E-Commerce",
      card1_title: "Fondateurs de Startups & E-commerçants",
      card1_desc: "Vous lancez un produit ou une marque et vous avez besoin de packaging 3D, de bannières publicitaires et de génération de vidéos par Intelligence Artificielle et montage par logiciels professionnels en 48 heures chrono ? Évitez le coût d'un salaire fixe et des charges CNSS : bénéficiez d'un sprint créatif concentré.",
      card1_f1: "Identité de lancement & visuels publicitaires à fort taux de conversion",
      card1_f2: "Génération de vidéos par Intelligence Artificielle et montage professionnel",
      card1_f3: "Devis transparent et Facture officielle pour vos dépenses d'entreprise",
      
      card2_badge: "Agences & Studios",
      card2_title: "Agences de Marketing & Communication",
      card2_desc: "Surcroît d'activité imprévu, deadlines serrées ou client exigeant sans équipe disponible en interne ? J'interviens en marque blanche (White-Label) avec rigueur et autonomie, en vous livrant des fichiers sources impeccables (PSD, AI, PR, AE, Figma).",
      card2_f1: "Renfort immédiat en marque blanche (White-Label garanti)",
      card2_f2: "Fichiers sources ouverts et parfaitement organisés par calques",
      card2_f3: "Respect absolu des briefs et des chartes graphiques de vos clients"
    },

    // Process
    process: {
      title: "Comment se déroule notre journée de travail ?",
      subtitle: "Un processus fluide, transparent et ultra-rapide en 4 étapes simples.",
      step1_num: "01",
      step1_title: "Briefing & Devis officiel",
      step1_desc: "Échange direct sur WhatsApp ou appel pour définir votre liste de livrables prioritaires, cadrer le timing et valider le Devis.",
      step2_num: "02",
      step2_title: "Sprint de production dédié",
      step2_desc: "Concentration exclusive à 100% sur votre projet durant la journée sans aucune distraction extérieure.",
      step3_num: "03",
      step3_title: "Retours & ajustements en direct",
      step3_desc: "Envoi continu des propositions et ajustements instantanés en direct sur WhatsApp pour une satisfaction totale.",
      step4_num: "04",
      step4_title: "Livraison finale & Facturation",
      step4_desc: "Remise des exports haute définition et des fichiers sources éditables, accompagnés de votre Facture officielle conforme."
    },

    // Security & Guarantees
    security: {
      title: "Garanties professionnelles & Conformité légale au Maroc",
      subtitle: "Votre sérénité et la protection de vos investissements sont au cœur de ma démarche.",
      p1_title: "Devis & Facturation Légale",
      p1_desc: "Chaque prestation est couverte par un devis détaillé préalable et une facture commerciale officielle conforme à la législation fiscale marocaine pour sécuriser vos bilans comptables.",
      p2_title: "Paiement Bancaire Sécurisé",
      p2_desc: "Règlements sécurisés par virement bancaire professionnel via CIH Bank ou Attijariwafa bank, offrant une traçabilité totale et une sécurité absolue.",
      p3_title: "Clause de Confidentialité (NDA)",
      p3_desc: "Engagement strict de discrétion totale sur vos campagnes, vos stratégies, vos lancements et vos données clients. Possibilité de signer un accord NDA formel."
    },

    // Diagnostic Brand Audit Banner on Services Page
    services: {
      audit_tag: "💡 Audit Diagnostique Gratuit",
      audit_title: "Besoin de connaître les failles de votre marque avant de choisir un pack ?",
      audit_desc: "Passez un audit express en 12 critères et recevez un bilan officiel instantané avec recommandations concrètes pour votre projet.",
      audit_btn: "📊 Diagnostiquer votre marque gratuitement"
    },

    // Services & Packs
    pricing: {
      title: "Packs & Tarifs par Journée (Sprints Dédiés)",
      subtitle: "Des formules claires avec réduction immédiate de 30% — Devis préalable et Facture légale inclus.",
      special_offer: "Offre Spéciale",
      per_day: "DH / Jour",
      for_2days: "DH (2 Jours)",
      save_badge: "Économisez 30%",

      pack1_badge: "Interventions Rapides",
      pack1_title: "Journée Libre (Day Pass)",
      pack1_desc: "Idéal pour liquider une to-do list accumulée, retoucher des supports existants ou concevoir des visuels urgents en 24h.",
      pack1_old_price: "430 DH",
      pack1_new_price: "300 DH",
      pack1_f1: "1 journée de sprint créatif (7 heures dédiées)",
      pack1_f2: "Graphisme ou Montage vidéo selon vos priorités",
      pack1_f3: "Ajustements et révisions en direct sur WhatsApp",
      pack1_f4: "Fichiers sources HD & Facture légale",

      pack2_badge: "Recommandé Agences",
      pack2_title: "Pack Agency Backup",
      pack2_desc: "La formule parfaite pour absorber les pics de charge en agence et livrer vos clients en temps record en marque blanche.",
      pack2_old_price: "430 DH",
      pack2_new_price: "300 DH",
      pack2_f1: "Intervention en marque blanche (White-Label)",
      pack2_f2: "Respect strict des chartes clients et des guidelines",
      pack2_f3: "Livraison des calques natifs (PSD, AI, Premiere, After Effects)",
      pack2_f4: "Communication directe et disponibilité immédiate",

      pack3_badge: "Nouveaux Produits",
      pack3_title: "Pack Startup Launch",
      pack3_desc: "Pack intensif de 2 jours (14 heures de production) pour lancer un nouveau produit ou marque avec un pack visuel complet.",
      pack3_old_price: "860 DH",
      pack3_new_price: "600 DH",
      pack3_f1: "2 journées de sprint immersif (14 heures)",
      pack3_f2: "Logo de lancement, typographies & bannières publicitaires",
      pack3_f3: "Packaging 3D réaliste et mockups produits",
      pack3_f4: "2 vidéos Reels générées par IA et montées par logiciels professionnels",

      pack4_badge: "Réseaux Sociaux",
      pack4_title: "Pack Content 30 Jours",
      pack4_desc: "Deux journées complètes pour produire le calendrier éditorial d'un mois entier sur Instagram, TikTok et Facebook.",
      pack4_old_price: "860 DH",
      pack4_new_price: "600 DH",
      pack4_f1: "2 journées de production de contenu intensif",
      pack4_f2: "15 posts / carrousels créatifs (1080×1350)",
      pack4_f3: "4 Reels vidéo générées par IA et montées par logiciels professionnels",
      pack4_f4: "Organisation complète des fichiers prêts à publier"
    },

    // Interactive Sprint Calculator (Strictly 2 services: Design 300 DH vs 430 DH, Video 350 DH vs 500 DH)
    calc: {
      title: "Calculateur de Sprint Personnalisé",
      subtitle: "Calculez précisément votre investissement selon votre besoin et votre durée avec application automatique de la réduction de 30%.",
      step1: "1. Choisissez le service requis :",
      opt_design: "Graphic Design (300 DH / jour)",
      opt_design_note: "300 DH/j au lieu de 430 DH (-30%)",
      opt_video: "Video Editing & Reels (350 DH / jour)",
      opt_video_note: "350 DH/j au lieu de 500 DH (-30%)",
      
      step2: "2. Choisissez le nombre de jours (1 à 5 jours) :",
      btn_1day: "1 Jour",
      btn_2days: "2 Jours",
      btn_3days: "3 Jours",
      btn_4days: "4 Jours",
      btn_5days: "5 Jours",
      
      summary_heading: "Estimation détaillée de votre sprint :",
      original_price_label: "Prix standard avant réduction :",
      discounted_price_label: "Tarif Offre Spéciale (-30%) :",
      savings_label: "Votre économie immédiate :",
      taxes_note: "* Tarifs nets avec Devis officiel préalable et Facture légale déductible.",
      cta_whatsapp_calc: "Commander ce sprint sur WhatsApp"
    },

    // Portfolio & Projects
    portfolio: {
      title: "Réalisations & Études de Cas",
      subtitle: "Découvrez des projets récents menés pour des marques et entreprises marocaines à fort impact.",
      category_all: "Tous les projets",
      category_video: "Vidéos & Reels (9:16)",
      category_social: "Posts Carrousel (1080×1350)",
      category_brand: "Charte Graphique & Identité",

      // Project 1: Video
      p1_badge: "Génération IA & Montage Professionnel",
      p1_title: "Spot Promotionnel & Reels Cinématiques — Baklawa.ma",
      p1_client: "Baklawa.ma • E-Commerce Gourmand",
      p1_desc: "Toulid et génération des plans vidéo par Intelligence Artificielle (IA) et montage par logiciels professionnels en format 9:16 pour TikTok et Instagram Reels : découpage au rythme, étalonnage cinématographique et sound design.",
      p1_btn: "Voir la vidéo et les détails ▶",

      // Project 2: Social
      p2_badge: "Carrousel Instagram (1080×1350)",
      p2_title: "Campagne Social Media & Visuels Publicitaires — Nihao Brand",
      p2_client: "Nihao Brand • Cosmétique & Bien-être",
      p2_desc: "Conception d'une série de posts au format optimal 1080x1350 : détourage produit sous Photoshop, retouches ombres et lumières, bannières publicitaires Ads générant un engagement de +40%.",
      p2_btn: "Feuilleter les posts (Carrousel) ▶",

      // Project 3: Branding
      p3_badge: "Identité Visuelle & Guideline",
      p3_title: "Livre d'Identité & Charte Graphique Complète — Logistocean",
      p3_client: "Logistocean • Transport & Logistique",
      p3_desc: "Création complète de la charte de marque (10 pages) : construction géométrique du logo au ratio doré, palette chromatique corporate, typographies officielles, packaging et marquage flotte de transport.",
      p3_btn: "Consulter la charte (10 slides) ▶"
    },

    // Blog
    blog: {
      header_tag: "💡 Analyses, Guides & Stratégies Éprouvées",
      header_title: "20 Articles & Guides Pratiques",
      header_desc: "Tout ce que vous devez savoir sur le design graphique, le montage vidéo, le branding au Maroc, les tarifs et l'intelligence artificielle pour faire grandir votre entreprise.",
    audit_box_tag: "🎯 Audit Gratuit pour Entreprises",
    audit_box_title: "Votre identité visuelle freine-t-elle vos ventes ?",
    audit_box_desc: "Identifiez les vraies failles de vos visuels et vidéos en 12 questions et recevez votre bilan officiel pour votre entreprise.",
    audit_box_btn: "📊 Diagnostiquer votre marque",
      title: "Articles & Conseils Stratégiques",
      subtitle: "Analyses concrètes et retours d'expérience pour maximiser le ROI de votre communication visuelle au Maroc.",
      
      art1_category: "Stratégie & Entrepreneuriat",
      art1_read_time: "4 min de lecture",
      art1_date: "07 Novembre 2026",
      art1_title: "Pourquoi la formule « Designer par Jour » surpasse le recrutement classique pour les PME au Maroc ?",
      art1_excerpt: "Comparatif économique et opérationnel : comment économiser jusqu'à 60% sur vos coûts créatifs tout en obtenant des résultats en 48h.",
      
      art2_category: "E-Commerce & Vidéo Ads",
      art2_read_time: "5 min de lecture",
      art2_date: "01 Novembre 2026",
      art2_title: "5 secrets de montage de Reels et TikTok qui multiplient les ventes des boutiques en ligne au Maroc",
      art2_excerpt: "Le guide pas-à-pas pour générer des vidéos par Intelligence Artificielle et les monter par logiciels professionnels pour captiver dans les 3 premières secondes.",

      search_placeholder: "Rechercher un article...",
      filter_all: "Tous (20)",
      filter_branding: "Branding",
      filter_video: "Montage Vidéo",
      filter_pricing: "Packs & Tarifs",
      filter_ecommerce: "E-commerce",

    },

    // About Me
    about: {
      badge: "Parcours Professionnel & Vision Créative",
      title: "Hicham Eddarhmoumi (Hicham Edd)",
      subtitle: "Designer Graphique & Monteur Vidéo basé à Agadir, au service des entreprises et agences ambitieuses partout au Maroc.",
      intro: "Passionné par l'intersection entre le design visuel percutant et la rentabilité commerciale, j'accompagne depuis plus de 3 ans des startups, des e-commerçants et des agences de communication dans la création d'images de marque mémorables et de vidéos générées par IA et montées par logiciels professionnels.",
      current_role_title: "Focus Actuel : Partenaire Créatif pour Lancement de Marques & Startups",
      current_role_desc: "J'occupe actuellement le poste de Designer Graphique principal chez SehaLink, plateforme marocaine innovante spécialisée dans les technologies de santé. J'y conçois l'ensemble des interfaces produit, des chartes de communication médicale et des campagnes publicitaires multicanales.",
      experience_title: "Expériences Clés, Collaboration Flexible & Projets Sous NDA",
      experience_desc: "Au fil de mon parcours, j'ai collaboré sur des projets d'envergure auprès d'acteurs reconnus tels que la plateforme santé SehaLink et l'agence Ocean Connecting, tout en accompagnant diverses entreprises en tant que partenaire créatif indépendant (en toute agilité, hors des contraintes des contrats de salariat traditionnels). Soumis à de stricts accords de confidentialité (NDA) et intervenant régulièrement en marque blanche (White-Label), ces projets reflètent une rigueur absolue et une capacité d'adaptation rapide.",
      
timeline_heading: "Chronologie & Jalons Clés :",
      
      t1_year: "2023 - 2025",
      t1_title: "Graphisme Print & Production Vidéo Intégrale chez Ocean Connecting",
      t1_desc: "Conception de l'ensemble des supports imprimés et marketing, prise en charge de la production vidéo (cadrage, tournage sur site et montage) et pilotage des réseaux sociaux.",
      
      t2_year: "2025 - 2027",
      t2_title: "Refonte UI/UX & Direction Créative chez SehaLink & Digital And Creativity",
      t2_desc: "Rebranding complet de l'écosystème web et mobile from scratch, production de vidéos publicitaires et animations motion design, et élaboration des pitch decks d'entreprise.",
      
      t3_year: "2026",
      t3_title: "Lancement du Modèle « Designer Per Day »",
      t3_desc: "Suite à une analyse approfondie des besoins réels du marché marocain et pour offrir une alternative agile au salariat rigide, j'ai décidé de lancer cette offre de sprints créatifs dédiés par jour avec facture légale.",


      values_heading: "Mes Principes de Travail :",
      v1_title: "Vitesse d'Exécution & Respect des Délais",
      v1_desc: "Une deadline est un engagement sacré. Je livre vos projets clés en main dans le temps imparti sans excuses.",
      v2_title: "Fichiers Ouverts & Propriété 100%",
      v2_desc: "Vous êtes propriétaire exclusif de toutes les créations, incluant les fichiers sources éditables (PSD, AI, PR, AE, Figma).",
      v3_title: "Facturation Transparente & Régularité",
      v3_desc: "Émission systématique d'un devis préalable et d'une facture commerciale officielle pour la comptabilité de votre entreprise.",
      
      experience_badge: "🔒 Clause de Confidentialité (NDA) & Marque Blanche",
    },

    // Contact
    contact: {
      badge: "Parlons de votre projet",
      title: "Contactez-moi & Réservez votre journée",
      subtitle: "Un projet urgent, un lancement de produit ou un besoin de renfort ? Échangeons directement sur WhatsApp ou remplissez le formulaire ci-dessous.",
      
      info_heading: "Coordonnées Directes",
      phone_label: "Téléphone & WhatsApp :",
      email_label: "Adresse Email :",
      address_label: "Adresse :",
      address_val: "Agadir & Tout le Maroc (Prestations en ligne)",
      hours_label: "Disponibilité :",
      hours_val: "Du Lundi au Samedi : 09h00 - 19h00",

      wa_direct_btn: "Ouvrir WhatsApp directement",
      form_heading: "Envoyez un message direct",
      form_name_placeholder: "Ex: Karim  / Startup Maroc",
      form_email_placeholder: "karim@exemple.ma",
      form_phone_placeholder: "06 00 00 00 00",
      form_message_placeholder: "Décrivez brièvement vos besoins créatifs et vos délais...", 

      payment_heading: "Facturation & Règlements Bancaires au Maroc :",
      payment_desc: "Toutes les prestations font l'objet d'un Devis officiel préalable et d'une Facture commerciale en règle pour votre comptabilité. Règlements acceptés par virement bancaire professionnel :",
      bank_cih_name: "CIH BANK",
      bank_cih_desc: "Compte professionnel dédié pour virement direct rapide",
      bank_attijari_name: "Attijariwafa bank",
      bank_attijari_desc: "Virement interbancaire sécurisé avec justificatif instantané",

      form_name: "Votre Nom / Nom de votre Société",
      form_email: "Votre Adresse Email",
      form_phone: "Votre Numéro de Téléphone (WhatsApp)",
      form_service: "Type de Service Souhaité",
      form_service_select: "-- Sélectionnez un service --",
      form_service_design: "Graphic Design (Identité, Posts, Packaging)",
      form_service_video: "Génération IA & Montage Vidéo (Reels, TikTok, Publicités)",
      form_message: "Décrivez brièvement votre projet et vos délais souhaités...",
      form_submit: "Envoyer le message & Réserver"
    },

    // FAQ Accordion (100% Translated)
    faq: {
      heading: "Foire Aux Questions",
      title: "Questions Fréquentes",
      q1: "Comment réserver ma journée de travail créatif ?",
      a1: "Il vous suffit d'envoyer un message sur WhatsApp au 06 53 34 25 03 ou de remplir le formulaire. Nous validons ensemble votre liste de livrables prioritaires, le Devis officiel et la date fixée pour le sprint.",
      q2: "Livrez-vous les fichiers sources ouverts (PSD, AI, Premiere) ?",
      a2: "Oui, absolument et à 100%. Vous êtes propriétaire exclusif de toutes les créations. À la fin de la journée, vous recevez les exports HD optimisés ainsi que tous les fichiers sources éditables organisés par calques.",
      q3: "Délivrez-vous une facture légale pour la comptabilité de mon entreprise ?",
      a3: "Tout à fait. Chaque prestation fait l'objet d'un Devis officiel préalable et d'une Facture commerciale en bonne et due forme, conforme aux normes fiscales marocaines et déductible pour votre entreprise.",
      q4: "Comment intégrez-vous l'Intelligence Artificielle dans les vidéos ?",
      a4: "Nous utilisons les outils d'IA les plus avancés pour générer des séquences ultra-réalistes, des voix off et des visuels de haute qualité, puis nous effectuons le montage, le sound design et l'étalonnage avec les logiciels professionnels de référence (Premiere Pro, After Effects, DaVinci Resolve)."
    },

    // Legal & Footer (100% Translated)
    legal: {
      privacy_badge: "Conformité CNDP Maroc",
      privacy_title: "Politique de Confidentialité & Données",
      privacy_p1: "Conformément à la loi marocaine n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel, les informations recueillies sur ce site (nom, email, téléphone WhatsApp) sont uniquement utilisées pour traiter vos demandes de devis et gérer nos prestations de design et de montage vidéo.",
      privacy_p2: "Vos données ne sont en aucun cas vendues, louées ou transmises à des tiers sans votre accord préalable.",
      privacy_p3: "Toutes les créations réalisées pour votre compte bénéficient d'une stricte confidentialité protégée par le secret professionnel et le cas échéant par un accord de non-divulgation (NDA).",

      terms_badge: "Cadre Contractuel Légal",
      terms_title: "Conditions Générales d'Utilisation & de Prestation",
      terms_p1: "Les présentes conditions régissent l'ensemble des prestations créatives fournies par Hicham Eddarhmoumi sous la formule « Designer par Jour » (Per Day).",
      terms_p2: "1. Devis & Réservation : Chaque sprint journalier commence après accord sur la to-do list et acceptation formelle du Devis chiffré.",
      terms_p3: "2. Propriété Intellectuelle : Dès le règlement intégral de la facture, le client devient propriétaire exclusif de 100% des droits sur les livrables finaux et les fichiers sources éditables remis.",
      terms_p4: "3. Facturation & Paiement : Les règlements sont effectués par virement bancaire professionnel (CIH Bank / Attijariwafa bank) et donnent lieu à la délivrance d'une facture légale conforme.",

      back_home: "← Retour à l'accueil",
      footer_rights: "© 2026 Hicham Edd. Tous droits réservés. Devis & Facture Légale Maroc."
    },
    


    tarifs: {

      page_badge: "Services & Collaboration • Hicham Edd",

      page_title: "Choisissez le modèle de collaboration adapté à votre équipe",

      page_subtitle: "Deux formules claires et flexibles pour collaborer — basculez entre les sprints horaires et les packs complets ci-dessous.",

      tab1: "Services à l'heure & Sprints",

      tab2: "Packs & Abonnements",

      o1_tag: "Option 01 • Exécution à la demande",

      o1_title: "Support à l'heure & Sprints Journaliers Dédiés",

      o1_desc: "Payez uniquement le temps de design dédié — idéal pour les mises à jour continues, les déclinaisons publicitaires, les lancements urgents ou vos tâches créatives en attente.",

      o1_btn: "Demander un devis horaire →",

      o1_c1_title: "⏱️ Support à l'heure à la demande",

      o1_c1_badge: "Heures flexibles",

      custom_quote: "Sur devis",

      per_hour: "/ heure",

      o1_c1_desc: "Idéal pour les feuilles de route évolutives, les variantes publicitaires rapides, l'optimisation de pitch decks et la maintenance de marque avec suivi transparent et tarifs dégressifs dès 25h/mois.",

      o1_c2_title: "⚡ Sprint Journalier Dédié",

      o1_c2_badge: "6,5 heures nettes",

      per_sprint_day: "/ jour de sprint",

      o1_c2_desc: "Concentration à 100% sur votre marque durant une journée complète de production — idéal pour livrer des bannières de lancement, carrousels sociaux ou écrans UI en 24h.",

      o1_g1_t: "⚡ Zéro engagement long terme",

      o1_g1_d: "Ajustez vos heures ou jours de sprint à la hausse ou à la baisse selon vos besoins.",

      o1_g2_t: "📁 100% Propriété des fichiers sources",

      o1_g2_d: "Recevez vos exports web/print ainsi que les fichiers sources organisés (PSD, AI, Figma).",

      o1_g3_t: "🔒 Facture officielle & NDA",

      o1_g3_d: "Paiement sécurisé avec devis, facture légale officielle et accord de confidentialité (NDA).",

      o2_tag: "Option 02 • Packs Structurés",

      o2_title: "Packs Créatifs & Abonnements Mensuels",

      o2_desc: "Des formules clés en main conçues pour les lancements de produits, la production sociale mensuelle et le support en marque blanche pour les agences.",

      o2_btn: "Demander un devis pack →",

      o2_p1_t: "🚀 Pack Lancement Startup",

      o2_p1_b: "Sprint 2 jours",

      o2_p1_d: "Identité prête pour le lancement, système typographique, kit de bannières publicitaires et mockups 3D réalistes livrés en 48 heures.",

      o2_p2_t: "📱 Pack Contenu 30 Jours",

      o2_p2_b: "15+ Créas",

      o2_p2_d: "Un mois complet de posts 1080×1350 cohérents, carrousels éducatifs et visuels promotionnels organisés et prêts à être programmés.",

      o2_p3_t: "🔄 Abonnement Créatif Mensuel",

      o2_p3_b: "Priorité continue",

      o2_p3_d: "Réservez des jours de production dédiés chaque mois (2, 4 ou 8 jours) pour votre design, pitch decks et campagnes avec suivi hebdomadaire.",

      o2_p4_t: "🏢 Support Agence en Marque Blanche",

      o2_p4_b: "NDA strict",

      o2_p4_d: "Renfort fiable pour les agences marketing — respect strict des chartes clients et livraison de fichiers sources natifs impeccables.",

      o2_proc_title: "Comment démarrer ?",

      o2_s1_k: "01 • Découverte",

      o2_s1_t: "Cadrage du besoin",

      o2_s1_d: "Échange rapide sur WhatsApp ou par e-mail pour aligner vos livrables, objectifs et délais.",

      o2_s2_k: "02 • Proposition",

      o2_s2_t: "Devis sur mesure",

      o2_s2_d: "Recevez une proposition écrite claire avec un périmètre transparent et des jalons fixes.",

      o2_s3_k: "03 • Livraison",

      o2_s3_t: "Production & Remise",

      o2_s3_d: "Aperçus en direct, ajustements rapides et remise finale des exports, sources et facture.",

      cta_heading: "Prêt à démarrer ? Contactez-moi directement sur WhatsApp",

      cta_wa_btn: "Contacter sur WhatsApp"

    },    case_dc: {
      back_btn: "← Retour au Portfolio",
      agency_badge: "Expérience Agence • Digital & Creativity (Casablanca)",
      hero_eyebrow: "Collaboration professionnelle avec une grande agence de communication",
      hero_title: 'Mes réalisations avec l\'agence <span class="text-brand-gold">Digital &amp; Creativity</span> pour de grandes marques',
      hero_desc: 'Au cours de l\'année écoulée, j\'ai collaboré avec l\'agence <strong class="text-white">Digital &amp; Creativity</strong> sur la création de posts social media, campagnes publicitaires et identités visuelles pour de grandes entreprises au Maroc et à l\'international, notamment <strong class="text-brand-gold">Weber</strong>, <strong class="text-brand-gold">Lafarge Placo Maroc</strong> et d\'autres clients de l\'agence.',
      kpi1_label: "L'Agence",
      kpi1_val: "Digital & Creativity",
      kpi2_label: "Clients",
      kpi2_val: "9 Marques & Entreprises",
      kpi3_label: "Spécialité",
      kpi3_val: "Social Media & Ads",
      kpi4_label: "Niveau",
      kpi4_val: "Marques Nationales & Mondiales",
      showcase_eyebrow: "Sélectionnez un client pour voir les créations",
      showcase_title: "Exemples de posts réalisés par marque (6 visuels par client)",
      showcase_desc: "Cliquez sur le nom de n'importe quelle entreprise ou marque pour afficher instantanément ses 6 créations.",
      posts_count_badge: "6 créations sélectionnées",
      cta_badge: "Partenariat Agences & Entreprises (White-Label / Per Day)",
      cta_title: "Vous êtes une agence ou une entreprise et cherchez un designer aux standards des grandes agences ?",
      cta_desc: "Contactez-moi directement sur WhatsApp pour collaborer à la journée ou en forfait mensuel avec Devis & Facture légale.",
      cta_whatsapp: "Discuter sur WhatsApp 📲",
      cta_back: "Retour au Portfolio"
    },   

        case_nihao: {
      back_btn: "← Retour au Portfolio",
      badge: "Étude de Cas • Agence d'Études en Chine (Nihao)",
      hero_eyebrow: "Campagne de recrutement d'étudiants pour la Chine — Nihao",
      hero_title: 'Design de posts &amp; carrousels en <span class="text-brand-gold">Pack Mensuel</span> avec livraison en moins de 24h',
      hero_desc: '<strong class="text-white">Nihao Services</strong> est un centre spécialisé dans l\'orientation et l\'inscription des étudiants marocains en Chine. Le client a opté pour un <strong class="text-brand-gold">pack mensuel de design</strong> : à chaque nouveau besoin de post ou carrousel, il m\'envoie le brief et je réalise le visuel sur <strong class="text-white">Photoshop &amp; Illustrator</strong> en <strong class="text-emerald-400">moins de 24 heures</strong>, avec renouvellement continu chaque mois.',
      kpi1_label: "Formule",
      kpi1_val: "Pack Mensuel Renouvelé",
      kpi2_label: "Délai / Tâche",
      kpi2_val: "< 24 heures",
      kpi3_label: "Logiciels",
      kpi3_val: "Photoshop & AI",
      kpi4_label: "Objectif",
      kpi4_val: "Inscriptions Étudiants",
      cover_tag: "Études en Chine 🇨🇳",
      wf_eyebrow: "Méthodologie de collaboration",
      wf_title: "Comment fonctionne le Pack Mensuel avec Nihao ?",
      wf_subtitle: "Un suivi continu tout au long du mois : chaque demande est conçue et livrée en moins de 24h jusqu'au renouvellement du pack.",
      step1_title: "Réservation du Pack Mensuel",
      step1_desc: "Le centre Nihao a souscrit un pack mensuel couvrant les publications de la page et les campagnes publicitaires pour attirer les étudiants vers la Chine.",
      step2_title: "Envoi du brief de chaque post",
      step2_desc: "Dès qu'une nouvelle bourse, filière universitaire ou période d'inscription s'ouvre, l'équipe m'envoie les informations et textes clés.",
      step3_title: "Exécution Photoshop & Illustrator",
      step3_desc: "Retouche, montage photo et lumière sous Photoshop, puis création des icônes, badges et mise en page vectorielle sous Illustrator.",
      step4_title: "Livraison < 24h & Renouvellement",
      step4_desc: "Chaque visuel est livré prêt à publier en moins de 24h, et le pack est renouvelé en fin de mois pour maintenir le rythme des campagnes.",
      craft_eyebrow: "Coulisses du design Photoshop & Illustrator",
      craft_title: "Comment transformer les offres d'études en Chine en visuels qui convertissent ?",
      craft_badge: "🎓 Ciblage Étudiants & Inscriptions",
      craft1_title: "Simplifier les critères et bourses",
      craft1_desc: "Transformation des informations administratives (HSK, frais, filières, universités) en visuels clairs pour les étudiants et parents.",
      craft2_title: "Montage pro Photoshop & Illustrator",
      craft2_desc: "Intégration des photos de campus et étudiants avec étalonnage sous Photoshop, et éléments graphiques vectoriels nets sous Illustrator.",
      craft3_title: "Hiérarchie visuelle orientée CTA",
      craft3_desc: "Structuration des titres d'accroche au format 1080×1350 pour stopper le scroll et inciter à la prise de contact.",
      gallery_eyebrow: "Galerie complète (12 créations optimisées WebP)",
      gallery_title: "12 posts réalisés pour le centre Nihao",
      gallery_desc: "Cliquez sur n'importe quel visuel pour l'afficher en grand format.",
      cta_badge: "Formule Pack Mensuel Renouvelable",
      cta_title: "Vous cherchez un designer qui livre chaque tâche en moins de 24h ?",
      cta_desc: "Choisissez le pack mensuel adapté à votre projet, envoyez vos briefs au fil du mois et recevez des visuels Photoshop & Illustrator prêts à publier avec Devis & Facture légale.",
      cta_whatsapp: "Réserver le Pack sur WhatsApp 📲",
      cta_back: "Retour au Portfolio"
    },

    case_rentech_posts: {
      back_btn: "← Retour au Portfolio",
      badge: "Étude de Cas • Posts Social Media — Rentech",
      hero_eyebrow: "Campagne de posts — Logiciel Rentech pour agences de location",
      hero_title: 'Design des posts <span class="text-brand-gold">Rentech</span> en 2 jours avec livraison groupée',
      hero_desc: '<strong class="text-white">Rentech</strong> est un client fidèle avec qui j\'ai déjà collaboré sur de précédents projets. Cette fois, nous avons travaillé en formule <strong class="text-brand-gold">Sprint 2 Jours</strong> : après réception des contenus, nous avons calé la Brand Identity et la typographie sur le <strong class="text-white">premier post</strong> jusqu\'à validation, puis j\'ai finalisé et livré l\'ensemble des visuels <strong class="text-emerald-400">en une seule fois</strong>.',
      kpi1_label: "Formule",
      kpi1_val: "2 Jours Sprint",
      kpi2_label: "Livraison",
      kpi2_val: "En un seul lot",
      kpi3_label: "Relation",
      kpi3_val: "Client Fidèle",
      kpi4_label: "Format",
      kpi4_val: "1080×1350",
      wf_eyebrow: "Méthodologie en 2 jours",
      wf_title: "Comment avons-nous produit les posts Rentech étape par étape ?",
      wf_subtitle: "Validation d'un premier post modèle pour la direction artistique, suivie de la production et livraison du lot complet.",
      step1_title: "Réception des contenus",
      step1_desc: "Le client m'a transmis les textes et arguments clés de chaque post (avantages de Rentech pour la gestion de flotte et les agences).",
      step2_title: "Calage sur le 1er post",
      step2_desc: "Nous avons ajusté la Brand Identity et la mise en page du texte sur le premier visuel jusqu'à validation complète du style.",
      step3_title: "Production du reste du lot",
      step3_desc: "Une fois le modèle validé, j'ai décliné le reste des publications avec la même cohérence visuelle et typographique.",
      step4_title: "Livraison groupée en 1 fois",
      step4_desc: "À la fin du 2e jour, tous les visuels ont été exportés et livrés ensemble au client, prêts à être programmés.",
      craft_eyebrow: "Coulisses du design pour Rentech",
      craft_title: "Comment garder le même impact sur chaque publication ?",
      craft_badge: "🚗 Dédié aux agences de location",
      craft1_title: "Cohérence Brand Identity",
      craft1_desc: "Respect strict de la charte couleur et typographique officielle de Rentech pour un feed professionnel et crédible.",
      craft2_title: "Hiérarchie des textes",
      craft2_desc: "Mise en avant des bénéfices clés du logiciel avec une lecture immédiate dès le premier coup d'œil.",
      craft3_title: "Livraison complète organisée",
      craft3_desc: "Après validation du 1er visuel, l'envoi groupé permet au client de planifier son calendrier éditorial sereinement.",
      gallery_eyebrow: "Sélection optimisée (WebP 1080×1350)",
      gallery_title: "6 posts de la campagne Rentech",
      gallery_desc: "Cliquez sur n'importe quel visuel pour l'afficher en plein écran.",
      cta_badge: "Service Sprint 2 Jours (2 Days Sprint)",
      cta_title: "Besoin d'un lot complet de posts cohérents pour votre projet en 2 jours ?",
      cta_desc: "Envoyez-moi vos textes, validons ensemble le 1er visuel et recevez toute votre série prête à publier avec Devis & Facture légale.",
      cta_whatsapp: "Réserver un Sprint 2 Jours sur WhatsApp 📲",
      cta_back: "Retour au Portfolio"
    },

    case_sehalink_design: {
      back_btn: "← Retour au Portfolio",
      badge: "Partenariat Continu • Startup HealthTech (SehaLink)",
      hero_eyebrow: "Graphic Designer officiel de la plateforme et application SehaLink",
      hero_title: 'Design Créatif, Social Media &amp; Présentations pour <span class="text-brand-gold">SehaLink</span>',
      hero_desc: '<strong class="text-white">SehaLink</strong> est une startup innovante dans la santé numérique au Maroc. Je les accompagne en continu en tant que <strong class="text-brand-gold">Graphic Designer officiel</strong> : création des posts social media, réalisation des <strong class="text-white">présentations (Pitch Decks)</strong> pour partenaires et investisseurs, montage vidéo à la demande et gestion de l\'identité visuelle globale de la plateforme.',
      kpi1_label: "Rôle",
      kpi1_val: "Designer Officiel",
      kpi2_label: "Collaboration",
      kpi2_val: "Suivi Continu",
      kpi3_label: "Secteur",
      kpi3_val: "HealthTech",
      kpi4_label: "Outils",
      kpi4_val: "Suite Design & Vidéo",
      scope_eyebrow: "Missions régulières au sein de la startup",
      scope_title: "Ce que je réalise pour SehaLink",
      visit_btn: "Visiter SehaLink ↗",
      s1_title: "Design Social Media",
      s1_desc: "Création de posts éducatifs et promotionnels sur les services de l'application et du site pour médecins et patients.",
      s2_title: "Présentations (Pitch Decks)",
      s2_desc: "Conception de présentations corporate et Pitch Decks pour présenter la vision et les services aux partenaires et investisseurs.",
      s3_title: "Montage Vidéo (Reels)",
      s3_desc: "Production et montage de vidéos explicatives et publicitaires (Reels & Promo) selon les besoins de la plateforme.",
      s4_title: "Identité & Supports Print",
      s4_desc: "Accompagnement sur tous les besoins graphiques : imprimés, sous-marques, supports marketing et évolution de la charte visuelle.",
      gallery_eyebrow: "Galerie complète (12 créations optimisées WebP)",
      gallery_title: "12 créations réalisées pour SehaLink",
      gallery_desc: "Cliquez sur n'importe quel visuel pour l'afficher en plein écran.",
      cta_badge: "Un designer dédié pour votre startup ou entreprise",
      cta_title: "Besoin d'un designer pour accompagner votre startup sur tous ses besoins visuels ?",
      cta_desc: "Social media, présentations ou identité visuelle : discutons sur WhatsApp pour collaborer avec Devis & Facture légale.",
      cta_whatsapp: "Discuter sur WhatsApp 📲",
      cta_uiux: "Voir l'étude de cas UI/UX SehaLink →"
    },


    case_sehalink_uiux: {
      back_btn: "← Retour au Portfolio",
      badge: "Étude de Cas 01 • UI/UX & Branding — SehaLink",
      hero_eyebrow: "Projet Santé Numérique — Début 2026",
      hero_title: 'Design <span class="text-brand-gold">UI/UX</span> pour le site et l\'application <span class="text-white">SehaLink</span>',
      hero_desc: 'Déjà en collaboration avec l\'équipe <strong class="text-white">SehaLink</strong> avant ce projet, j\'ai pris en charge <strong class="text-brand-gold">début 2026</strong> la conception de l\'expérience et des interfaces utilisateur (<strong class="text-white">UI/UX</strong>) du site web et de l\'application mobile — aujourd\'hui officiellement lancés et en production.',
      kpi1_label: "Période",
      kpi1_val: "Début 2026",
      kpi2_label: "Cadre",
      kpi2_val: "Contrat continu",
      kpi3_label: "Plateformes",
      kpi3_val: "Web + App",
      kpi4_label: "Statut",
      kpi4_val: "En Ligne ✅",
      wf_eyebrow: "Méthodologie de design et d'exécution",
      wf_title: "De la réception des données à l'application directe en UI/UX",
      wf_subtitle: "Comment nous avons transformé les informations médicales et techniques de chaque page en interfaces claires sur ordinateur et mobile.",
      step1_title: "Réception des données",
      step1_desc: "Réception directe des contenus de chaque page (téléconsultation, prise de RDV, espace médecin et patient) auprès de l'équipe.",
      step2_title: "Architecture & UX",
      step2_desc: "Traduction des besoins en Wireframes clairs qui hiérarchisent l'information et réduisent le nombre de clics pour le patient et le praticien.",
      step3_title: "Design Visuel (Desktop & Mobile)",
      step3_desc: "Création des interfaces finales avec des couleurs médicales rassurantes, une typographie lisible et un contraste optimal.",
      step4_title: "Lancement Officiel Web & App",
      step4_desc: "Livraison des écrans et composants à l'équipe technique, puis suivi jusqu'au lancement officiel du site et de l'application.",
      mid_eyebrow: "Aperçu du projet en production",
      mid_title: "Découvrez les interfaces SehaLink directement sur la plateforme",
      mid_desc: "Cliquez sur le lien pour visiter le site officiel et voir le résultat du design UI/UX en ligne.",
      mid_btn: "Visiter SehaLink ↗",
      live_eyebrow: "Aperçu en direct du site",
      live_title: "Testez le design SehaLink en direct : Mobile ou Web",
      live_desc: "Cliquez sur les boutons ci-dessous pour basculer entre la vue Mobile et la vue Desktop.",
      btn_mobile: "📱 Mobile",
      btn_desktop: "💻 Desktop (Web)",
      iframe_note: 'Note : Si votre navigateur bloque l\'affichage intégré, ouvrez le site directement via <a href="https://sehalink.com/" target="_blank" rel="noopener noreferrer" class="text-brand-gold underline">Visiter SehaLink ↗</a>.',
      cta_badge: "Design UI/UX professionnel pour sites et applications",
      cta_title: "Vous voulez un design UI/UX complet pour votre site ou application comme SehaLink ?",
      cta_desc: "Visitez la plateforme SehaLink pour voir le résultat en ligne, ou contactez-moi sur WhatsApp pour démarrer votre projet.",
      cta_visit: "Accéder au site officiel SehaLink ↗",
      cta_whatsapp: "Discuter sur WhatsApp 📲",
      cta_back: "Retour au Portfolio"
    },


    case_rentech_video: {
      back_btn: "← Retour au Portfolio",
      badge: "Étude de Cas 03 • Projet Rentech",
      hero_title: 'Coulisses de la vidéo publicitaire <span class="text-brand-gold">Rentech</span>',
      hero_subtitle: "Production complète d'une vidéo publicitaire pour le logiciel de gestion d'agences de location au Maroc : du script et voix-off IA au montage, étalonnage et export final.",
      video_tag: "Résultat Final • 1080×1350",
      overview_eyebrow: "Aperçu du projet",
      overview_title: "Publicité Reels par IA & Montage Professionnel",
      overview_desc: 'L\'objectif de cette vidéo est de convaincre les gérants d\'agences de location de passer de la gestion papier au système intelligent <strong class="text-white">Rentech</strong>, grâce à un hook visuel percutant dès les 3 premières secondes et un rythme dynamique.',
      kpi1_label: "Client",
      kpi2_label: "Format",
      kpi3_label: "Étapes",
      kpi3_val: "6 étapes",
      kpi4_label: "Audio",
      tag1: "✍️ Scriptwriting",
      tag3: "🖼️ Prompts Image",
      wf_eyebrow: "Comment avons-nous produit la vidéo ?",
      wf_title: "Les 6 étapes de production en détail",
      wf_subtitle: "Chaque étape documentée avec son visuel panoramique, de l'idée écrite jusqu'à l'export final.",
      s1_num: "Étape 01",
      s1_title: "Rédaction du script vidéo",
      s1_badge: "✍️ Hook & Scénario",
      s1_pano: "Étape 01 • Script & Storyboard",
      s1_desc: "Analyse des douleurs des agences de location (contrats perdus, suivi de flotte, risques clients) et rédaction d'un script percutant en Darija marocaine : Hook fort, problème, solution Rentech et appel à l'essai gratuit.",
      s1_note: '<strong class="text-brand-gold block mb-1">Structure du script :</strong>Hook (0-3s) — Problème agence — Solution Rentech — Call-to-Action.',
      s2_num: "Étape 02",
      s2_title: "Génération de la voix-off par IA",
      s2_pano: "Étape 02 • Synthèse vocale & Intonation",
      s2_desc: "Transformation du script écrit en voix-off professionnelle via l'IA, avec réglage précis du débit, des pauses naturelles et d'une intonation énergique et crédible pour l'audience marocaine.",
      s3_num: "Étape 03",
      s3_title: "Prompts & Génération des scènes visuelles",
      s3_pano: "Étape 03 • Prompts des scènes",
      s3_desc: "Pour chaque phrase de la voix-off, rédaction d'un prompt précis définissant l'éclairage, l'angle caméra et le décor (agences modernes, flottes automobiles, bureaux) pour garantir une cohérence visuelle parfaite.",
      s4_num: "Étape 04",
      s4_title: "Animation Image-to-Video par prompts de mouvement",
      s4_pano: "Étape 04 • Animation des scènes par IA",
      s4_desc: "Sélection des meilleurs visuels et passage en Image-to-Video avec des prompts de mouvement dédiés (travelling, rotation autour du véhicule, reflets dynamiques) pour obtenir des plans cinématographiques.",
      s5_num: "Étape 05",
      s5_title: "Montage, Sound Design (SFX), Musique & Color Grading",
      s5_pano: "Étape 05 • Timeline, Montage & Étalonnage",
      s5_desc: "Synchronisation précise de la voix-off avec chaque plan, ajout d'effets sonores (SFX) sur les transitions, mixage musical équilibré et étalonnage colorimétrique cinématographique (Color Grading).",
      s6_num: "Étape 06",
      s6_title: "Export final haute qualité",
      s6_badge: "🚀 1080×1350 • Prêt à publier",
      s6_pano: "Étape 06 • Exportation finale HD",
      s6_desc: "Exportation de la vidéo finale aux standards optimaux d'Instagram Reels, TikTok et Meta Ads, avec une compression intelligente préservant la netteté de l'image et la clarté audio sur mobile.",
      cta_badge: "Production de Vidéos Publicitaires",
      cta_title: "Vous voulez une vidéo publicitaire professionnelle comme celle-ci pour votre projet ?",
      cta_desc: "Contactez-moi directement sur WhatsApp pour travailler sur le script, la génération des scènes et le montage complet avec Devis & Facture légale.",
      cta_whatsapp: "Commander une vidéo sur WhatsApp 📲",
      cta_back: "Retour au Portfolio"
    },

    portfolio_v2: {
      eyebrow: "Portfolio & Études de Cas",
      title: "Réalisations & Études de Cas",
      subtitle: "Découvrez mes projets complets et études de cas : cliquez sur n'importe quel projet pour explorer les détails, les visuels et le workflow.",
      read_case_btn: "Voir l'étude de cas complète →",
      dc_badge: "Agence • 9 Marques",
      dc_eyebrow: "Expérience Agence (Casablanca)",
      dc_title: "Digital & Creativity Portfolio",
      dc_meta: "Weber, Lafarge Placo, KS Design, Ulease, ORÉE...",
      dc_desc: "Galerie interactive regroupant 9 grandes marques et entreprises : posts social media, immobilier, architecture et campagnes publicitaires.",
      seha_ui_badge: "Étude de Cas • UI/UX",
      seha_ui_eyebrow: "Site Web & App Mobile (2026)",
      seha_ui_title: "UI/UX Plateforme — SehaLink",
      seha_ui_meta: "HealthTech • Web + App • En Ligne ✅",
      seha_ui_desc: "Conception des interfaces web et mobile pour la startup SehaLink avec aperçu interactif en direct (Mobile & Desktop).",
      seha_des_badge: "Partenariat • 12 Visuels",
      seha_des_eyebrow: "Social Media & Présentations",
      seha_des_title: "Design Créatif — SehaLink",
      seha_des_meta: "Designer Officiel • Pitch Decks & Posts",
      seha_des_desc: "Accompagnement continu de la startup : carrousels médicaux, présentations investisseurs, reels et identité visuelle.",
      nihao_badge: "Pack Mensuel • 12 Posts",
      nihao_eyebrow: "Campagne Social Media — Études en Chine",
      nihao_title: "Centre Nihao — Nihao Brand",
      nihao_meta: "Éducation • Photoshop & Illustrator • <24h",
      nihao_desc: "Création de posts et carrousels pour recruter des étudiants en Chine en pack mensuel renouvelé avec livraison en moins de 24h.",
      rentech_vid_badge: "Vidéo IA • 1080×1350",
      rentech_vid_eyebrow: "Production IA & Montage Pro",
      rentech_vid_title: "Vidéo Publicitaire — Rentech",
      rentech_vid_meta: "Location de voitures • 6 étapes de production",
      rentech_vid_desc: "Du script et voix-off IA ElevenLabs à la génération de scènes, montage, SFX et étalonnage cinématographique.",
      rentech_posts_badge: "Sprint 2 Jours • 6 Posts",
      rentech_posts_eyebrow: "Production Rapide (2 Days Sprint)",
      rentech_posts_title: "Posts Social Media — Rentech",
      rentech_posts_meta: "Client Fidèle • Livraison en 1 lot",
      rentech_posts_desc: "Calage de la Brand Identity sur le 1er post, puis production et livraison groupée de toute la campagne en 2 jours.",
      logis_badge: "Charte • 10 Slides",
      logis_eyebrow: "Identité Visuelle & Brandbook",
      logis_title: "Charte Graphique — Logistocean",
      logis_meta: "Transport & Logistique • Brand Guidelines",
      logis_desc: "Construction géométrique du logo, palette de couleurs, typographie officielle et déclinaisons sur supports.",
      logis_btn: "Parcourir les 10 slides →",
      bak_badge: "Reels 9:16",
      bak_eyebrow: "Génération IA & Montage Pro",
      bak_title: "Spot Promotionnel — Baklawa.ma",
      bak_meta: "E-Commerce Gourmand • TikTok & Reels",
      bak_desc: "Production vidéo verticale dynamique avec montage rythmé, étalonnage cinématique et sound design pro.",
      bak_btn: "Voir la vidéo et détails ▶",
      ba_eyebrow: "Coulisses Montage & VFX",
      ba_title: "Avant & Après",
      ba_subtitle: 'Découvrez la différence en montage, étalonnage et effets : cliquez sur <strong class="text-white">Avant</strong> pour le rush brut, et sur <strong class="text-brand-gold">Après</strong> pour le rendu final.',
      ba_before_btn: "Avant",
      ba_after_btn: "Après",
      ba_before_tag: "Avant montage (Brut)",
      ba1_eyebrow: "Montage & Color Grading",
      ba1_title: "Transitions & Lumière — 01",
      ba1_desc: "Transformation d'un plan brut en scène dynamique avec étalonnage, transitions fluides et effets sonores.",
      ba2_eyebrow: "Effets Visuels & Titrage",
      ba2_title: "Mouvements & Typographie — 02",
      ba2_desc: "Ajout de titrage animé, Speed Ramps et équilibrage de la lumière pour maximiser la rétention.",
      ba3_eyebrow: "Sound Design & Rythme",
      ba3_title: "Audio & Storytelling — 03",
      ba3_desc: "Nettoyage audio, montage calé sur la musique et ajout de SFX soulignant chaque mouvement.",
      modal_wa: "Commander un projet similaire 📲",
      modal_close: "Fermer",
      bb_badge: "Charte Graphique Complète (10 Slides)",
      bb_title: "Charte Graphique Officielle — Logistocean",
      bb_wa: "Commander un Brandbook sur WhatsApp 📲"
    },
    
  },

  // =========================================================================
  // الدارجة المغربية (MOROCCAN DARIJA)
  // =========================================================================
  darija: {
    dir: "rtl",
    langName: "الدارجة المغربية",
    code: "darija",
    flag: "🇲🇦",
    siteTitle: "هشام الدغمومي | ديزاينر ومونتير فيديو بالنهار فالمغرب",
    translatingText: "جاري الترجمة إلى الدارجة المغربية...",
    
    // Top Announcement Bar
    announcement: "🔥 عرض خاص: تخفيض 30% صالح لمدة 30 يوم ابتداءً من 15 نونبر 2026! مع Devis و Facture قانونية",
    
    // Navigation (Must be whitespace-nowrap on single line)
    nav: {
      home: "الرئيسية",
      services: "الخدمات والباقات",
      portfolio: "الأعمال",
      blog: "المقالات",
      about: "من أنا",
      contact: "اتصل بي",
      challenge: " تحدي الإبداع"
    },
    
    // CTAs
    cta: {
      whatsapp: "واتساب مباشر",
    download_cert: "📥 احتفظ بالشهادة (تحميل كصورة)",
      view_packs: "شوف الباقات والأثمنة",
      free_quote: "طلب Devis مسبق",
      discuss_project: "نهضرو فالمشروع ديالك",
      book_sprint: "حجز هاد السبرينت",
      read_article: "قراءة المقال بالكامل",
      back_to_blog: "← الرجوع للمقالات",
      reserve_sprint: "حجز نهار ديال الخدمة (Sprint) ←",
      other_articles: "قراءة مقالات أخرى",
      view_reel: "مشاهدة الفيديو (Reel)",
      view_instagram: "تصفح الكاروسيل (1080×1350)",
      view_brandbook: "الاطلاع على الهوية (10 سلايدات)",
      send_message: "إرسال الرسالة وحجز الموعد"
    },
    
    // Hero Section
    hero: {
      online_status: "أونلاين • متاح هاد الأسبوع للمشاريع الجديدة",
      badge: "⚡ ديزاينر ومونتير فيديو بالنهار للـ Startups والوكالات فالمغرب",
      title_part1: "تخدم مع ديزاينر بالنهار",
      title_part2: "(Per Day) بلا التزامات طويلة الأمد",
      subtitle: "عندك إطلاق منتوج، حملات إعلانية، توليد الفيديوهات بالذكاء الاصطناعي والمونتاج ببرامج المونتاج الاحترافية، ولا ضغط مفاجئ فالوكالة مع زبون مزروب؟ كنخدم معك بنظام الأيام المركزة: تركيز كامل، تواصل فالحين، Devis رسمي مسبق، وفاتورة قانونية (Facture) لضبط حسابات ومصاريف شركتك.",
      badge1: "تسليم سريع فالموعد المحدد",
      badge2: "Devis و Facture قانونية فالمغرب",
      badge3: "تواصل مباشر وفوري فواتساب",
      exp_years: "3+ سنين",
      exp_label: "د الخبرة",
      location: "أكادير والمغرب كامل (أونلاين)",
      role_badge: "Lead Designer فمنصة SehaLink",
      whatsapp_btn: "تواصل فـ واتساب 0653342503",
      audit_btn: "تشخيص علامتك التجارية"
    },

    // Tools Ticker
    tools: {
      heading: "البرامج والأدوات اللي كنخدم بيهم "
    },

    // Audiences
    audiences: {
      title: "شكون اللي صالحة ليه هاد الخدمة بالنهار (Per Day)؟",
      subtitle: "حلول عملية مقادة  للشركات والماركات اللي ما باغيّاش تدخل فصداع التوظيف التقليدي ومصاريف الرواتب الثابتة.",
      card1_badge: "Startups & التجارة الإلكترونية",
      card1_title: "أصحاب الـ Startups ومتاجر الإيكوميرس",
      card1_desc: "عندك إطلاق براند جديدة، حملة إعلانية، ومحتاج باكاجينغ 3D، وبوستات وبانيرات ديال شهر كامل، مع توليد الفيديوهات بالذكاء الاصطناعي والمونتاج ببرامج المونتاج فـ 48 ساعة فقط؟ بلا ما تخلص راتب شهري ومصاريف CNSS، كنعطيك تركيز 100% باش تكون واجد فالسوق بسرعة وتبدا المبيعات.",
      card1_f1: "هوية إطلاق المنتوج وتصاميم إعلانات تجيب المبيعات",
      card1_f2: "توليد الفيديوهات بالذكاء الاصطناعي والمونتاج ببرامج المونتاج",
      card1_f3: "Devis واضح وفاتورة قانونية (Facture) تخصمها من مصاريف شركتك",
      
      card2_badge: "الوكالات واستوديوهات الإشهار",
      card2_title: "أصحاب وكالات الـ Marketing والـ Communication",
      card2_desc: "طاح عليكم ضغط مفاجئ، كليان مزروب، ومحتاج يد إضافية محترفة تعاونك تسالي الـ Deadlines؟ كنخدم معك بنظام White-Label (ماركة بيضاء)، كانكون متاح فالحين، وكنسلمك الملفات المفتوحة كاملة (PSD, AI, Premiere, After Effects, Figma) باش تبقى وكالتك ديما فالمستوى.",
      card2_f1: "تدخل فالحين بنظام الماركة البيضاء (White-Label مضمون)",
      card2_f2: "تسليم الملفات الأصلية كاملة منظمة بالطبقات (Layers)",
      card2_f3: "احترام تام للهويات البصرية ودليل المعايير ديال العملاء ديالك"
    },

    // Process
    process: {
      title: "كيفاش كيدوز نهار الخدمة ديالي خطوة بخطوة؟",
      subtitle: "طريقة عمل واضحة، سريعة وسلسة فـ 4 خطوات محددة.",
      step1_num: "01",
      step1_title: "الـ Brief و Devis رسمي",
      step1_desc: "كنهضرو فواتساب أو مكالمة خفيفة، كنحددو قائمة المهام والملفات المطلوبة، وكنعطيك Devis رسمي فيه السعر والوقت.",
      step2_num: "02",
      step2_title: "سبرينت إنتاج مركز",
      step2_desc: "تفرغ كامل 100% للمشروع ديالك طيلة ساعات اليوم بلا أي تشتيت خارجي باش نساليو فالوقت.",
      step3_num: "03",
      step3_title: "تعديلات لحظية فالحين",
      step3_desc: "كنشارك معك المقترحات أولاً بأول فواتساب، وأي تعديل كيطبق مباشرة فنفس اللحظة حتى تكون راضي تماماً.",
      step4_num: "04",
      step4_title: "التسليم النهائي والفاتورة",
      step4_desc: "كنسلمك جميع الملفات بجودة عالية مع الملفات المفتوحة الأصلية، وكنصيفط ليك الفاتورة القانونية (Facture) ديال شركتك."
    },

    // Security & Guarantees
    security: {
      title: "ضمانات قانونية وأداء موثوق 100% فالمغرب",
      subtitle: "راحة البال ديالك وحماية استثماراتك هما الأولوية الأولى عندي.",
      p1_title: "Devis و Facture قانونية رسمية",
      p1_desc: "كل خدمة مؤطرة بـ Devis مفصل مسبق وفاتورة تجارية رسمية مطابقة للمحاسبة والضرائب المغربية لضبط مصاريف شركتك.",
      p2_title: "أداء بنكي آمن ومباشر",
      p2_desc: "الأداء كيتم بتحويل بنكي رسمي وموثوق عبر الحساب البنكي فـ CIH Bank أو Attijariwafa bank، مع إشعار فوري وحماية كاملة لكل درهم.",
      p3_title: "التزام السرية التامة (NDA)",
      p3_desc: "سرية تامة ومطلقة على مشاريعك، تصاميمك، واستراتيجيات حملاتك الإعلانية. إمكانية توقيع اتفاقية عدم إفشاء (NDA) قبل البدء."
    },

    // Diagnostic Brand Audit Banner on Services Page
    services: {
      audit_tag: "💡 تدقيق تشخيصي مجاني",
      audit_title: "باغي تعرف ثغرات علامتك قبل ما تختار الباقة؟",
      audit_desc: "دوز فحص سريع من 12 معياراً وخذ تقرير فوري وشهادة تدقيق رسمية باش تعرف بالضبط شنو خاص مشروعك.",
      audit_btn: "📊 ابدأ تشخيص علامتك مجاناً"
    },

    // Services & Packs
    pricing: {
      title: "الباقات وعروض الأيام (Packs & Tarifs)",
      subtitle: "عروض واضحة بنظام الأيام مع تخفيض 30% فوري — Devis مسبق وفاتورة قانونية مضمونة.",
      special_offer: "عرض خاص",
      per_day: "درهم / نهار",
      for_2days: "درهم (يومين)",
      save_badge: "توفير 30%",

      pack1_badge: "للمشاريع السريعة",
      pack1_title: "اليوم الحر (Day Pass)",
      pack1_desc: "مثالي لتصفية قائمة مهام متراكمة (To-Do List)، تعديل تصاميم سابقة، أو تجهيز بوستات إعلانية مستعجلة فـ 24 ساعة.",
      pack1_old_price: "430 درهم",
      pack1_new_price: "300 درهم",
      pack1_f1: "نهار كامل د الخدمة المركزة (7 ساعات مخصصة)",
      pack1_f2: "غرافيك ديزاين أو مونتاج فيديو حسب أولوياتك",
      pack1_f3: "تعديلات وتواصل مباشر وسريع فواتساب",
      pack1_f4: "ملفات مفتوحة بجودة عالية + Facture رسمية",

      pack2_badge: "الأكثر طلباً للوكالات",
      pack2_title: "Pack Agency Backup",
      pack2_desc: "الباقة المفضلة للوكالات لتفريج ضغط الـ Deadlines وتسيير مشاريع العملاء المستعجلة بنظام White-Label فوري.",
      pack2_old_price: "430 درهم",
      pack2_new_price: "300 درهم",
      pack2_f1: "خدمة بنظام الماركة البيضاء (White-Label)",
      pack2_f2: "احترام صارم لشارتر ودليل بصرية العميل",
      pack2_f3: "تسليم ملفات العمل المفتوحة (PSD, AI, PR, AE)",
      pack2_f4: "تواصل دائم وجاهزية للرد فالحين",

      pack3_badge: "إطلاق منتوج جديد",
      pack3_title: "Pack Startup Launch",
      pack3_desc: "يومان ديال الخدمة المركزة (14 ساعة إنتاج) لإطلاق منتوج أو براند جديدة بكل ما كتحتاجه من تصاميم، باكاجينغ وإعلانات.",
      pack3_old_price: "860 درهم",
      pack3_new_price: "600 درهم",
      pack3_f1: "يومين ديال الخدمة المركزة (14 ساعة إنتاج)",
      pack3_f2: "لوغو الإطلاق، تيبوغرافي، وبانيرات إعلانية",
      pack3_f3: "تصميم باكاجينغ وموكاب ثلاثي الأبعاد واقعي",
      pack3_f4: "2 فيديوهات ريلز بتوليد الفيديوهات بالذكاء الاصطناعي والمونتاج ببرامج المونتاج",

      pack4_badge: "محتوى شهر كامل",
      pack4_title: "Pack Content 30 Jours",
      pack4_desc: "يومان كاملان لتجهيز جدول محتوى شهر كامل لمنصات إنستغرام، تيك توك وفيسبوك جاهز للنشر مباشرة.",
      pack4_old_price: "860 درهم",
      pack4_new_price: "600 درهم",
      pack4_f1: "يومين ديال إنتاج المحتوى السوشيال ميديا",
      pack4_f2: "15 بوست وكاروسيل احترافي (1080×1350)",
      pack4_f3: "4 ريلز بتوليد الفيديوهات بالذكاء الاصطناعي والمونتاج ببرامج المونتاج",
      pack4_f4: "تنظيم وترتيب الملفات لتسهيل النشر اليومي"
    },

    // Interactive Sprint Calculator (Strictly 2 services: Design 300 DH vs 430 DH, Video 350 DH vs 500 DH)
    calc: {
      title: "الآلة الحاسبة التفاعلية لتقدير تكلفة الأيام",
      subtitle: "احسب بالضبط تكلفة السبرينت ديالك على حسب الخدمة وعدد الأيام مع تطبيق تخفيض 30% فالحين.",
      step1: "1. اختار الخدمة اللي محتاجها فالمشروع ديالك :",
      opt_design: "غرافيك ديزاين (300 درهم / نهار)",
      opt_design_note: "300 درهم للنهار بلاصة 430 درهم (-30%)",
      opt_video: "فيديو إيديتينغ وريلز (350 درهم / نهار)",
      opt_video_note: "350 درهم للنهار بلاصة 500 درهم (-30%)",
      
      step2: "2. حدد عدد الأيام اللي باغي تحجز فيها (من 1 إلى 5 أيام) :",
      btn_1day: "1 نهار",
      btn_2days: "2 أيام",
      btn_3days: "3 أيام",
      btn_4days: "4 أيام",
      btn_5days: "5 أيام",
      
      summary_heading: "تفاصيل السعر التقديري للسبرينت ديالك :",
      original_price_label: "السعر الأصلي العادي (قبل التخفيض) :",
      discounted_price_label: "سعر العرض الخاص الحالي (-30%) :",
      savings_label: "المبلغ اللي وفرتيه فهاد العرض :",
      taxes_note: "* السعر النهائي يتضمن Devis مسبق وفاتورة رسمية (Facture) قانونية قابلة للخصم الضريبي.",
      cta_whatsapp_calc: "حجز بهاد السعر فواتساب مباشرة"
    },

    // Portfolio & Projects
    portfolio: {
      title: "الأعمال ودراسات الحالة (Case Studies)",
      subtitle: "أعمال حقيقية تم إنجازها لشركات وماركات مغربية حققت نتائج ملموسة وأرقام تفاعل عالية.",
      category_all: "جميع الأعمال",
      category_video: "فيديوهات وريلز (9:16)",
      category_social: "بوستات سوشيال ميديا (1080×1350)",
      category_brand: "هوية بصرية وشارتر (Branding)",

      // Project 1: Video
      p1_badge: "توليد بالذكاء الاصطناعي ومونتاج احترافي",
      p1_title: "إعلان سينمائي وريلز لمنتوجات Baklawa.ma",
      p1_client: "Baklawa.ma • متجر حلويات مغربية راقية",
      p1_desc: "توليد الفيديوهات بالذكاء الاصطناعي والمونتاج ببرامج المونتاج بمقاس 9:16 لمنصات TikTok و Instagram Reels: تقطيع ديناميكي على إيقاع الموسيقى، تصحيح الألوان السينمائي (Color Grading)، ومؤثرات صوتية محترفة.",
      p1_btn: "مشاهدة الفيديو وكواليس المونتاج ▶",

      // Project 2: Social
      p2_badge: "كاروسيل إنستغرام (1080×1350)",
      p2_title: "إطلاق حملة سوشيال ميديا وبوستات إعلانية — Nihao Brand",
      p2_client: "Nihao Brand • ماركة عناية وتجميل",
      p2_desc: "تصميم 18 بوست وكاروسيل بمقاس 1080x1350 الموصى به: تفريغ احترافي للمنتوجات بفوتوشوب، ضبط الإضاءة والظلال، وصناعة بصرية رفعت من التفاعل بنسبة تفوق 40%.",
      p2_btn: "تصفح البوستات (كاروسيل) ▶",

      // Project 3: Branding
      p3_badge: "هوية بصرية ودليل معايير كامل",
      p3_title: "دليل الهوية البصرية الرسمية — شركة Logistocean",
      p3_client: "Logistocean • لوجستيك ونقل البضائع",
      p3_desc: "تصميم متكامل لهوية الماركة من 10 صفحات: شبكة بناء الشعار الهندسية، لوحة الألوان الرسمية، اختيار الخطوط، تصاميم القرطاسية، التغليف، وتطبيقات أسطول الشاحنات.",
      p3_btn: "الاطلاع على كتاب الهوية (10 سلايدات) ▶"
    },

    // Blog
    blog: {
      header_tag: "💡 مقالات وأدلة استراتيجية عملية",
      header_title: "20 مقال ودليل عملي للشركات",
      header_desc: "كل ما كتحتاج تعرفو على الجرافيك ديزاين، مونتاج الفيديو، الهوية البصرية فالمغرب، الأسعار والذكاء الاصطناعي باش تطور مشروعك.",
    audit_box_tag: "🎯 تدقيق مجاني للمشاريع",
    audit_box_title: "واش هويتك وإعلاناتك الحالية كتضيع عليك مبيعات؟",
    audit_box_desc: "اكتشف المشاكل الحقيقية فالتصاميم والفيديوهات ديالك فـ 12 سؤالاً فقط، وخذ تقرير تدقيق وشهادة لشركتك.",
    audit_box_btn: "📊 تشخيص علامتك التجارية مجاناً",
      title: "مقالات ونصائح لأصحاب الشركات والوكالات",
      subtitle: "نصائح وتجارب عملية فالتصميم، إعلانات السوشيال ميديا، والمونتاج لزيادة أرباح مشروعك فالمغرب.",
      
      art1_category: "استراتيجية وتسيير الشركات",
      art1_read_time: "4 دقائق قراءة",
      art1_date: "07 نونبر 2026",
      art1_title: "علاش خدمة «ديزاينر بالنهار» أحسن للـ Startups والشركات الصغرى فالمغرب من التوظيف التقليدي؟",
      art1_excerpt: "مقارنة مالية وعملية: كيفاش تقدر شركة صغرى توفر أكثر من 60% من مصاريف التصميم وتحصل على نتائج فورية فـ 48 ساعة فقط.",
      
      art2_category: "إيكوميرس وفيديوهات إعلانية",
      art2_read_time: "5 دقائق قراءة",
      art2_date: "01 نونبر 2026",
      art2_title: "5 أسرار فمونتاج الريلز والتيك توك كتضاعف مبيعات المتاجر الإلكترونية فالمغرب",
      art2_excerpt: "كيفاش دير توليد الفيديوهات بالذكاء الاصطناعي والمونتاج ببرامج المونتاج باش توقف الزائر فالـ 3 ثواني الأولى ويقنعو يضغط على الشراء مباشرة.",
      
      search_placeholder: "قلب على شي مقال...",
      filter_all: "الكل (20)",
      filter_branding: "الهوية البصرية",
      filter_video: "مونتاج الفيديو",
      filter_pricing: "الباقات والأسعار",
      filter_ecommerce: "التجارة الإلكترونية"
    },

    // About Me
    about: {    },

    // About Me
    about: {
      badge: "المسار المهني والرؤية الإبداعية",
      title: "هشام الدغمومي",
      subtitle: "مصمم جرافيك ومونتير فيديو محترف مقيم بأكادير، كنخدم مع الشركات والمقاولات والوكالات فجميع مدن المغرب.",
      intro: "شغوف بالجمع بين التصميم الإبداعي الجذاب والنتائج التسويقية الملموسة، مع توليد الفيديوهات بالذكاء الاصطناعي والمونتاج ببرامج المونتاج. مع أكثر من 3 سنوات من الخبرة فالمجال، ساعدت مقاولات ناشئة، براندات تجارة إلكترونية، ووكالات تواصل باش يبنيو هويات بصرية قوية.",
      current_role_title: " التركيز الحالي : شريك إبداعي لإطلاق ومواكبة المشاريع الناشئة",
      current_role_desc: "كنشغل حالياً منصب مصمم جرافيك رئيسي كنركّز حالياً على مرافقة أصحاب المشاريع والشركات الناشئة (Startups) ورواد الأعمال فالمغرب، من خلال بناء الهويات البصرية المتكاملة، وتجهيز المواد الإعلانية، ومونتاج الفيديوهات التسويقية لضمان إطلاق منتجاتهم وحملاتهم بأعلى جودة وسرعة.",
      experience_title: " تجارب مع منصات رائدة، وكالات، وتعاون حر (NDA)",
      experience_desc: " خلال مساري المهني، اشتغلت على مشاريع إبداعية مع علامات بارزة بحال منصة SehaLink الصحية ووكالة التسويق Ocean Connecting، إلى جانب تعاوني المستمر مع مقاولات وشركات أخرى بنظام العمل الحر والمرن على حسب الطلب (خارج قيود عقود التوظيف التقليدية). وبحكم التزامي باتفاقيات الحفاظ على السرية (NDA) والعمل بنظام الماركة البيضاء (White-Label)، العديد من هاد المشاريع الكبرى كتدوز في سرية تامة وكتبين دقة وجودة التنفيذ.",
      
      timeline_heading: "أبرز محطات وإنجازات المسار المهني :",
      
      t1_year: "2023 - 2025",
      t1_title: "تصميم المطبوعات والإنتاج المرئي الشامل مع Ocean Connecting",
      t1_desc: "تولي تصميم الهوية والمطبوعات الإشهارية (Brochures & Collateral)، مع قيادة الإنتاج المرئي من التصوير الميداني بالكاميرا إلى المونتاج الاحترافي وإدارة قنوات السوشيال ميديا.",
      
      t2_year: "2025 - 2027",
      t2_title: "إعادة بناء الهوية والـ UI/UX مع SehaLink & Digital And Creativity",
      t2_desc: "قيادة الـ Rebranding الكامل للواجهات وتطبيقات الهاتف من الصفر، وتصميم الفيديوهات والموشن جرافيك الإعلاني، وإعداد عروض الـ Pitch Decks للشركاء والمستثمرين.",
      
      t3_year: "2026",
      t3_title: "إطلاق نموذج «ديزاينر بالنهار» (Designer Per Day)",
      t3_desc: "بناءً على دراسة متطلبات السوق والحاجة الميدانية لحلول إبداعية فورية بدون تعقيدات التوظيف، قررت إطلاق خدمة السبرينت اليومي الشامل لمواكبة الشركات والوكالات بفاتورة قانونية.",


    
      values_heading: "مبادئ وقيم الخدمة ديالي :",
      v1_title: "السرعة فالتنفيذ واحترام المواعيد",
      v1_desc: "الـ Deadline كنز ما كنفرطش فيه. التسليم كيكون فالموعد المضبوط بلا أعذار ولا تعطال.",
      v2_title: "الملفات المفتوحة ملكية ديالك 100%",
      v2_desc: "كتستلم الملفات الأصلية كاملة بـ PSD, AI, Premiere, After Effects باش تبقى محتافظ بأصول مشروعك.",
      v3_title: "الشفافية والفوترة القانونية",
      v3_desc: "كنخدم بطرق رسمية وقانونية مع تسليم Devis مسبق وفاتورة رسمية (Facture) لضبط حسابات المحاسبة لشركتك.",
      experience_badge: "🔒 التزام بالسرية التامة (NDA) والماركة البيضاء",
    },

    // Contact
    contact: {
      badge: "نهضرو فالمشروع ديالك",
      title: "تواصل معايا وحجز نهار العمل ديالك",
      subtitle: "عندك مشروع مستعجل، إطلاق منتوج، أو محتاج يد مساعدة فالوكالة؟ تواصل معايا مباشرة فواتساب أو عمر الاستمارة أسفله وغادي نجاوبك فالحين.",
      
      info_heading: "معلومات الاتصال المباشرة",
      phone_label: "الهاتف وواتساب :",
      email_label: "البريد الإلكتروني :",
      address_label: "العنوان :",
      address_val: "أكادير والمغرب كامل (خدمات أونلاين)",
      hours_label: "ساعات العمل والتواصل :",
      hours_val: "من الاثنين إلى السبت : 09:00 صباحاً - 07:00 مساءً",

      wa_direct_btn: "تواصل فـ واتساب مباشرة",
      form_heading: "صيفط ميساج مباشر",
      form_name_placeholder: "مثال: كريم بنجلون / ستارت آب المغرب",
      form_email_placeholder: "karim@exemple.ma",
      form_phone_placeholder: "06 00 00 00 00",
      form_message_placeholder: "شرح باختصار الاحتياجات الإبداعية والوقت اللي باغي تسالي فيه...", 

      payment_heading: "الفوترة والأداء القانوني فالمغرب :",
      payment_desc: "جميع الخدمات كيدوز عليها Devis رسمي مسبق، مع تسليم فاتورة تجارية قانونية (Facture) لضبط حسابات المحاسبة لشركتك. وسائل الأداء المعتمدة عبر التحويل البنكي الرسمي :",
      bank_cih_name: "CIH BANK",
      bank_cih_desc: "حساب بنكي مهني معتمد للتحويل السريع والمباشر",
      bank_attijari_name: "التجاري وفا بنك (Attijariwafa)",
      bank_attijari_desc: "تحويل بنكي آمن ومباشر مع توصيل فوري",

      form_name: "الاسم ديالك / اسم الشركة ديالك",
      form_email: "البريد الإلكتروني ديالك",
      form_phone: "رقم الهاتف ديالك (واتساب)",
      form_service: "نوع الخدمة اللي محتاجها",
      form_service_select: "-- اختار الخدمة من هنا --",
      form_service_design: "غرافيك ديزاين (هوية بصرية، بوستات، باكاجينغ)",
      form_service_video: "توليد الفيديوهات بالذكاء الاصطناعي والمونتاج ببرامج المونتاج",
      form_message: "شرح باختصار المشروع ديالك والتاريخ اللي باغي تبدا فيه...",
      form_submit: "إرسال الرسالة وحجز الموعد"
    },

    // FAQ Accordion (100% Translated in Moroccan Darija)
    faq: {
      heading: "الأسئلة الشائعة",
      title: "أسئلة كيتعاودو بزاف",
      q1: "كيفاش نقدر نحجز نهار الخدمة ديالي مع هشام ؟",
      a1: "الطريقة ساهلة بزاف : صيفط ليا ميساج فواتساب فـ 0653342503 أو عمر الاستمارة فالموقع. كنهضرو ، كنحددو قائمة المهام اللي عندك، كنعطيك Devis رسمي فيه السعر والوقت، وكنبداو الخدمة.",
      q2: "واش كتسلم الملفات المفتوحة الأصلية (PSD, AI, Premiere) ؟",
      a2: "نعم 100%. جميع الملفات الأصلية المفتوحة بالطبقات ديالها كتسلم ليك كاملة فآخر نهار الخدمة. كتكون نتا هو المالك الوحيد والشرعي لجميع التصاميم والفيديوهات.",
      q3: "واش كتعطي Facture رسمية معترف بيها قانونياً فالمغرب للمحاسبة ؟",
      a3: "أكيد وبشكل رسمي. كل خدمة كتكون مؤطرة بـ Devis مسبق و Facture قانونية مطابقة لمعايير الضرائب والمحاسبة المغربية باش تدفعها للكونطابل وتخصمها من مصاريف شركتك.",
      q4: "كيفاش كتخدمو بتوليد الفيديوهات بالذكاء الاصطناعي والمونتاج ؟",
      a4: "كنستخدمو أقوى أدوات الذكاء الاصطناعي (AI) لتوليد مشاهد واقعية، أصوات احترافية، وعناصر بصرية جذابة، ومن بعد كنديرو المونتاج، تصحيح الألوان (Color Grading) وهندسة الصوت بأحدث برامج المونتاج بحال Premiere Pro و DaVinci Resolve باش تخرج النتيجة سينمائية."
    },

    // Legal & Footer (100% Translated in Moroccan Darija)
    legal: {
      privacy_badge: "مطابقة لقوانين CNDP المغربية",
      privacy_title: "سياسة الخصوصية وحماية المعطيات الشخصية",
      privacy_p1: "مطابقة لمقتضيات القانون المغربي رقم 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي، المعلومات اللي كتقدمها فهاد الموقع (الاسم، البريد، ورقم الواتساب) كتستعمل فقط لمعالجة طلبات Devis وتسيير خدمات التصميم والمونتاج.",
      privacy_p2: "معلوماتك سرية وما يمكنش نهائياً يتم بيعها ولا مشاركتها مع أي طرف ثالث بلا موافقتك الصريحة المسبقة.",
      privacy_p3: "جميع التصاميم والفيديوهات المنجزة لحسابك كتمتع بحماية تامة وسرية مهنية مطلقة، مع إمكانية إبرام اتفاقية سرية (NDA) رسمية.",

      terms_badge: "الإطار القانوني والتعاقدي",
      terms_title: "شروط الاستخدام والخدمة القانونية",
      terms_p1: "هاد الشروط كتنظم جميع الخدمات الإبداعية اللي كيقدمها هشام الدغمومي بنظام خدمة « ديزاينر بالنهار » (Designer Per Day).",
      terms_p2: "1. الـ Devis والحجز : كل نهار عمل كيبدا بعد الاتفاق على لائحة المهام وقبول الـ Devis الرسمي المحدد للسعر والوقت.",
      terms_p3: "2. الملكية الفكرية : بمجرد أداء الفاتورة، كيولي العميل هو المالك الحصري 100% لجميع الحقوق والملفات المفتوحة المسلمة.",
      terms_p4: "3. الفوترة والأداء : الأداء كيتم بتحويل بنكي رسمي (CIH Bank / Attijariwafa bank) مع تسليم فاتورة تجارية قانونية قابلة للخصم المحاسباتي.",

      back_home: "← الرجوع للصفحة الرئيسية",
      footer_rights: "جميع الحقوق محفوظة. Devis و Facture قانونية فالمغرب."
    },


        tarifs: {

      page_badge: "الخدمات والتعاون • Hicham Edd",

      page_title: "اختر صيغة التعاون المناسبة لفريقك",

      page_subtitle: "صيغتان واضحتان ومرنتان للعمل معاً — تنقّل بين السبرينت والساعات أو الباقات المتكاملة أدناه.",

      tab1: "خدمات الساعات والسبرينت",

      tab2: "الباقات والمرافقة الشهرية",

      o1_tag: "الخيار 01 • تنفيذ عند الطلب",

      o1_title: "الدعم بالساعة وأيام السبرينت المخصصة",

      o1_desc: "ادفع فقط مقابل وقت التصميم المركّز — مثالي للتحديثات المستمرة، تنويعات الإعلانات، الإطلاقات المستعجلة، أو إنجاز المهام الإبداعية المتراكمة.",

      o1_btn: "اطلب عرض سعر للساعات ←",

      o1_c1_title: "⏱️ الدعم بالساعة عند الطلب",

      o1_c1_badge: "ساعات مرنة",

      custom_quote: "عرض سعر مخصص",

      per_hour: "/ ساعة",

      o1_c1_desc: "مثالي للمشاريع المتطورة، تنويعات الإعلانات السريعة، تحسين عروض التقديم (Pitch Decks)، والصيانة البصرية المستمرة مع تقارير وقت شفافة وتخفيضات عند تجاوز 25 ساعة في الشهر.",

      o1_c2_title: "⚡ سبرينت يوم عمل مخصص",

      o1_c2_badge: "6.5 ساعات صافية",

      per_sprint_day: "/ يوم سبرينت",

      o1_c2_desc: "تركيز كامل 100% على علامتك التجارية طوال يوم إنتاج كامل — مثالي لإطلاق بنرات الحملات، الكاروسيل، أو واجهات المستخدم خلال 24 ساعة.",

      o1_g1_t: "⚡ مرونة بدون التزام طويل",

      o1_g1_d: "زِد أو قلّص الساعات وأيام السبرينت حسب وتيرة مشروعك في أي وقت.",

      o1_g2_t: "📁 ملكية كاملة لملفات المصدر",

      o1_g2_d: "استلم ملفات الويب والطباعة بالإضافة إلى ملفات المصدر المرتبة (PSD, AI, Figma).",

      o1_g3_t: "🔒 فاتورة رسمية واتفاقية سرية NDA",

      o1_g3_d: "دفع آمن مع عرض سعر (Devis) وفاتورة قانونية رسمية واتفاقية سرية كاملة.",

      o2_tag: "الخيار 02 • باقات مهيكلة",

      o2_title: "الباقات الإبداعية والمرافقة الشهرية",

      o2_desc: "باقات متكاملة مصممة لإطلاق المنتجات، إدارة محتوى السوشيال ميديا الشهري، ودعم الوكالات بنظام White-Label.",

      o2_btn: "اطلب عرض سعر للباقة ←",

      o2_p1_t: "🚀 باقة إطلاق المشاريع",

      o2_p1_b: "سبرينت يومين",

      o2_p1_d: "هوية بصرية جاهزة للإطلاق، نظام خطوط، مجموعة بنرات إعلانية، وموكاب ثلاثي الأبعاد واقعي للمنتجات أو التغليف خلال 48 ساعة.",

      o2_p2_t: "📱 باقة محتوى 30 يوم",

      o2_p2_b: "+15 تصميم",

      o2_p2_d: "شهر كامل من منشورات السوشيال ميديا المتناسقة (1080×1350)، الكاروسيلات التعليمية، والتصاميم الترويجية الجاهزة للنشر.",

      o2_p3_t: "🔄 المرافقة الإبداعية الشهرية",

      o2_p3_b: "أولوية مستمرة",

      o2_p3_d: "احجز أيام إنتاج مخصصة كل شهر (2، 4، أو 8 أيام) لتصميم الهوية، العروض التقديمية، وأصول الحملات مع متابعة أسبوعية.",

      o2_p4_t: "🏢 دعم الوكالات (White-Label)",

      o2_p4_b: "سرية تامة NDA",

      o2_p4_d: "سند إضافي موثوق لوكالات التسويق عند ضغط المشاريع — التزام صارم بدليل الهوية للعميل وتسليم ملفات المصدر الأصلية مرتبة.",

      o2_proc_title: "كيفاش كنتفقو ونبداو؟",

      o2_s1_k: "01 • الاستكشاف",

      o2_s1_t: "تحديد نطاق العمل",

      o2_s1_d: "محادثة سريعة عبر واتساب أو الإيميل للاتفاق على المخرجات، الأهداف، والجدول الزمني.",

      o2_s2_k: "02 • المقترح",

      o2_s2_t: "عرض سعر مخصص",

      o2_s2_d: "توصّل بعرض مكتوب وواضح يحدد المخرجات بدقة والميزانية ومراحل التسليم.",

      o2_s3_k: "03 • التسليم",

      o2_s3_t: "الإنتاج والتسليم النهائي",

      o2_s3_d: "معاينات مباشرة، تعديلات سريعة، وتسليم نهائي للنسخ الجاهزة وملفات المصدر والفاتورة.",

      cta_heading: "جاهز نبداو الخدمة؟ تواصل معايا مباشرة على واتساب",

      cta_wa_btn: "تواصل عبر الواتساب الآن"

    },

    case_dc: {
      back_btn: "→ الرجوع إلى البورتفوليو",
      agency_badge: "تجربة وكالة • Digital & Creativity (الدار البيضاء)",
      hero_eyebrow: "تعاون مهني مع وكالة تواصل كبرى",
      hero_title: 'أعمالي مع وكالة <span class="text-brand-gold">Digital &amp; Creativity</span> لعلامات كبرى وعالمية',
      hero_desc: 'خلال السنة الماضية، اشتغلت مع وكالة <strong class="text-white">Digital &amp; Creativity</strong> على تصميم بوستات السوشيال ميديا، الحملات الإعلانية، والهويات البصرية لمجموعة من الشركات والعلامات التجارية الكبرى بالمغرب والعالم، من بينها <strong class="text-brand-gold">Weber</strong> و <strong class="text-brand-gold">Lafarge Placo Maroc</strong> وباقي عملاء الوكالة.',
      kpi1_label: "الوكالة",
      kpi1_val: "Digital & Creativity",
      kpi2_label: "عدد العملاء",
      kpi2_val: "9 علامات وشركات",
      kpi3_label: "التخصص",
      kpi3_val: "Social Media & Ads",
      kpi4_label: "المستوى",
      kpi4_val: "شركات عالمية ومحلية",
      showcase_eyebrow: "اختر العميل لمعاينة التصاميم",
      showcase_title: "عينة من البوستات المنجزة لكل شركة (6 صور لكل عميل)",
      showcase_desc: "اضغط على اسم أي شركة أو علامة تجارية باش تتبدل الصور الـ 6 مباشرة على الشاشة.",
      posts_count_badge: "6 تصاميم مختارة",
      cta_badge: "شراكة مع الوكالات والشركات (White-Label / Per Day)",
      cta_title: "عندك وكالة تواصل أو شركة وباغي ديزاينر كيخدم على معايير الوكالات الكبرى؟",
      cta_desc: "تواصل معايا مباشرة على واتساب للعمل بنظام الأيام المركزة أو الباقات الشهرية مع Devis و Facture قانونية.",
      cta_whatsapp: "تواصل معايا فـ WhatsApp 📲",
      cta_back: "الرجوع إلى البورتفوليو"
    },  
    case_nihao: {
      back_btn: "→ الرجوع إلى البورتفوليو",
      badge: "دراسة حالة • وكالة الدراسة في الصين (Nihao)",
      hero_eyebrow: "حملة استقطاب الطلبة للدراسة في الصين — Nihao",
      hero_title: 'تصميم بوستات وكاروسيل بنظام <span class="text-brand-gold">الباك الشهري</span> وتسليم كل مهمة فأقل من 24 ساعة',
      hero_desc: 'شركة <strong class="text-white">Nihao</strong> هي مركز ووكالة متخصصة في توجيه وإرسال الطلبة للدراسة في الصين. تواصل معايا العميل فالبداية وحجز <strong class="text-brand-gold">باك شهري للتصاميم</strong>، وكل مرة كيحتاج فيها بوست إعلاني أو كاروسيل جديد لاستقطاب الطلبة للتسجيل، كيصيفط ليا المحتوى وكنقاد ليه التصميم فـ <strong class="text-white">Photoshop و Illustrator</strong> وكنسلمو ليه فـ <strong class="text-emerald-400">أقل من 24 ساعة</strong> — حتى كيسالي الباك وكيعاود يجددو.',
      kpi1_label: "مدة الباك",
      kpi1_val: "باك شهري متجدد",
      kpi2_label: "تسليم كل مهمة",
      kpi2_val: "< 24 ساعة",
      kpi3_label: "البرامج",
      kpi3_val: "Photoshop & AI",
      kpi4_label: "الهدف",
      kpi4_val: "تسجيل الطلبة",
      cover_tag: "الدراسة في الصين 🇨🇳",
      wf_eyebrow: "منهجية العمل مع العميل",
      wf_title: "كيفاش كيخدم نظام الباك الشهري مع Nihao؟",
      wf_subtitle: "التزام مستمر طيلة الشهر: كل طلب جديد كيتصمم ويتسلم فأقل من 24 ساعة حتى انتهاء الباك وتجديده.",
      step1_title: "حجز الباك الشهري",
      step1_desc: "تواصل مركز Nihao فالبداية وخدا باك شهري كيغطي منشورات الصفحة والحملات الإعلانية لاستقطاب الطلبة الراغبين فالدراسة بالصين.",
      step2_title: "إرسال محتوى كل بوست",
      step2_desc: "كلما احتاج الفريق الإعلان عن منحة جديدة، تخصص جامعي، أو فتح باب التسجيل، كيصيفطو ليا المعلومات والنصوص المطلوبة.",
      step3_title: "التنفيذ بـ Photoshop & Illustrator",
      step3_desc: "كنخدم على التصميم باستعمال Photoshop للمعالجة البصرية والدمج، و Illustrator لبناء الأيقونات، الرسوميات وتخطيط السلايدات.",
      step4_title: "تسليم المهمة < 24h والتجديد",
      step4_desc: "كل مهمة كتوصل للعميل جاهزة للنشر فأقل من 24 ساعة، وملي كيسالي الباك فآخر الشهر كيعاود يجددو باش تبقى الحملة شغالة.",
      craft_eyebrow: "كواليس التصميم بـ Photoshop & Illustrator",
      craft_title: "كيفاش كنحولو عروض الدراسة فالصين لتصاميم كتقنع الطلبة؟",
      craft_badge: "🎓 استهداف الطلبة والتسجيل",
      craft1_title: "تبسيط شروط المنح والتسجيل",
      craft1_desc: "تحويل المعلومات الإدارية (السن، الشروط، التخصصات، والجامعات الصينية) إلى بوستات وكاروسيل سهل الفهم للطلبة وأولياء الأمور.",
      craft2_title: "دمج احترافي بـ Photoshop & Illustrator",
      craft2_desc: "دمج صور الجامعات والطلبة ومعالجة الإضاءة فـ Photoshop، مع تصميم شارات، أيقونات، وخطوط إرشادية فيكتورية دقيقة فـ Illustrator.",
      craft3_title: "توجيه بصري للتسجيل (CTA)",
      craft3_desc: "هيكلة العناوين الرئيسية ونقاط القوة بمقاس 1080×1350 باش توقف الطالب فالسكرول وتدفعو للتواصل وطلب التسجيل.",
      gallery_eyebrow: "المعرض الكامل (12 تصميم بصيغة WebP)",
      gallery_title: "12 بوست ومنشور منجز لمركز Nihao",
      gallery_desc: "اضغط على أي بوست باش يبان ليك بالحجم الكبير.",
      cta_badge: "نظام الباك الشهري المتجدد",
      cta_title: "بغيتي تخدم مع ديزاينر كيسلم ليك كل مهمة فأقل من 24 ساعة؟",
      cta_desc: "ختار الباك الشهري المناسب لمشروعك، صيفط ليا المحتوى وقت ما احتاجيتيه، وخد تصاميم احترافية بـ Photoshop و Illustrator جاهزة للنشر مع Devis و Facture قانونية.",
      cta_whatsapp: "حجز الباك الشهري فـ WhatsApp 📲",
      cta_back: "الرجوع إلى البورتفوليو"
    },
  
    case_rentech_posts: {
      back_btn: "→ الرجوع إلى البورتفوليو",
      badge: "دراسة حالة • منشورات السوشيال ميديا — Rentech",
      hero_eyebrow: "حملة منشورات — برنامج Rentech لكراء السيارات",
      hero_title: 'تصميم منشورات <span class="text-brand-gold">Rentech</span> في يومين عمل وتسليمهم دفعة واحدة',
      hero_desc: '<strong class="text-white">Rentech</strong> عميل ديجا خدمت معاه فمشاريع سابقة. هاد المرة خدمنا بصيغة <strong class="text-brand-gold">يومين عمل (2 Days Sprint)</strong>: صيفط ليا المحتوى ديال كل منشور، ضبطنا الهوية البصرية (Brand Identity) والنصوص على <strong class="text-white">المنشور الأول</strong> حتى اتفقنا عليه، ومن بعد كملت باقي المنشورات كاملين وصيفتهم ليه <strong class="text-emerald-400">فخطرة وحدة</strong>.',
      kpi1_label: "صيغة العمل",
      kpi1_val: "يومين عمل",
      kpi2_label: "طريقة التسليم",
      kpi2_val: "دفعة واحدة",
      kpi3_label: "نوع العميل",
      kpi3_val: "عميل سابق",
      kpi4_label: "المقاس",
      kpi4_val: "1080×1350",
      wf_eyebrow: "منهجية العمل في يومين",
      wf_title: "كيفاش خدمنا منشورات Rentech خطوة بخطوة؟",
      wf_subtitle: "اتفاق واضح على المنشور الأول كنموذج، ثم إنتاج وتسليم باقي المنشورات كاملة دفعة واحدة.",
      step1_title: "استلام محتوى كل منشور",
      step1_desc: "صيفط ليا العميل المحتوى والأفكار ديال أش غيكون فكل منشور (مزايا Rentech لوكالات كراء السيارات وتدبير الأسطول).",
      step2_title: "ضبط الهوية والمنشور الأول",
      step2_desc: "قادينا الـ Brand Identity والـ Text وطبقناهم على المنشور الأول باش نحددو الشكل النهائي والستايل حتى اتفقنا عليه.",
      step3_title: "إنجاز باقي المنشورات",
      step3_desc: "بمجرد ما اتفقنا على النموذج الأول، كملت تصميم باقي المنشورات بنفس التناسق البصري والخطوط المعتمدة.",
      step4_title: "الإرسال دفعة واحدة",
      step4_desc: "فآخر اليوم الثاني، صدرت المنشورات كاملة وصيفتهم للعميل فـ نفس اللحظة (فخطرة وحدة) واجدين للنشر مباشرة.",
      craft_eyebrow: "كواليس التصميم لهوية Rentech",
      craft_title: "كيفاش حافظنا على نفس القوة فكل منشور؟",
      craft_badge: "🚗 موجه لوكالات كراء السيارات",
      craft1_title: "توحيد الهوية (Brand Identity)",
      craft1_desc: "اعتماد ألوان وخطوط Rentech الرسمية في جميع المنشورات باش تبان الصفحة متماسكة واحترافية أمام أصحاب الوكالات.",
      craft2_title: "تنسيق النصوص والعناوين (Text)",
      craft2_desc: "إبراز المزايا الأساسية لبرنامج Rentech بخطوط واضحة وتدرج بصري كيخلي الرسالة توصل من النظرة الأولى.",
      craft3_title: "تسليم منظم في خطرة وحدة",
      craft3_desc: "بعد اعتماد المنشور الأول، تسليم الباقة كاملة دفعة واحدة كيخلي العميل يبرمج النشر الشهري ديالو بكل راحة.",
      gallery_eyebrow: "نماذج مختارة (WebP 1080×1350)",
      gallery_title: "6 منشورات من حملة Rentech",
      gallery_desc: "اضغط على أي منشور للتكبير ومشاهدة التفاصيل بجودة كاملة.",
      cta_badge: "خدمة يومين عمل (2 Days Sprint)",
      cta_title: "بغيتي توجد باقة منشورات متناسقة لمشروعك في يومين؟",
      cta_desc: "صيفط ليا المحتوى، نتفقو على المنشور الأول، ونصيفط ليك باقي المنشورات كاملة دفعة واحدة جاهزة للنشر مع Devis و Facture قانونية.",
      cta_whatsapp: "حجز يومين عمل فـ WhatsApp 📲",
      cta_back: "الرجوع إلى البورتفوليو"
    },


    case_sehalink_design: {
      back_btn: "→ الرجوع إلى البورتفوليو",
      badge: "شراكة مستمرة • ستارتاب الصحة الرقمية (SehaLink)",
      hero_eyebrow: "الغرافيك ديزاينر الرسمي لمنصة وتطبيق SehaLink",
      hero_title: 'التصميم الإبداعي، السوشيال ميديا والعروض التقديمية لـ <span class="text-brand-gold">SehaLink</span>',
      hero_desc: '<strong class="text-white">SehaLink</strong> هي ستارتاب وشركة مبتكرة في مجال الصحة الرقمية بالمغرب. كنت خدام معاهم وباقي خدام معاهم بشكل مستمر كـ <strong class="text-brand-gold">الغرافيك ديزاينر الرسمي ديالهم</strong>: كنتكلف بتصميم منشورات السوشيال ميديا، إعداد <strong class="text-white">العروض التقديمية (Presentations)</strong> للشركاء والمستثمرين، ومونتاج الفيديوهات (Video Editing) وقت ما كيحتاجوها، بالإضافة لكل ما يتعلق بالهوية البصرية والخدمات الإبداعية للمنصة والتطبيق.',
      kpi1_label: "الصفة",
      kpi1_val: "الغرافيك ديزاينر الرسمي",
      kpi2_label: "طبيعة العمل",
      kpi2_val: "مواكبة مستمرة",
      kpi3_label: "القطاع",
      kpi3_val: "HealthTech",
      kpi4_label: "البرامج",
      kpi4_val: "جميع برامج الديزاين والفيديو",
      scope_eyebrow: "مهامي اليومية والمستمرة مع الستارتاب",
      scope_title: "شنو كنقاد لشركة SehaLink؟",
      visit_btn: "زيارة منصة SehaLink ↗",
      s1_title: "تصميم السوشيال ميديا",
      s1_desc: "إعداد وتصميم منشورات التواصل الاجتماعي التوعوية والتعريفية بخدمات التطبيق والموقع، موجهة للأطباء والمرضى بأسلوب طبي موثوق.",
      s2_title: "العروض التقديمية (Presentations)",
      s2_desc: "تصميم عروض تقديمية احترافية (Pitch Decks & Corporate Slides) لعرض رؤية الشركة وخدماتها أمام الشركاء، الأطباء، والمستثمرين.",
      s3_title: "مونتاج الفيديو (Video Editing)",
      s3_desc: "إنتاج ومونتاج الفيديوهات التعريفية والإعلانية (Reels & Promo) وقت ما كتحتاج المنصة لتقديم خدماتها بالفيديو.",
      s4_title: "كافة خدمات الديزاين والهوية",
      s4_desc: "مواكبة كل احتياجات التصميم داخل الشركة: المطبوعات، الشعارات الفرعية، المواد التسويقية، وتطوير الهوية البصرية للمنصة باستمرار.",
      gallery_eyebrow: "المعرض الكامل (12 تصميم بصيغة WebP)",
      gallery_title: "12 عمل وتصميم منجز لـ SehaLink",
      gallery_desc: "اضغط على أي صورة للتكبير ومشاهدة التفاصيل بجودة كاملة.",
      cta_badge: "ديزاينر مخصص لشركتك أو الستارتاب ديالك",
      cta_title: "بغيتي ديزاينر يواكب الستارتاب أو الشركة ديالك فكل ما يتعلق بالتصميم؟",
      cta_desc: "سواء السوشيال ميديا، العروض التقديمية، أو الهوية البصرية، تواصل معايا على واتساب باش نخدمو مع بعض مع Devis و Facture قانونية.",
      cta_whatsapp: "تواصل معايا فـ WhatsApp 📲",
      cta_uiux: "شاهد دراسة حالة UI/UX SehaLink ←"
    },

    case_sehalink_uiux: {
      back_btn: "→ الرجوع إلى البورتفوليو",
      badge: "دراسة حالة 01 • UI/UX & Branding — SehaLink",
      hero_eyebrow: "مشروع الصحة الرقمية — بداية 2026",
      hero_title: 'تصميم <span class="text-brand-gold">UI/UX</span> لموقع وتطبيق منصة <span class="text-white">SehaLink</span>',
      hero_desc: 'كنت خدام ديجا مع فريق <strong class="text-white">SehaLink</strong> بعقد عمل قبل بداية هاد المشروع، وفي <strong class="text-brand-gold">بداية 2026</strong> تكلفنا بتصميم تجربة وواجهات المستخدم (<strong class="text-white">UI/UX</strong>) الخاصة بالموقع والتطبيق — واليوم المنصة والتطبيق تم إطلاقهم رسمياً وخدامين على أرض الواقع.',
      kpi1_label: "الفترة",
      kpi1_val: "بداية 2026",
      kpi2_label: "الإطار",
      kpi2_val: "عقد عمل مسبق",
      kpi3_label: "المنصات",
      kpi3_val: "ويب + تطبيق",
      kpi4_label: "الحالة",
      kpi4_val: "تم الإطلاق ✅",
      wf_eyebrow: "منهجية التصميم والتنفيذ",
      wf_title: "من استلام المعطيات إلى التطبيق المباشر فـ UI/UX",
      wf_subtitle: "كيفاش حولنا المعلومات الطبية والتقنية لكل صفحة إلى واجهات واضحة وسهلة الاستعمال على الحاسوب والهاتف.",
      step1_title: "استلام معطيات كل صفحة",
      step1_desc: "تلقيت المعلومات الدقيقة اللي خاص تبان فكل صفحة (خدمات التطبيب عن بعد، حجز المواعيد، لوحة الطبيب والمريض) مباشرة من الفريق.",
      step2_title: "هيكلة المحتوى وتجربة المستخدم",
      step2_desc: "تطبيق المعطيات مباشرة فـ Wireframes واضحة كترتب الأولويات، وكتخلي المريض أو الطبيب يوصل للمعلومة والزر المناسب فأقل خطوات.",
      step3_title: "التصميم البصري (Desktop & Mobile)",
      step3_desc: "بناء الواجهات النهائية لنسخة الحاسوب والهاتف بألوان طبية مريحة، خطوط واضحة، وتباين عالي كيضمن الثقة والاحترافية.",
      step4_title: "الإطلاق الرسمي للموقع والتطبيق",
      step4_desc: "تسليم جميع الشاشات والمكونات لفريق البرمجة، ومواكبة التطبيق حتى تم إطلاق الموقع والتطبيق رسمياً للجمهور.",
      mid_eyebrow: "معاينة المشروع على أرض الواقع",
      mid_title: "شاهد واجهات SehaLink مباشرة على المنصة الرسمية",
      mid_desc: "اضغط على الرابط لزيارة الموقع الرسمي ومشاهدة نتيجة تصميم الـ UI/UX بعد الإطلاق.",
      mid_btn: "زيارة منصة SehaLink مباشرة ↗",
      live_eyebrow: "معاينة حية للموقع وسط الصفحة",
      live_title: "جرب تصميم SehaLink مباشرة: موبايل أو ويب",
      live_desc: "اضغط على الزر الفوق باش تبدل المعاينة بين نسخة الهاتف (Mobile) ونسخة الحاسوب (Web) مباشرة.",
      btn_mobile: "📱 موبيل (Mobile)",
      btn_desktop: "💻 ويب (Desktop)",
      iframe_note: 'ملاحظة: في حال منع متصفحك عرض الموقع داخل الإطار، يمكنك فتحه مباشرة عبر زر <a href="https://sehalink.com/" target="_blank" rel="noopener noreferrer" class="text-brand-gold underline">زيارة منصة SehaLink ↗</a>.',
      cta_badge: "تصميم UI/UX احترافي للمواقع والتطبيقات",
      cta_title: "بغيتي تصميم UI/UX متكامل لموقعك أو تطبيقك بحال SehaLink؟",
      cta_desc: "تقدر تزور منصة SehaLink وتشوف الخدمة مباشرة، أو تتواصل معايا على واتساب باش نبداو تصميم واجهات مشروعك.",
      cta_visit: "الدخول إلى موقع SehaLink الرسمي ↗",
      cta_whatsapp: "تواصل معايا فـ WhatsApp 📲",
      cta_back: "الرجوع إلى البورتفوليو"
    },

    case_rentech_video: {
      back_btn: "→ الرجوع إلى البورتفوليو",
      badge: "دراسة حالة 03 • مشروع Rentech",
      hero_title: 'كواليس إنتاج الفيديو الإعلاني لـ <span class="text-brand-gold">Rentech</span>',
      hero_subtitle: "رحلة صناعة فيديو إعلاني متكامل لبرنامج تدبير وكالات كراء السيارات بالمغرب: من كتابة السكريبت وتوليد الصوت والمشاهد بالذكاء الاصطناعي، إلى المونتاج وتصحيح الألوان والتصدير النهائي.",
      video_tag: "النتيجة النهائية • 1080×1350",
      overview_eyebrow: "نظرة عامة على المشروع",
      overview_title: "إعلان ريلز بالذكاء الاصطناعي والمونتاج الاحترافي",
      overview_desc: 'الهدف من الفيديو هو إقناع أصحاب وكالات كراء السيارات بالانتقال من التسيير الورقي العشوائي إلى نظام <strong class="text-white">Rentech</strong> الذكي، عبر هوك بصري قوي في أول 3 ثوانٍ وإيقاع سريع يوضح قيمة البرنامج بوضوح.',
      kpi1_label: "العميل",
      kpi2_label: "الصيغة",
      kpi3_label: "المراحل",
      kpi3_val: "6 خطوات",
      kpi4_label: "الصوت",
      tag1: "✍️ كتابة السكريبت",
      tag3: "🖼️ توليد الصور بالبرومبت",
      wf_eyebrow: "كيفاش أنجزنا الفيديو؟",
      wf_title: "مراحل الإنتاج بالتفصيل (6 مراحل)",
      wf_subtitle: "كل مرحلة موثقة ببصرياتها البانورامية، من الفكرة المكتوبة إلى التصدير النهائي.",
      s1_num: "المرحلة الأولى",
      s1_title: "كتابة السكريبت الخاص بالفيديو",
      s1_badge: "✍️ صياغة الهوك والسيناريو",
      s1_pano: "بانوراما المرحلة 01 • السكريبت والستوري بورد",
      s1_desc: "بدأنا بتحليل مشاكل وكالات كراء السيارات (ضياع العقود، السماسرة، تتبع السيارات، والمخاطر مع بعض الزبناء)، وكتبنا سكريبتاً مباشراً بالدارجة المغربية يبدأ بهوك قوي في الثواني الأولى ثم يعرض الحل عبر برنامج Rentech مع دعوة واضحة للتجربة المجانية.",
      s1_note: '<strong class="text-brand-gold block mb-1">هيكلة السكريبت:</strong>Hook (0-3s) — المشكل — الحل عبر Rentech — الدعوة للتجربة المجانية (CTA).',
      s2_num: "المرحلة الثانية",
      s2_title: "تسجيل السكريبت إلى فويس أوفر بالذكاء الاصطناعي",
      s2_pano: "بانوراما المرحلة 02 • توليد الصوت وضبط النبرة",
      s2_desc: "حولنا السكريبت المكتوب إلى تعليق صوتي احترافي باستخدام الذكاء الاصطناعي، مع ضبط سرعة الإلقاء، الوقفات التنفسية، ونبرة الصوت الحماسية الواثقة حتى يكون الصوت طبيعياً ومقنعاً للمشاهد المغربي.",
      s3_num: "المرحلة الثالثة",
      s3_title: "إعداد البرومبتات وتوليد الصور للمشاهد",
      s3_pano: "بانوراما المرحلة 03 • برومبتات المشاهد البصرية",
      s3_desc: "لكل جملة في الفويس أوفر، صممنا برومبتاً دقيقاً يحدد الإضاءة، زاوية الكاميرا، والبيئة المناسبة (وكالات كراء السيارات، سيارات حديثة، مكاتب احترافية) لضمان تناسق بصري عالي بين كل اللقطات.",
      s4_num: "المرحلة الرابعة",
      s4_title: "تحويل الصور إلى مشاهد فيديو بـ برومبتات الحركة",
      s4_pano: "بانوراما المرحلة 04 • تحريك المشاهد بالذكاء الاصطناعي",
      s4_desc: "بعد اختيار أفضل الصور، أدخلناها إلى أدوات توليد الفيديو مع برومبتات جديدة خاصة بالحركة (حركة الكاميرا، دوران حول السيارة، إضاءة ديناميكية) لتحويل كل صورة ثابتة إلى لقطة سينمائية متحركة.",
      s5_num: "المرحلة الخامسة",
      s5_title: "المونتاج، الساوند إيفيكتس، الموسيقى وتصحيح الألوان",
      s5_pano: "بانوراما المرحلة 05 • التايم لاين والمونتاج وتصحيح الألوان",
      s5_desc: "في برنامج المونتاج، قمنا بمزامنة الفويس أوفر بدقة مع كل لقطة، وإضافة المؤثرات الصوتية (Sound Effects) للانتقالات، موسيقى خلفية تضبط الإيقاع دون تغطية الصوت، وتوحيد ألوان المشاهد عبر تصحيح الألوان السينمائي (Color Grading).",
      s6_num: "المرحلة السادسة",
      s6_title: "تصدير الفيديو النهائي (Export)",
      s6_badge: "🚀 1080×1350 • جاهز للنشر",
      s6_pano: "بانوراما المرحلة 06 • التصدير النهائي بجودة عالية",
      s6_desc: "تصدير الفيديو النهائي بأعلى جودة متوافقة مع خوارزميات إنستغرام ريلز وتيك توك وإعلانات ميتا، مع ضغط ذكي يحافظ على نقاوة الصورة والصوت عند المشاهدة على الهاتف.",
      cta_badge: "خدمة إنتاج الفيديو الإعلاني",
      cta_title: "باغي فيديو إعلاني احترافي بحال هذا لمشروعك؟",
      cta_desc: "تواصل معايا مباشرة على واتساب باش نخدمو على السكريبت، توليد المشاهد، والمونتاج الكامل لإعلانك مع Devis و Facture قانونية.",
      cta_whatsapp: "طلب فيديو إعلاني فـ WhatsApp 📲",
      cta_back: "الرجوع إلى البورتفوليو"
    },
    portfolio_v2: {
      eyebrow: "بورتفوليو الأعمال والتحليلات",
      title: "عينة من أعمالي ودراسات الحالة",
      subtitle: "اكتشف المشاريع ودراسات الحالة الكاملة: اضغط على أي مشروع لقراءة دراسة الحالة بالكامل أو معاينة العينة في صفحة مستقلة.",
      read_case_btn: "قراءة دراسة الحالة بالكامل ←",
      dc_badge: "تجربة وكالة • 9 علامات",
      dc_eyebrow: "تجربة وكالة (الدار البيضاء)",
      dc_title: "Digital & Creativity Portfolio",
      dc_meta: "Weber, Lafarge Placo, KS Design, Ulease, ORÉE...",
      dc_desc: "معرض تفاعلي يضم 9 علامات وشركات كبرى: منشورات السوشيال ميديا، العقار، الهندسة المعمارية والحملات الإعلانية.",
      seha_ui_badge: "دراسة حالة • UI/UX",
      seha_ui_eyebrow: "الموقع والتطبيق (بداية 2026)",
      seha_ui_title: "منصة صحة لينك — SehaLink",
      seha_ui_meta: "الصحة الرقمية • ويب + تطبيق • تم الإطلاق ✅",
      seha_ui_desc: "تصميم واجهات وتجربة المستخدم للموقع والتطبيق مع استلام المعطيات وتطبيقها مباشرة ومعاينة حية لنسخة الموبايل والويب.",
      seha_des_badge: "شراكة مستمرة • 12 تصميم",
      seha_des_eyebrow: "السوشيال ميديا والعروض التقديمية",
      seha_des_title: "التصميم الإبداعي — SehaLink",
      seha_des_meta: "الغرافيك ديزاينر الرسمي • Pitch Decks & Posts",
      seha_des_desc: "مواكبة مستمرة للستارتاب: كاروسيلات طبية، عروض للمستثمرين، ريلز والهوية البصرية.",
      nihao_badge: "دراسة حالة • 12 بوست",
      nihao_eyebrow: "حملة السوشيال ميديا — الدراسة في الصين",
      nihao_title: "مركز نيهاو — Nihao Brand",
      nihao_meta: "التوجيه والدراسة بالخارج • Photoshop & Illustrator • <24h",
      nihao_desc: "تصميم بوستات وكاروسيل لاستقطاب الطلبة للتسجيل في الصين بنظام الباك الشهري المتجدد وتسليم كل مهمة في أقل من 24 ساعة.",
      rentech_vid_badge: "فيديو بالذكاء الاصطناعي • 1080×1350",
      rentech_vid_eyebrow: "الذكاء الاصطناعي والمونتاج الاحترافي",
      rentech_vid_title: "فيديو إعلاني — Rentech",
      rentech_vid_meta: "برنامج كراء السيارات • 6 مراحل إنتاجية",
      rentech_vid_desc: "من كتابة السكريبت والفويس أوفر بالذكاء الاصطناعي إلى توليد المشاهد والمونتاج مع الساوند إيفيكتس وتصحيح الألوان.",
      rentech_posts_badge: "يومين عمل • 6 منشورات",
      rentech_posts_eyebrow: "إنتاج سريع (2 Days Sprint)",
      rentech_posts_title: "منشورات السوشيال ميديا — Rentech",
      rentech_posts_meta: "عميل سابق • تسليم دفعة واحدة",
      rentech_posts_desc: "ضبط الهوية البصرية على المنشور الأول، ثم إنجاز وتسليم باقي المنشورات كاملة دفعة واحدة في يومين.",
      logis_badge: "عينة عمل • 10 سلايدات",
      logis_eyebrow: "الهوية البصرية ودليل المعايير",
      logis_title: "دليل الهوية الكامل — Logistocean",
      logis_meta: "النقل واللوجستيك • Brand Guidelines",
      logis_desc: "بناء الشعار الهندسي بالنسبة الذهبية، لوحة الألوان الرسمية، الخطوط المعتمدة، وتطبيقات الهوية والتغليف.",
      logis_btn: "معاينة العينة (10 سلايدات) ←",
      bak_badge: "عينة عمل • ريلز 9:16",
      bak_eyebrow: "توليد بالذكاء الاصطناعي ومونتاج",
      bak_title: "سبوت ترويجي — Baklawa.ma",
      bak_meta: "التجارة الإلكترونية • TikTok & Reels",
      bak_desc: "إنتاج ومونتاج فيديو عمودي إعلاني مع تقطيع إيقاعي سريع، تصحيح ألوان سينمائي، ومؤثرات صوتية احترافية.",
      bak_btn: "مشاهدة العينة والتفاصيل ▶",
      ba_eyebrow: "كواليس المونتاج والمؤثرات",
      ba_title: "قبل وبعد",
      ba_subtitle: 'شاهد الفرق فالمونتاج والتعديلات (Tricks, Color Grading, SFX): اضغط على <strong class="text-white">قبل</strong> لمشاهدة اللقطة الخام، وعلى <strong class="text-brand-gold">بعد</strong> لمشاهدة النتيجة النهائية.',
      ba_before_btn: "قبل",
      ba_after_btn: "بعد",
      ba_before_tag: "قبل التعديل (خام)",
      ba1_eyebrow: "مونتاج وتصحيح الألوان",
      ba1_title: "تعديلات الانتقالات والإضاءة — 01",
      ba1_desc: "تحويل اللقطة الخام إلى مشهد ديناميكي مع تصحيح الألوان، الانتقالات السلسة والمؤثرات الصوتية.",
      ba2_eyebrow: "مؤثرات بصرية وتيتراج",
      ba2_title: "حركات الكاميرا والنصوص — 02",
      ba2_desc: "إضافة تيتراج متحرك، تأثيرات Speed Ramp وموازنة الإضاءة لزيادة التفاعل والاحترافية.",
      ba3_eyebrow: "هندسة الصوت وإيقاع القصة",
      ba3_title: "الساوند ديزاين والإيقاع — 03",
      ba3_desc: "تنقية الصوت، بناء إيقاع بصري متناسق مع الموسيقى، وإضافة مؤثرات صوتية تبرز كل حركة.",
      modal_wa: "طلب مشروع مماثل فـ WhatsApp 📲",
      modal_close: "إغلاق النافذة",
      bb_badge: "كتاب الهوية البصرية ودليل المعايير (10 سلايدات)",
      bb_title: "دليل الهوية البصرية الرسمية — Logistocean",
      bb_wa: "طلب تصميم دليل هوية بصرية مماثل فـ WhatsApp 📲"
    },

  }
};

if (typeof window !== 'undefined') {
  window.translations = translations;
}
