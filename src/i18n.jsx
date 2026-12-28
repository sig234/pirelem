import { createContext, useContext, useEffect, useState } from "react";

const translations = {
  fr: {
    meta: {
      title: "PIRELEM | Expert en Traitement des Eaux & Ingénierie Hydraulique",
      description:
        "PIRELEM, spécialiste des solutions de traitement des eaux usées, osmose inverse, stations de pompage et équipements hydrauliques. Études, fourniture, travaux, mise en marche et exploitation.",
    },
    header: {
      tagline: "Ingénierie · Travaux · Équipements Hydrauliques",
      group: "Groupe",
      about: "Qui sommes-nous",
      mission: "Notre mission",
      values: "Nos valeurs",
      expertise: "Pôles d'Expertise",
      projects: "Réalisations",
      contact: "Contact",
      quote: "Demander un Devis",
      menu: "Menu",
      language: "Langue",
      french: "Français",
      english: "Anglais",
    },
    footer: {
      group: "Groupe",
      expertise: "Pôles d'expertise",
      projects: "Réalisations",
      contact: "Contact",
      contactInfo: "Informations de contact",
      write: "Nous écrire :",
      addressLine1: "Moulay rachid, Avenue Joudar Mohamed Ben Abdellah Hay abrar 187-1",
      addressLine3: "Casablanca – Maroc",
    },
    home: {
      slideLabel: "Diapositive",
      slideWater: "Traitement des Eaux",
      slideIndustry: "Épuration Industrielle",
      slideDesalination: "Osmose Inverse & Dessalement",
      heroTitle: "Solutions",
      heroHighlight: "Hydrauliques",
      heroSubtitle: "Clés en Main",
      heroDescription:
        "PIRELEM, expert en ingénierie et traitement des eaux. Nous concevons, fournissons, installons et exploitons des solutions hydrauliques industrielles et communautaires depuis plus de 20 ans.",
      process: "Études · Fourniture · Travaux · Mise en marche · Exploitation",
      expertiseButton: "Nos Pôles d'Expertise",
      quoteButton: "Demander un Devis",
      scroll: "Défiler",
      expertiseHeading: "Maîtriser l'avenir",
      expertiseSubheading: "avec exigence et maîtrise",
      expertiseIntro:
        "PIRELEM s'appuie sur six pôles d'expertise complémentaires pour concevoir, réaliser et accompagner vos projets hydrauliques et industriels.",
      expertiseDetail:
        "Cette organisation intégrée nous permet d'intervenir sur toute la chaîne de valeur — de l'étude à l'exploitation — avec le même niveau d'excellence et de rigueur.",
      learnMore: "En savoir plus",
      partnersTag: "Nos partenaires",
      partnersTitle: "Ils nous font confiance",
      partnersDescription:
        "Découvrez les partenaires qui accompagnent PIRELEM dans ses projets.",
      partnersListLabel: "Liste défilante des logos partenaires",
      ctaTitle: "Un projet de traitement",
      ctaHighlight: "des eaux ? Parlons-en.",
      ctaDescription:
        "Notre équipe d'ingénieurs analyse votre besoin et vous propose une solution technique sur mesure, de l'étude initiale à l'exploitation.",
      freeQuote: "Demander un Devis Gratuit",
    },
    aboutIntro: {
      imageAlt: "Installation industrielle PIRELEM",
      point1: "Études & Ingénierie sur mesure",
      point2: "Fourniture & Installation clés en main",
      point3: "Travaux & Génie civil",
      point4: "Mise en marche & Formation des équipes",
      point5: "Exploitation & Maintenance longue durée",
      title: "L'ingénierie de",
      title2: "l'eau au service",
      title3: "de votre industrie",
      paragraph1:
        "Depuis plus de 20 ans, PIRELEM s'impose comme un acteur de référence dans le secteur de l'ingénierie hydraulique et du traitement des eaux, au service des industriels et des collectivités.",
      paragraph2:
        "Notre approche globale garantit des solutions pérennes, performantes et conformes aux normes environnementales les plus exigeantes.",
      discover: "Découvrir notre approche",
      years: "Ans d'expertise",
    },
    stats: {
      years: "Années d'expertise",
      installations: "Installations réalisées",
      clients: "Clients industriels",
      turnkey: "Clés en main",
    },
    about: {
      tag: "Le Groupe",
      title: "Qui sommes-nous",
      strong: "L'expertise au fil de l'eau",
      intro:
        "Découvrez l'histoire, la mission et les valeurs fondamentales qui guident notre action depuis plus de deux décennies.",
      mission: "Notre Mission",
      missionTitle: "Garantir l'accès à une eau",
      missionPure: "pure, sûre",
      missionAnd: "et",
      missionSustainable: "durable",
      missionEnd: "pour les industries et les territoires.",
      missionText:
        "La ressource en eau n'a jamais été aussi stratégique et sous tension. Notre mission est d'apporter notre maîtrise technique absolue pour traiter, valoriser et distribuer chaque goutte d'eau avec la plus grande efficience. Nous transformons les contraintes environnementales de nos clients en avantages compétitifs.",
      companyDNA: "ADN de l'entreprise",
      valuesTitle: "Nos valeurs",
      valuesIntro:
        "Plus que de simples mots, ces principes dictent nos choix technologiques, nos méthodes de travail et notre relation avec nos partenaires.",
      value1Title: "Exigence & Qualité",
      value1Text:
        "Nous ne faisons aucun compromis sur la qualité de nos installations. Chaque projet est exécuté avec une rigueur absolue pour garantir une durabilité maximale.",
      value2Title: "Performance",
      value2Text:
        "L'optimisation des rendements hydrauliques et énergétiques est au cœur de nos conceptions pour maximiser la rentabilité de vos investissements.",
      value3Title: "Innovation",
      value3Text:
        "Nous intégrons les dernières technologies (membranes, IoT, automatisation SCADA) pour anticiper les défis de demain.",
      value4Title: "Éco-responsabilité",
      value4Text:
        "Le traitement de l'eau est intrinsèquement lié à la préservation de l'environnement. Nous concevons des solutions minimisant l'impact écologique.",
      value5Title: "Partenariat de confiance",
      value5Text:
        "Nous nous positionnons comme un véritable partenaire stratégique, engagé sur le long terme aux côtés de nos clients industriels.",
    },
    expertisePage: {
      tag: "Savoir-faire",
      title: "Pôles d'Expertise",
      strong: "L'excellence au service de l'eau",
      intro:
        "De l'ingénierie préliminaire jusqu'à la mise en service, nos différents pôles d'expertise couvrent l'intégralité du cycle de l'eau pour répondre aux défis de demain.",
      skills: "Compétences clés",
      quote: "En savoir plus & Demander un Devis",
    },
    expertise: {
      waste: {
        label: "Traitement des eaux usées",
        sub: "Domestiques & Industrielles",
        title: "Traitement des Eaux Usées",
        desc: "Conception et réalisation de stations d'épuration biologiques, physico-chimiques et membranaires conformes aux normes environnementales.",
        heading: "Des eaux traitées, un environnement préservé",
        intro:
          "Nous concevons et réalisons des stations d'épuration adaptées à vos effluents domestiques et industriels, dans le respect des normes de rejet en vigueur.",
        skill1: "Stations d'épuration biologiques",
        skill2: "Traitement physico-chimique",
        skill3: "Bioréacteurs à membranes",
        skill4: "Valorisation et traitement des boues",
      },
      process: {
        label: "Traitement des eaux de process",
        sub: "Traitement & Conditionnement",
        title: "Eaux de Process",
        desc: "Filtration, adoucissement et conditionnement de l'eau industrielle pour garantir la qualité exigée par vos procédés de fabrication.",
        heading: "Une eau sur mesure pour vos procédés industriels",
        intro:
          "Nous traitons et conditionnons l'eau de vos lignes de production pour garantir la qualité exigée par vos procédés de fabrication.",
        skill1: "Filtration multi-média",
        skill2: "Adoucissement",
        skill3: "Déminéralisation",
        skill4: "Conditionnement sur mesure",
      },
      pumping: {
        label: "Stations de pompage",
        sub: "Eau Potable",
        title: "Stations de Pompage",
        desc: "Ingénierie complète et clés en main pour l'adduction, le transfert et la distribution d'eau potable avec télésurveillance SCADA.",
        heading: "Transport intelligent de l'eau potable et brute",
        intro:
          "Véritables cœurs des réseaux hydrauliques, nos stations de pompage sont conçues pour acheminer l'eau avec une efficacité maximale. Nous intégrons des groupes électropompes de dernière génération couplés à des systèmes d'automatisation poussés.",
        skill1: "Dimensionnement hydraulique complet",
        skill2: "Fourniture et montage de groupes électropompes",
        skill3: "Stations de reprise et surpresseurs",
        skill4: "Armoires de commande et automatisation (SCADA)",
      },
      lifting: {
        label: "Stations de relevage",
        sub: "& de Refoulement",
        title: "Stations de Relevage",
        desc: "Réalisation de postes de relevage compacts ou enterrés pour l'évacuation des eaux usées vers les réseaux d'assainissement.",
        heading: "Évacuer les eaux usées en toute fiabilité",
        intro:
          "Nous réalisons des postes de relevage compacts ou enterrés pour acheminer les eaux usées vers les réseaux d'assainissement, même en terrain difficile.",
        skill1: "Postes de relevage compacts",
        skill2: "Postes enterrés",
        skill3: "Pompes submersibles",
        skill4: "Refoulement vers le réseau",
      },
      desalination: {
        label: "Osmose inverse & dessalement",
        sub: "Unités Sur Mesure",
        title: "Osmose Inverse & Dessalement",
        desc: "Production d'eau ultra-pure et dessalement par osmose inverse à haute pression pour l'industrie et les collectivités.",
        heading: "De l'eau ultra-pure à partir de toute ressource",
        intro:
          "Nos unités d'osmose inverse produisent une eau de haute qualité à partir d'eau de mer, d'eau saumâtre ou d'eau de forage, pour l'industrie et les collectivités.",
        skill1: "Dessalement d'eau de mer",
        skill2: "Traitement d'eau saumâtre",
        skill3: "Production d'eau ultra-pure",
        skill4: "Unités conçues sur mesure",
      },
      equipment: {
        label: "Négoce d'équipements",
        sub: "Hydrauliques & Électromécaniques",
        title: "Négoce d'Équipements",
        desc: "Fourniture de pompes, vannes, débitmètres et armoires électriques certifiés pour l'industrie de l'eau.",
        heading: "Des équipements fiables, livrés et garantis",
        intro:
          "Nous fournissons des équipements hydrauliques et électromécaniques certifiés, sélectionnés pour leur robustesse et adaptés à vos installations.",
        skill1: "Pompes et groupes électropompes",
        skill2: "Vannes et robinetterie",
        skill3: "Débitmètres et instrumentation",
        skill4: "Armoires électriques",
      },
    },
    projects: {
      tag: "Portfolio",
      title: "Nos Réalisations",
      strong: "Construire des projets innovants et durables",
      intro:
        "Découvrez nos projets phares, conçus avec une exigence absolue de qualité, d'innovation et de respect de l'environnement pour nos partenaires industriels et publics.",
      all: "Tous",
      project1: "Station d'épuration Al Barid",
      project2: "Usine de dessalement de Dakhla",
      project3: "Station de relevage Hay Riad",
      project4: "Filtration Eaux de Process Usine X",
      project5: "Pompage Eau Potable Agadir",
      project6: "Équipements Hydrauliques Tanger Med",
      category1: "Traitement des eaux usées",
      category2: "Osmose inverse & Dessalement",
      category3: "Stations de relevage",
      category4: "Traitement des eaux de process",
      category5: "Stations de pompage",
      category6: "Négoce d'équipements",
    },
    contact: {
      tag: "Nous joindre",
      title: "Contact",
      strong: "Prêt à démarrer votre projet ?",
      intro:
        "Nos experts hydrauliques sont à votre disposition pour vous accompagner de l'étude préliminaire jusqu'à la mise en service.",
      badge: "Contact & Devis",
      formTitle: "Décrivez votre Projet",
      prompt:
        "Un ingénieur spécialisé vous contactera dans les 24 heures pour analyser votre besoin et vous proposer une solution technique adaptée.",
      email: "Email",
      phone: "Téléphone / GSM",
      address: "Adresse",
      addressValue:
        "Avenue Joudar Mohamed Ben Abdellah, Hay Abrar 187-1, Moulay Rachid – Casablanca, Maroc",
      hours: "Horaires",
      hoursValue: "Lun–Ven : 09h00 – 17h30 - Samedi : Matin",
      name: "Nom complet *",
      company: "Société *",
      companyPlaceholder: "Votre Entreprise SARL",
      businessEmail: "Email professionnel *",
      emailPlaceholder: "vous@entreprise.com",
      phoneField: "Téléphone",
      phonePlaceholder: "+212 XXXXXXXXX",
      domain: "Domaine concerné",
      selectDomain: "Sélectionnez un domaine...",
      otherDomain: "Autre / Non défini",
      message: "Description du projet *",
      messagePlaceholder:
        "Décrivez votre besoin, capacités de traitement, contraintes techniques...",
      send: "Envoyer ma Demande",
      sending: "Envoi en cours...",
      response: "Réponse garantie sous 24h · Aucun engagement",
      success:
        "Merci ! Votre demande a bien été envoyée. Nous vous répondons sous 24h.",
      error: "L'envoi a échoué. Réessayez ou écrivez-nous à",
      mapTitle: "Localisation PIRELEM – Hay El Houria, Casablanca",
      findUs: "Nous trouver",
      openMap: "Ouvrir dans Google Maps",
      whatsapp: "Contacter PIRELEM sur WhatsApp",
      whatsappMessage:
        "Bonjour, je souhaite en savoir plus sur vos services.",
    },
    quote: {
      tag: "Devis gratuit",
      title: "Demander un Devis",
      strong: "Une solution technique sur mesure",
      intro:
        "Décrivez-nous votre projet de traitement des eaux ou d'ingénierie hydraulique. Nos ingénieurs étudient votre demande et vous répondent sous 24 heures, sans engagement.",
      how: "Comment ça marche",
      threeSteps: "Votre devis en 3 étapes",
      step: "Étape",
      step1Title: "Décrivez votre projet",
      step1Text:
        "Remplissez le formulaire avec les informations clés de votre besoin.",
      step2Title: "Étude technique",
      step2Text:
        "Un ingénieur analyse votre demande et vous contacte sous 24 heures.",
      step3Title: "Offre détaillée",
      step3Text:
        "Vous recevez une proposition technique et chiffrée, sans engagement.",
      quickTitle: "Besoin d'une réponse rapide ?",
      quickText: "Appelez-nous directement ou écrivez-nous.",
      simpleQuestion: "Une simple question ? Page Contact →",
      name: "Nom complet *",
      company: "Société *",
      companyPlaceholder: "Votre Entreprise SARL",
      businessEmail: "Email professionnel *",
      emailPlaceholder: "vous@entreprise.com",
      phone: "Téléphone *",
      domain: "Domaine concerné *",
      selectDomain: "Sélectionnez un domaine...",
      location: "Localisation du projet",
      locationPlaceholder: "Ville / Région",
      message: "Description du projet *",
      messagePlaceholder:
        "Décrivez votre besoin, capacités de traitement, contraintes techniques...",
      submit: "Envoyer ma demande de devis",
      response: "Réponse garantie sous 24h · Gratuit et sans engagement",
      sent: "Merci ! Votre messagerie s'ouvre pour envoyer la demande.",
    },
  },
  en: {
    meta: {
      title: "PIRELEM | Water Treatment & Hydraulic Engineering Experts",
      description:
        "PIRELEM provides wastewater treatment, reverse osmosis, pumping station, and water equipment solutions. Engineering, supply, construction, commissioning, and operation.",
    },
    header: {
      tagline: "Engineering · Construction · Water Equipment",
      group: "About",
      about: "Who we are",
      mission: "Our mission",
      values: "Our values",
      expertise: "Our Expertise",
      projects: "Projects",
      contact: "Contact",
      quote: "Request a Quote",
      menu: "Menu",
      language: "Language",
      french: "French",
      english: "English",
    },
    footer: {
      group: "About",
      expertise: "Our expertise",
      projects: "Projects",
      contact: "Contact",
      contactInfo: "Contact information",
      write: "Email us:",
      addressLine1: "Moulay rachid, Avenue Joudar Mohamed Ben Abdellah Hay abrar 187-1",
      addressLine3: "Casablanca – Morocco",
    },
    home: {
      slideLabel: "Slide",
      slideWater: "Water Treatment",
      slideIndustry: "Industrial Wastewater Treatment",
      slideDesalination: "Reverse Osmosis & Desalination",
      heroTitle: "Turnkey",
      heroHighlight: "Water",
      heroSubtitle: "Solutions",
      heroDescription:
        "PIRELEM is an expert in water engineering and treatment. For over 20 years, we have designed, supplied, installed, and operated industrial and community water solutions.",
      process: "Engineering · Supply · Construction · Commissioning · Operation",
      expertiseButton: "Our Expertise",
      quoteButton: "Request a Quote",
      scroll: "Scroll",
      expertiseHeading: "Shaping the future",
      expertiseSubheading: "with expertise and excellence",
      expertiseIntro:
        "PIRELEM draws on six complementary areas of expertise to design, deliver, and support your water and industrial projects.",
      expertiseDetail:
        "Our integrated approach lets us cover the entire value chain—from design to operation—with the same level of excellence and rigor.",
      learnMore: "Learn more",
      partnersTag: "Our partners",
      partnersTitle: "Trusted by our partners",
      partnersDescription:
        "Meet the partners who work alongside PIRELEM on its projects.",
      partnersListLabel: "Scrolling list of partner logos",
      ctaTitle: "A water treatment",
      ctaHighlight: "project? Let's talk.",
      ctaDescription:
        "Our engineering team will assess your needs and provide a tailored technical solution, from initial design through operation.",
      freeQuote: "Request a Free Quote",
    },
    aboutIntro: {
      imageAlt: "PIRELEM industrial installation",
      point1: "Tailored studies & engineering",
      point2: "Turnkey supply & installation",
      point3: "Construction & civil engineering",
      point4: "Commissioning & team training",
      point5: "Long-term operation & maintenance",
      title: "Water engineering",
      title2: "at the service of",
      title3: "your industry",
      paragraph1:
        "For over 20 years, PIRELEM has been a leading provider of water engineering and treatment solutions for industrial companies and communities.",
      paragraph2:
        "Our comprehensive approach delivers sustainable, high-performance solutions that meet the most demanding environmental standards.",
      discover: "Discover our approach",
      years: "Years of expertise",
    },
    stats: {
      years: "Years of expertise",
      installations: "Installations delivered",
      clients: "Industrial clients",
      turnkey: "Turnkey solutions",
    },
    about: {
      tag: "About us",
      title: "Who we are",
      strong: "Expertise every step of the way",
      intro:
        "Discover the history, mission, and core values that have guided our work for more than two decades.",
      mission: "Our Mission",
      missionTitle: "Ensuring access to",
      missionPure: "clean, safe",
      missionAnd: "and",
      missionSustainable: "sustainable water",
      missionEnd: "for industry and communities.",
      missionText:
        "Water has never been more strategic—or under greater pressure. Our mission is to apply our technical expertise to treat, recover, and distribute every drop as efficiently as possible. We turn our clients' environmental challenges into competitive advantages.",
      companyDNA: "Who we are",
      valuesTitle: "Our values",
      valuesIntro:
        "More than words, these principles shape our technology choices, working methods, and relationships with our partners.",
      value1Title: "Excellence & Quality",
      value1Text:
        "We never compromise on the quality of our installations. Every project is delivered with the utmost rigor to ensure maximum durability.",
      value2Title: "Performance",
      value2Text:
        "Optimizing hydraulic and energy efficiency is at the heart of our designs, helping you maximize the return on your investment.",
      value3Title: "Innovation",
      value3Text:
        "We integrate the latest technologies—including membranes, IoT, and SCADA automation—to anticipate tomorrow's challenges.",
      value4Title: "Environmental Responsibility",
      value4Text:
        "Water treatment is inseparable from environmental protection. We design solutions that minimize ecological impact.",
      value5Title: "Trusted Partnership",
      value5Text:
        "We are a strategic partner, committed to working alongside our industrial clients for the long term.",
    },
    expertisePage: {
      tag: "Our Expertise",
      title: "Our Expertise",
      strong: "Excellence in water solutions",
      intro:
        "From preliminary engineering through commissioning, our areas of expertise cover the entire water cycle to meet tomorrow's challenges.",
      skills: "Key capabilities",
      quote: "Learn More & Request a Quote",
    },
    expertise: {
      waste: {
        label: "Wastewater treatment",
        sub: "Municipal & Industrial",
        title: "Wastewater Treatment",
        desc: "Design and construction of biological, physicochemical, and membrane wastewater treatment plants that meet environmental standards.",
        heading: "Treated water, a protected environment",
        intro:
          "We design and build treatment plants tailored to municipal and industrial wastewater, meeting applicable discharge standards.",
        skill1: "Biological wastewater treatment plants",
        skill2: "Physicochemical treatment",
        skill3: "Membrane bioreactors",
        skill4: "Sludge treatment and recovery",
      },
      process: {
        label: "Process water treatment",
        sub: "Treatment & Conditioning",
        title: "Process Water",
        desc: "Filtration, softening, and conditioning of industrial water to meet the quality requirements of your manufacturing processes.",
        heading: "Water tailored to your industrial processes",
        intro:
          "We treat and condition water for your production lines to meet the quality requirements of your manufacturing processes.",
        skill1: "Multimedia filtration",
        skill2: "Water softening",
        skill3: "Demineralization",
        skill4: "Custom conditioning",
      },
      pumping: {
        label: "Pumping stations",
        sub: "Drinking Water",
        title: "Pumping Stations",
        desc: "Comprehensive turnkey engineering for drinking water intake, transfer, and distribution, with SCADA remote monitoring.",
        heading: "Smart transport of drinking and raw water",
        intro:
          "At the heart of water networks, our pumping stations move water with maximum efficiency. We integrate next-generation pump sets with advanced automation systems.",
        skill1: "Complete hydraulic design",
        skill2: "Supply and installation of pump sets",
        skill3: "Booster and transfer stations",
        skill4: "Control panels and automation (SCADA)",
      },
      lifting: {
        label: "Lift stations",
        sub: "& Pressure Mains",
        title: "Lift Stations",
        desc: "Compact or underground lift stations to convey wastewater to sewer networks.",
        heading: "Reliable wastewater conveyance",
        intro:
          "We build compact or underground lift stations to convey wastewater to sewer networks, even in challenging terrain.",
        skill1: "Compact lift stations",
        skill2: "Underground stations",
        skill3: "Submersible pumps",
        skill4: "Pumping to the network",
      },
      desalination: {
        label: "Reverse osmosis & desalination",
        sub: "Custom-Built Systems",
        title: "Reverse Osmosis & Desalination",
        desc: "High-pressure reverse osmosis for ultrapure water production and desalination for industry and communities.",
        heading: "Ultrapure water from a range of sources",
        intro:
          "Our reverse osmosis systems produce high-quality water from seawater, brackish water, or well water for industry and communities.",
        skill1: "Seawater desalination",
        skill2: "Brackish water treatment",
        skill3: "Ultrapure water production",
        skill4: "Custom-designed systems",
      },
      equipment: {
        label: "Water equipment supply",
        sub: "Hydraulic & Electromechanical",
        title: "Equipment Supply",
        desc: "Certified pumps, valves, flow meters, and electrical panels for the water industry.",
        heading: "Reliable equipment, supplied with confidence",
        intro:
          "We supply certified hydraulic and electromechanical equipment, selected for durability and suited to your installations.",
        skill1: "Pumps and pump sets",
        skill2: "Valves and fittings",
        skill3: "Flow meters and instrumentation",
        skill4: "Electrical panels",
      },
    },
    projects: {
      tag: "Portfolio",
      title: "Our Projects",
      strong: "Building innovative, sustainable projects",
      intro:
        "Explore our flagship projects, delivered with an unwavering commitment to quality, innovation, and environmental responsibility for our industrial and public-sector partners.",
      all: "All",
      project1: "Al Barid Wastewater Treatment Plant",
      project2: "Dakhla Desalination Plant",
      project3: "Hay Riad Lift Station",
      project4: "Factory X Process Water Filtration",
      project5: "Agadir Drinking Water Pumping",
      project6: "Tanger Med Water Equipment",
      category1: "Wastewater treatment",
      category2: "Reverse osmosis & desalination",
      category3: "Lift stations",
      category4: "Process water treatment",
      category5: "Pumping stations",
      category6: "Water equipment supply",
    },
    contact: {
      tag: "Get in touch",
      title: "Contact",
      strong: "Ready to start your project?",
      intro:
        "Our water engineering experts are ready to support you from preliminary design through commissioning.",
      badge: "Contact & Quotes",
      formTitle: "Tell us about your project",
      prompt:
        "A specialist engineer will contact you within 24 hours to assess your needs and recommend a suitable technical solution.",
      email: "Email",
      phone: "Phone / Mobile",
      address: "Address",
      addressValue:
        "Joudar Mohamed Ben Abdellah Avenue, Hay Abrar 187-1, Moulay Rachid – Casablanca, Morocco",
      hours: "Business hours",
      hoursValue: "Mon–Fri: 9:00 am–5:30 pm - Sat: Morning",
      name: "Full name *",
      company: "Company *",
      companyPlaceholder: "Your Company Ltd.",
      businessEmail: "Business email *",
      emailPlaceholder: "you@company.com",
      phoneField: "Phone",
      phonePlaceholder: "+212 XXXXXXXXX",
      domain: "Area of interest",
      selectDomain: "Select an area...",
      otherDomain: "Other / Not specified",
      message: "Project description *",
      messagePlaceholder:
        "Tell us about your needs, treatment capacity, and technical requirements...",
      send: "Send my Request",
      sending: "Sending...",
      response: "Response within 24 hours · No obligation",
      success:
        "Thank you! Your request has been sent. We will get back to you within 24 hours.",
      error: "Sending failed. Please try again or email us at",
      mapTitle: "PIRELEM location – Hay El Houria, Casablanca",
      findUs: "Find us",
      openMap: "Open in Google Maps",
      whatsapp: "Contact PIRELEM on WhatsApp",
      whatsappMessage: "Hello, I would like to know more about your services.",
    },
    quote: {
      tag: "Free quote",
      title: "Request a Quote",
      strong: "A tailored technical solution",
      intro:
        "Tell us about your water treatment or water engineering project. Our engineers will review your request and respond within 24 hours, with no obligation.",
      how: "How it works",
      threeSteps: "Your quote in 3 steps",
      step: "Step",
      step1Title: "Tell us about your project",
      step1Text:
        "Complete the form with the key details of your requirements.",
      step2Title: "Technical assessment",
      step2Text:
        "An engineer will review your request and contact you within 24 hours.",
      step3Title: "Detailed proposal",
      step3Text:
        "You will receive a detailed technical and cost proposal, with no obligation.",
      quickTitle: "Need a quick answer?",
      quickText: "Call or email us directly.",
      simpleQuestion: "Just have a question? Contact us →",
      name: "Full name *",
      company: "Company *",
      companyPlaceholder: "Your Company Ltd.",
      businessEmail: "Business email *",
      emailPlaceholder: "you@company.com",
      phone: "Phone *",
      domain: "Area of interest *",
      selectDomain: "Select an area...",
      location: "Project location",
      locationPlaceholder: "City / Region",
      message: "Project description *",
      messagePlaceholder:
        "Tell us about your needs, treatment capacity, and technical requirements...",
      submit: "Submit quote request",
      response: "Response within 24 hours · Free and no obligation",
      sent: "Thank you! Your email app will open to send your request.",
    },
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    () => window.localStorage.getItem("pirelem-language") === "en" ? "en" : "fr",
  );

  useEffect(() => {
    window.localStorage.setItem("pirelem-language", language);
    document.documentElement.lang = language;
    document.title = translations[language].meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", translations[language].meta.description);
    }
  }, [language]);

  const t = (key) =>
    key.split(".").reduce((value, part) => value && value[part], translations[language]) ??
    key.split(".").reduce((value, part) => value && value[part], translations.fr) ??
    key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
