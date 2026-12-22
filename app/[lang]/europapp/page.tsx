import { 
  Target, 
  Laptop, 
  Users, 
  Calendar, 
  Award, 
  ArrowRight, 
  ShieldCheck, 
  Map, 
  Globe2, 
  Compass, 
  HeartHandshake, 
  CheckCircle2, 
  Cpu, 
  BookOpen, 
  Workflow,
  Sparkles,
  Smartphone,
  Star,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

export default async function EuropappLandingPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const l = (lang === 'en' ? 'en' : (lang === 'fr' ? 'fr' : (lang === 'it' ? 'it' : 'es'))) as "es" | "en" | "fr" | "it";

  const europappUrl = "https://europapp.eu"; // Official EUROPAPP URL
  const finnovaEmail = "info@finnova.eu";

  const content = {
    es: {
      seoTitle: "FINNOVA + EUROPAPP | Talento europeo, formación e inteligencia artificial",
      seoDesc: "FINNOVA y EUROPAPP impulsan la próxima generación de talento europeo mediante formación especializada, empleabilidad, preparación para instituciones europeas e inteligencia artificial.",
      
      // Nav
      navHome: "Inicio",
      navWhat: "Qué es EUROPAPP",
      navAlliance: "Alianza",
      navSolutions: "Soluciones",
      navContact: "Contacto",
      navCta: "Acceder a EUROPAPP",

      // Hero
      heroTitle: "FINNOVA + EUROPAPP",
      heroSubtitle: "Construyendo la próxima generación de talento europeo",
      heroDesc: "Una alianza para impulsar la empleabilidad europea mediante formación especializada, preparación para instituciones europeas e inteligencia artificial.",
      heroPrimaryCta: "Acceder a EUROPAPP",
      heroSecondaryCta: "Conocer la alianza",

      // Section: El Reto
      retoTitle: "Europa necesita más talento preparado",
      retoDesc: "Miles de personas quieren desarrollar una carrera vinculada a la Unión Europea, pero la información suele estar fragmentada, la preparación especializada es limitada y los procesos de selección son cada vez más competitivos.",
      retoCards: [
        {
          title: "Interés creciente por Europa",
          desc: "Cada vez más profesionales y estudiantes aspiran a trabajar en el ámbito de las instituciones europeas por su impacto global y condiciones profesionales."
        },
        {
          title: "Información fragmentada",
          desc: "Las convocatorias, requisitos y manuales oficiales están distribuidos en decenas de plataformas, dificultando un aprendizaje ordenado."
        },
        {
          title: "Preparación especializada limitada",
          desc: "Faltan recursos actualizados que repliquen con precisión las dinámicas reales de los exigentes exámenes de la Oficina de Selección (EPSO)."
        },
        {
          title: "Necesidad de renovar talento",
          desc: "Las administraciones y entidades que gestionan proyectos europeos demandan perfiles cualificados capaces de integrarse de forma inmediata."
        }
      ],
      retoQuote: "Transformamos el interés por Europa en formación, preparación y oportunidades reales de carrera.",

      // Section: Qué es EUROPAPP
      appTitle: "Una plataforma integral para carreras europeas",
      appDesc: "EUROPAPP es una plataforma de preparación para carreras en instituciones y organismos europeos, con contenidos especializados, simulaciones, itinerarios adaptativos e inteligencia artificial aplicada al aprendizaje.",
      appCards: [
        { title: "EPSO CBT", desc: "Preparación avanzada para los exámenes psicotécnicos de razonamiento verbal, numérico y abstracto." },
        { title: "EU Knowledge", desc: "Módulos detallados sobre el funcionamiento, políticas, tratados e historia de la Unión Europea." },
        { title: "Digital Skills", desc: "Capacitación en competencias digitales clave alineadas con el marco europeo DigComp." },
        { title: "EUFTE", desc: "Simulacros y dinámicas específicas para personal temporal y contractual de la UE." },
        { title: "Simulaciones con IA", desc: "Pruebas de simulación y evaluación guiadas por algoritmos inteligentes que analizan tu rendimiento." },
        { title: "Itinerarios adaptativos", desc: "La plataforma adapta las preguntas y los planes de estudio según tus puntos fuertes y débiles." },
        { title: "Contenido multilingüe", desc: "Recursos y exámenes disponibles en múltiples idiomas oficiales para adaptarlos al formato real." }
      ],
      appBand: [
        "Formación especializada",
        "Aprendizaje flexible",
        "Feedback inteligente",
        "Actualización continua"
      ],

      // Section: Por qué
      whyTitle: "Una alianza estratégica para ampliar el impacto europeo",
      whySubtitle: "Tecnología + red institucional + experiencia europea = oportunidades reales para el talento.",
      whyAppTitle: "EUROPAPP aporta",
      whyAppItems: [
        "Tecnología propia de última generación",
        "Inteligencia artificial aplicada al aprendizaje adaptativo",
        "Contenido de preparación altamente especializado",
        "Comunidad activa de usuarios en preparación de oposiciones",
        "Producto digital de alta escalabilidad y actualización en tiempo real"
      ],
      whyFinnovaTitle: "FINNOVA aporta",
      whyFinnovaItems: [
        "Red institucional europea consolidada en Bruselas y España",
        "Amplia experiencia en gestión e implementación de proyectos europeos",
        "Canales de comercialización y alcance transnacional",
        "Sólidas relaciones con universidades y entidades públicas",
        "Capacidad contrastada de comunicación, difusión y ejecución"
      ],

      // Section: Soluciones
      solutionsTitle: "Soluciones para instituciones, profesionales y ecosistemas europeos",
      solutions: [
        {
          title: "Licencias institucionales",
          desc: "Acceso para universidades, entidades públicas, centros de formación, cámaras de comercio, oficinas de empleo y organizaciones juveniles."
        },
        {
          title: "European Careers Academy",
          desc: "Programas formativos para preparar carreras europeas e internacionales, procesos de selección, empleabilidad y desarrollo profesional."
        },
        {
          title: "Microlearning & Digital Content",
          desc: "Vídeos breves, contenidos prácticos y recursos digitales siempre disponibles para aprender de forma ágil y flexible."
        },
        {
          title: "Proyectos europeos e innovación",
          desc: "Desarrollo conjunto de iniciativas financiadas por la Unión Europea con impacto educativo, social y tecnológico."
        }
      ],

      // Section: A quién va dirigido
      targetTitle: "A quién va dirigido",
      targetCards: [
        {
          title: "Estudiantes y jóvenes profesionales",
          desc: "Para quienes quieren acceder a oportunidades europeas, traineeships (como los Blue Book), procesos de selección o carreras internacionales."
        },
        {
          title: "Universidades y centros de formación",
          desc: "Para instituciones que buscan ofrecer formación práctica, actualizada y conectada con las oportunidades reales en Europa."
        },
        {
          title: "Entidades públicas y organizaciones",
          desc: "Para organismos que quieren fortalecer capacidades, la empleabilidad y captar o retener talento europeo en sus comunidades."
        }
      ],

      // Section: Impacto
      impactTitle: "El futuro de Europa se construye hoy",
      impactDesc: "FINNOVA y EUROPAPP trabajan para crear un ecosistema europeo de formación, empleabilidad e innovación, capaz de conectar talento, instituciones y oportunidades.",
      impactStats: [
        { val: "10+", label: "Instituciones colaboradoras" },
        { val: "5.000+", label: "Usuarios capacitados" },
        { val: "500+", label: "Recursos didácticos y tests" },
        { val: "15+", label: "Países de la UE alcanzados" },
        { val: "100%", label: "Impacto sostenible y alineado con ODS" }
      ],

      // CTA
      ctaTitle: "Empieza tu preparación para las oportunidades europeas",
      ctaDesc: "Accede a la plataforma oficial de EUROPAPP y descubre las herramientas diseñadas para preparar tu carrera europea.",
      ctaPrimary: "Acceder a EUROPAPP",
      ctaSecondary: "Contactar con FINNOVA",

      // Footer
      footerTagline: "Alianza para impulsar el talento, la empleabilidad y la innovación europea.",
      footerCredits: "© 2026 Alianza FINNOVA + EUROPAPP. Todos los derechos reservados.",
      footerPrivacy: "Privacidad",
      footerCookies: "Cookies",
      footerLegal: "Aviso legal",
      footerContact: "Contacto"
    },
    en: {
      seoTitle: "FINNOVA + EUROPAPP | European Talent, Training and Artificial Intelligence",
      seoDesc: "FINNOVA and EUROPAPP drive the next generation of European talent through specialized training, employability, preparation for EU institutions, and AI.",
      
      // Nav
      navHome: "Home",
      navWhat: "What is EUROPAPP",
      navAlliance: "Alliance",
      navSolutions: "Solutions",
      navContact: "Contact",
      navCta: "Access EUROPAPP",

      // Hero
      heroTitle: "FINNOVA + EUROPAPP",
      heroSubtitle: "Building the next generation of European talent",
      heroDesc: "An alliance to boost European employability through specialized training, preparation for European institutions, and artificial intelligence.",
      heroPrimaryCta: "Access EUROPAPP",
      heroSecondaryCta: "Learn about the alliance",

      // Section: El Reto
      retoTitle: "Europe needs more prepared talent",
      retoDesc: "Thousands of people want to develop a career linked to the European Union, but information is often fragmented, specialized preparation is limited, and selection processes are increasingly competitive.",
      retoCards: [
        {
          title: "Growing interest in Europe",
          desc: "More and more professionals and students aspire to work within EU institutions due to their global impact and professional conditions."
        },
        {
          title: "Fragmented information",
          desc: "Official calls, requirements, and manuals are spread across dozens of platforms, making structured learning difficult."
        },
        {
          title: "Limited specialized prep",
          desc: "Updated resources that accurately replicate the real dynamics of demanding selection tests (EPSO) are scarce."
        },
        {
          title: "Need for institutional renewal",
          desc: "Administrations and entities managing European projects demand qualified profiles capable of immediate integration."
        }
      ],
      retoQuote: "We transform interest in Europe into training, preparation, and real career opportunities.",

      // Section: Qué es EUROPAPP
      appTitle: "A comprehensive platform for European careers",
      appDesc: "EUROPAPP is a preparation platform for careers in European institutions and bodies, featuring specialized content, simulations, adaptive pathways, and AI-powered learning.",
      appCards: [
        { title: "EPSO CBT", desc: "Advanced prep for psychometric tests in verbal, numerical, and abstract reasoning." },
        { title: "EU Knowledge", desc: "Detailed modules on the functioning, policies, treaties, and history of the European Union." },
        { title: "Digital Skills", desc: "Training in key digital competencies aligned with the European DigComp framework." },
        { title: "EUFTE", desc: "Specific simulations and drills for temporary and contract staff of the EU." },
        { title: "AI Simulations", desc: "Simulation tests and assessments guided by smart algorithms analyzing your performance." },
        { title: "Adaptive Pathways", desc: "The platform adapts questions and study plans based on your strengths and weaknesses." },
        { title: "Multilingual Content", desc: "Resources and exams available in multiple official languages to adapt to the real format." }
      ],
      appBand: [
        "Specialized training",
        "Flexible learning",
        "Smart feedback",
        "Continuous updates"
      ],

      // Section: Por qué
      whyTitle: "A strategic alliance to expand European impact",
      whySubtitle: "Technology + institutional network + European experience = real opportunities for talent.",
      whyAppTitle: "EUROPAPP brings",
      whyAppItems: [
        "State-of-the-art proprietary technology",
        "Artificial intelligence applied to adaptive learning",
        "Highly specialized preparation content",
        "Active community of users preparing for civil service exams",
        "Highly scalable digital product updated in real-time"
      ],
      whyFinnovaTitle: "FINNOVA brings",
      whyFinnovaItems: [
        "Consolidated European institutional network in Brussels and Spain",
        "Extensive experience in managing and implementing European projects",
        "Transnational marketing channels and reach",
        "Solid relationships with universities and public entities",
        "Proven capacity for communication, dissemination, and execution"
      ],

      // Section: Soluciones
      solutionsTitle: "Solutions for institutions, professionals and European ecosystems",
      solutions: [
        {
          title: "Institutional Licenses",
          desc: "Access for universities, public entities, training centers, chambers of commerce, employment offices, and youth organizations."
        },
        {
          title: "European Careers Academy",
          desc: "Training programs to prepare for European and international careers, selection processes, employability, and professional development."
        },
        {
          title: "Microlearning & Digital Content",
          desc: "Short videos, practical content, and digital resources always available for agile and flexible learning."
        },
        {
          title: "European Projects & Innovation",
          desc: "Joint development of initiatives funded by the European Union with educational, social, and technological impact."
        }
      ],

      // Section: A quién va dirigido
      targetTitle: "Who is it for",
      targetCards: [
        {
          title: "Students and young professionals",
          desc: "For those wanting to access European opportunities, traineeships (such as the Blue Book), selection processes, or international careers."
        },
        {
          title: "Universities and training centers",
          desc: "For institutions looking to offer practical, updated training connected with real opportunities in Europe."
        },
        {
          title: "Public entities and organizations",
          desc: "For organizations wanting to strengthen capacities, employability, and capture or retain European talent in their communities."
        }
      ],

      // Section: Impacto
      impactTitle: "The future of Europe is built today",
      impactDesc: "FINNOVA and EUROPAPP work to create a European ecosystem for training, employability, and innovation, connecting talent, institutions, and opportunities.",
      impactStats: [
        { val: "10+", label: "Collaborating institutions" },
        { val: "5,000+", label: "Trained users" },
        { val: "500+", label: "Learning resources & tests" },
        { val: "15+", label: "EU countries reached" },
        { val: "100%", label: "Sustainable impact aligned with SDGs" }
      ],

      // CTA
      ctaTitle: "Start your preparation for European opportunities",
      ctaDesc: "Access the official EUROPAPP platform and discover the tools designed to prepare your European career.",
      ctaPrimary: "Access EUROPAPP",
      ctaSecondary: "Contact FINNOVA",

      // Footer
      footerTagline: "Alliance to boost European talent, employability, and innovation.",
      footerCredits: "© 2026 FINNOVA + EUROPAPP Alliance. All rights reserved.",
      footerPrivacy: "Privacy",
      footerCookies: "Cookies",
      footerLegal: "Legal notice",
      footerContact: "Contact"
    },
fr: {
      seoTitle: "FINNOVA + EUROPAPP | Talent européen, formation et intelligence artificielle",
      seoDesc: "FINNOVA et EUROPAPP propulsent la prochaine génération de talents européens grâce à des formations spécialisées, l'employabilité, la préparation aux institutions européennes et l'intelligence artificielle.",
      navHome: "Accueil",
      navWhat: "Qu'est-ce qu'EUROPAPP",
      navAlliance: "Alliance",
      navSolutions: "Solutions",
      navContact: "Contact",
      navCta: "Accéder à EUROPAPP",
      heroTitle: "FINNOVA + EUROPAPP",
      heroSubtitle: "Bâtir la prochaine génération de talents européens",
      heroDesc: "Une alliance pour stimuler l'employabilité européenne grâce à des formations spécialisées, la préparation aux institutions européennes et l'intelligence artificielle.",
      heroPrimaryCta: "Accéder à EUROPAPP",
      heroSecondaryCta: "Découvrir l'alliance",
      retoTitle: "L'Europe a besoin de plus de talents préparés",
      retoDesc: "Des milliers de personnes souhaitent développer une carrière liée à l'Union européenne, mais les informations sont souvent fragmentées, la préparation spécialisée est limitée et les processus de sélection sont de plus en plus compétitifs.",
      retoCards: [
        { title: "Intérêt croissant pour l'Europe", desc: "De plus en plus de professionnels et d'étudiants aspirent à travailler au sein des institutions européennes pour leur impact mondial et leurs conditions professionnelles." },
        { title: "Informations fragmentées", desc: "Les appels, les exigences et les manuels officiels sont répartis sur des dizaines de plateformes, ce qui complique un apprentissage ordonné." },
        { title: "Préparation spécialisée limitée", desc: "Il y a un manque de ressources actualisées qui reproduisent avec précision la dynamique réelle des examens exigeants de l'Office de sélection (EPSO)." },
        { title: "Besoin de renouveler les talents", desc: "Les administrations et les entités qui gèrent des projets européens exigent des profils qualifiés capables de s'intégrer immédiatement." }
      ],
      retoQuote: "Nous transformons l'intérêt pour l'Europe en formation, en préparation et en opportunités de carrière réelles.",
      appTitle: "Une plateforme complète pour les carrières européennes",
      appDesc: "EUROPAPP est une plateforme de préparation aux carrières dans les institutions et organismes européens, avec des contenus spécialisés, des simulations, des parcours adaptatifs et de l'intelligence artificielle appliquée à l'apprentissage.",
      appCards: [
        { title: "EPSO CBT", desc: "Préparation avancée aux examens psychotechniques de raisonnement verbal, numérique et abstrait." },
        { title: "Connaissances de l'UE", desc: "Modules détaillés sur le fonctionnement, les politiques, les traités et l'histoire de l'Union européenne." },
        { title: "Compétences numériques", desc: "Formation aux compétences numériques clés alignées sur le cadre européen DigComp." },
        { title: "EUFTE", desc: "Simulations et dynamiques spécifiques pour les agents temporaires et contractuels de l'UE." },
        { title: "Simulations avec l'IA", desc: "Tests de simulation et d'évaluation guidés par des algorithmes intelligents qui analysent vos performances." },
        { title: "Parcours adaptatifs", desc: "La plateforme adapte les questions et les plans d'études en fonction de vos points forts et de vos faiblesses." },
        { title: "Contenu multilingue", desc: "Ressources et examens disponibles dans plusieurs langues officielles pour s'adapter au format réel." }
      ],
      appBand: [
        "Formation spécialisée",
        "Apprentissage flexible",
        "Feedback intelligent",
        "Mise à jour continue"
      ],
      whyTitle: "Une alliance stratégique pour amplifier l'impact européen",
      whySubtitle: "Technologie + réseau institutionnel + expérience royale = opportunités réelles pour les talents.",
      whyAppTitle: "EUROPAPP apporte",
      whyAppItems: [
        "Technologie propriétaire de pointe",
        "Intelligence artificielle appliquée à l'apprentissage adaptatif",
        "Contenu de préparation hautement spécialisé",
        "Communauté active d'utilisateurs préparant les concours",
        "Produit numérique hautement évolutif et mis à jour en temps réel"
      ],
      whyFinnovaTitle: "FINNOVA apporte",
      whyFinnovaItems: [
        "Réseau institutionnel européen consolidé à Bruxelles et en Espagne",
        "Vaste expérience dans la gestion et la mise en œuvre de projets européens",
        "Canaux de commercialisation et portée transnationale",
        "Relations solides avec les universités et les entités publiques",
        "Capacité avérée de communication, de diffusion et d'exécution"
      ],
      solutionsTitle: "Solutions pour les institutions, les professionnels et les écosystèmes européens",
      solutions: [
        { title: "Licences institutionnelles", desc: "Accès pour les universités, les entités publiques, les centres de formation, les chambres de commerce, les bureaux de l'emploi et les organisations de jeunesse." },
        { title: "European Careers Academy", desc: "Programmes de formation pour préparer les carrières européennes et internationales, les processus de sélection, l'employabilité et le développement professionnel." },
        { title: "Microlearning & Contenu Numérique", desc: "Courtes vidéos, contenus pratiques et ressources numériques toujours disponibles pour apprendre de manière agile et flexible." },
        { title: "Projets européens et innovation", desc: "Développement conjoint d'initiatives financées par l'Union européenne ayant un impact éducatif, social et technologique." }
      ],
      targetTitle: "À qui s'adresse le projet",
      targetCards: [
        { title: "Étudiants et jeunes professionnels", desc: "Pour ceux qui souhaitent accéder à des opportunités européennes, des stages (tels que les Blue Book), des processus de sélection ou des carrières internationales." },
        { title: "Universités et centres de formation", desc: "Pour les institutions qui cherchent à offrir une formation pratique, actualisée et connectée aux opportunités réelles en Europe." },
        { title: "Entités publiques et organisations", desc: "Pour les organismes qui souhaitent renforcer les compétences, l'employabilité et attirer ou retenir les talents européens dans leurs communautés." }
      ],
      impactTitle: "L'avenir de l'Europe se construit aujourd'hui",
      impactDesc: "FINNOVA et EUROPAPP travaillent à la création d'un écosystème européen de formation, d'employabilité et d'innovation, capable de connecter les talents, les institutions et les opportunités.",
      impactStats: [
        { val: "10+", label: "Institutions partenaires" },
        { val: "5 000+", label: "Utilisateurs formés" },
        { val: "500+", label: "Ressources pédagogiques et tests" },
        { val: "15+", label: "Pays de l'UE atteints" },
        { val: "100%", label: "Impact durable et aligné sur les ODD" }
      ],
      ctaTitle: "Commencez votre préparation aux opportunités européennes",
      ctaDesc: "Accédez à la plateforme officielle d'EUROPAPP et découvrez les outils conçus pour préparer votre carrière européenne.",
      ctaPrimary: "Accéder à EUROPAPP",
      ctaSecondary: "Contacter FINNOVA",
      footerTagline: "Alliance pour promouvoir le talent, l'employabilité et l'innovation européenne.",
      footerCredits: "© 2026 Alliance FINNOVA + EUROPAPP. Tous droits réservés.",
      footerPrivacy: "Confidentialité",
      footerCookies: "Cookies",
      footerLegal: "Mentions légales",
      footerContact: "Contact"
    },
it: {
      seoTitle: "FINNOVA + EUROPAPP | Talento europeo, formazione e intelligenza artificiale",
      seoDesc: "FINNOVA e EUROPAPP promuovono la prossima generazione di talenti europei attraverso formazione specializzata, occupabilità, preparazione per le istituzioni europee e intelligenza artificiale.",
      navHome: "Inizio",
      navWhat: "Cos'è EUROPAPP",
      navAlliance: "Alleanza",
      navSolutions: "Soluzioni",
      navContact: "Contatto",
      navCta: "Accedi a EUROPAPP",
      heroTitle: "FINNOVA + EUROPAPP",
      heroSubtitle: "Costruire la prossima generazione di talenti europei",
      heroDesc: "Un'alleanza per promuovere l'occupabilità europea attraverso formazione specializzata, preparazione per le istituzioni europee e intelligenza artificiale.",
      heroPrimaryCta: "Accedi a EUROPAPP",
      heroSecondaryCta: "Scopri l'alleanza",
      retoTitle: "L'Europa ha bisogno di più talento preparato",
      retoDesc: "Migliaia di persone vogliono intraprendere una carriera legata all'Unione Europea, ma le informazioni sono spesso frammentate, la preparazione specializzata è limitata e i processi di selezione sono sempre più competitivi.",
      retoCards: [
        { title: "Crescente interesse per l'Europa", desc: "Sempre più professionisti e studenti aspirano a lavorare nell'ambito delle istituzioni europee per il loro impatto globale e le condizioni professionali." },
        { title: "Informazioni frammentate", desc: "I bandi, i requisiti e i manuali ufficiali sono distribuiti su dozzine di piattaforme, rendendo difficile un apprendimento ordinato." },
        { title: "Preparazione specializzata limitata", desc: "Mancano risorse aggiornate che replichino fedelmente le dinamiche reali degli esigenti esami dell'Ufficio di selezione (EPSO)." },
        { title: "Necessità di rinnovare il talento", desc: "Le amministrazioni e gli enti che gestiscono progetti europei richiedono profili qualificati in grado di integrarsi immediatamente." }
      ],
      retoQuote: "Trasformiamo l'interesse per l'Europa in formazione, preparazione e reali opportunità di carriera.",
      appTitle: "Una piattaforma completa per le carriere europee",
      appDesc: "EUROPAPP è una piattaforma di preparazione per carriere nelle istituzioni e negli organismi europei, con contenuti specializzati, simulazioni, percorsi adattivi e intelligenza artificiale applicata all'apprendimento.",
      appCards: [
        { title: "EPSO CBT", desc: "Preparazione avanzata per i test psicoattitudinali di ragionamento verbale, numerico e astratto." },
        { title: "Conoscenza dell'UE", desc: "Moduli dettagliati sul funzionamento, le politiche, i trattati e la storia dell'Unione Europea." },
        { title: "Competenze digitali", desc: "Formazione sulle competenze digitali chiave allineate al quadro europeo DigComp." },
        { title: "EUFTE", desc: "Simulazioni e dinamiche specifiche per il personale temporaneo e contrattuale dell'UE." },
        { title: "Simulazioni con IA", desc: "Test di simulazione e valutazione guidati da algoritmi intelligenti che analizzano le tue prestazioni." },
        { title: "Percorsi adattivi", desc: "La piattaforma adatta le domande e i piani di studio in base ai tuoi punti di forza e di debolezza." },
        { title: "Contenuto multilingue", desc: "Risorse ed esami disponibili in più lingue ufficiali per adattarsi al formato reale." }
      ],
      appBand: [
        "Formazione specializzata",
        "Apprendimento flessibile",
        "Feedback intelligente",
        "Aggiornamento continuo"
      ],
      whyTitle: "Un'alleanza strategica per ampliare l'impatto europeo",
      whySubtitle: "Tecnologia + rete istituzionale + esperienza europea = reali opportunità per il talento.",
      whyAppTitle: "EUROPAPP offre",
      whyAppItems: [
        "Tecnologia proprietaria di ultima generazione",
        "Intelligenza artificiale applicata all'apprendimento adattativo",
        "Contenuto di preparazione altamente specializzato",
        "Comunità attiva di utenti in preparazione dei concorsi",
        "Prodotto digitale ad alta scalabilità e aggiornato in tempo reale"
      ],
      whyFinnovaTitle: "FINNOVA offre",
      whyFinnovaItems: [
        "Rete istituzionale europea consolidata a Bruxelles e in Spagna",
        "Ampia esperienza nella gestione e attuazione di progetti europei",
        "Canali di commercializzazione e portata transnazionale",
        "Solide relazioni con università ed enti pubblici",
        "Comprovata capacità di comunicazione, diffusione ed esecuzione"
      ],
      solutionsTitle: "Soluzioni per istituzioni, professionisti ed ecosistemi europei",
      solutions: [
        { title: "Licenze istituzionali", desc: "Accesso per università, enti pubblici, centri di formazione, camere di commercio, uffici di collocamento e organizzazioni giovanili." },
        { title: "European Careers Academy", desc: "Programmi formativi per preparare carriere europee e internazionali, processi di selezione, occupabilità e sviluppo professionale." },
        { title: "Microlearning & Contenuti Digitali", desc: "Brevi video, contenuti pratici e risorse digitali sempre disponibili per apprendere in modo agile e flessibile." },
        { title: "Progetti europei e innovazione", desc: "Sviluppo congiunto di iniziative finanziate dall'Unione Europea con impatto educativo, sociale e tecnologico." }
      ],
      targetTitle: "A chi si rivolge",
      targetCards: [
        { title: "Studenti e giovani professionisti", desc: "Per chi vuole accedere a opportunità europee, tirocini (come i Blue Book), processi di selezione o carriere internazionali." },
        { title: "Università e centri di formazione", desc: "Per le istituzioni che cercano di offrire una formazione pratica, aggiornata e connessa con le reali opportunità in Europa." },
        { title: "Enti pubblici e organizzazioni", desc: "Per gli organismi che vogliono rafforzare le capacità, l'occupabilità e attrarre o trattenere il talento europeo nelle loro comunità." }
      ],
      impactTitle: "Il futuro dell'Europa si costruisce oggi",
      impactDesc: "FINNOVA e EUROPAPP lavorano per creare un ecosistema europeo di formazione, occupabilità e innovazione, in grado di connettere talenti, istituzioni e opportunità.",
      impactStats: [
        { val: "10+", label: "Istituzioni partner" },
        { val: "5.000+", label: "Utenti formati" },
        { val: "500+", label: "Risorse didattiche e test" },
        { val: "15+", label: "Paesi dell'UE raggiunti" },
        { val: "100%", label: "Impatto sostenibile e allineato con gli OSS" }
      ],
      ctaTitle: "Inizia la tua preparazione per le opportunità europee",
      ctaDesc: "Accedi alla piattaforma ufficiale di EUROPAPP e scopri gli strumenti progettati per preparare la tua carriera europea.",
      ctaPrimary: "Accedi a EUROPAPP",
      ctaSecondary: "Contatta FINNOVA",
      footerTagline: "Alleanza per promuovere il talento, l'occupabilità e l'innovazione europea.",
      footerCredits: "© 2026 Alleanza FINNOVA + EUROPAPP. Tutti i diritti riservati.",
      footerPrivacy: "Privacy",
      footerCookies: "Cookie",
      footerLegal: "Note legali",
      footerContact: "Contatto"
    },
};

  const t = content[l];

  return (
    <div className='min-h-screen bg-background font-sans text-foreground selection:bg-accent/30'>
      
      {/* Dynamic Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-b border-border/40 shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={`/${l}`} className="shrink-0">
              <img 
                src="/assets/finnova-logo.png" 
                alt="Finnova Foundation" 
                className="h-9 w-auto"
              />
            </a>
            <div className="h-6 w-px bg-border/80 hidden sm:block" />
            <a href={europappUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 flex items-center gap-2">
              <img 
                src="/assets/europapp/logo.png" 
                alt="Europapp Logo" 
                className="h-10 w-auto"
              />
            </a>
          </div>

          <nav className="hidden lg:block">
            <ul className="flex items-center gap-6">
              <li>
                <a href="#inicio" className="text-sm font-medium text-muted-foreground hover:text-primary transition duration-200">
                  {t.navHome}
                </a>
              </li>
              <li>
                <a href="#que-es" className="text-sm font-medium text-muted-foreground hover:text-primary transition duration-200">
                  {t.navWhat}
                </a>
              </li>
              <li>
                <a href="#alianza" className="text-sm font-medium text-muted-foreground hover:text-primary transition duration-200">
                  {t.navAlliance}
                </a>
              </li>
              <li>
                <a href="#soluciones" className="text-sm font-medium text-muted-foreground hover:text-primary transition duration-200">
                  {t.navSolutions}
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-sm font-medium text-muted-foreground hover:text-primary transition duration-200">
                  {t.navContact}
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            {/* Language switch */}
            <a 
              href={l === 'es' ? `/en/europapp` : `/es/europapp`}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-accent transition duration-200 flex items-center gap-1"
            >
              <Globe2 className="w-3.5 h-3.5" />
              {l === 'es' ? 'EN' : 'ES'}
            </a>
            
            <a 
              href={europappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:inline-flex px-5 py-2 bg-[#003399] hover:bg-[#003399]/90 text-white font-semibold text-sm rounded-lg shadow-md hover:shadow-lg transition duration-200 items-center gap-1.5"
            >
              {t.navCta} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-36 pb-24 bg-section-gradient relative overflow-hidden">
        {/* Subtle Europe Map Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/4/44/Europe_geographical_map.svg')] bg-cover bg-center" />
        {/* EU Stars Graphic Detail */}
        <div className="absolute top-20 left-10 w-24 h-24 text-accent/15 opacity-60">
          <Star className="w-full h-full animate-pulse" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#003399]/8 border border-[#003399]/15 text-[#003399] font-bold text-xs uppercase rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                {t.heroTitle}
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#091A3E] leading-[1.1] tracking-tight">
                {t.heroSubtitle}
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                {t.heroDesc}
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <a 
                  href={europappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-[#003399] hover:bg-[#003399]/90 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition duration-200 flex items-center gap-2"
                >
                  {t.heroPrimaryCta} <ArrowRight className="w-4 h-4" />
                </a>
                <a 
                  href="#reto" 
                  className="px-6 py-3.5 bg-card hover:bg-card/85 text-[#091A3E] border border-border font-bold rounded-xl transition duration-200"
                >
                  {t.heroSecondaryCta}
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md aspect-[4/3] rounded-3xl bg-card border border-border/40 shadow-2xl p-6 relative overflow-hidden flex flex-col justify-between hover:shadow-card-hover hover:scale-[1.01] transition duration-500">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#003399]/5 to-transparent pointer-events-none" />
                
                {/* Simulated Platform Preview UI */}
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#00E5FF]/20 flex items-center justify-center">
                      <Cpu className="w-2 h-2 text-[#00E5FF]" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#003399]">{l === 'es' ? 'PREPARACIÓN INTELIGENTE' : 'SMART PREPARATION'}</span>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
                </div>
                
                <div className="flex-1 flex flex-col justify-center py-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#003399]/5 flex items-center justify-center mx-auto mb-4 border border-[#003399]/10">
                    <Laptop className="w-8 h-8 text-[#003399]" />
                  </div>
                  <h3 className="font-bold text-foreground text-lg mb-1">{l === 'es' ? 'Simulaciones EPSO con IA' : 'AI-Powered EPSO Simulations'}</h3>
                  <p className="text-muted-foreground text-xs">{l === 'es' ? 'Practica exámenes adaptativos con corrección en tiempo real.' : 'Practice adaptive exams with real-time feedback.'}</p>
                </div>
                
                <div className="flex items-center justify-center gap-2 border-t border-border pt-4 text-xs font-semibold text-[#003399]">
                  <span>{l === 'es' ? 'Impulsado por IA de Europapp' : 'Powered by Europapp AI'}</span>
                  <Sparkles className="w-3.5 h-3.5 text-accent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* El Reto Section */}
      <section id="reto" className="py-24 bg-background scroll-margin-top-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16 max-w-2xl mx-auto space-y-4">
            <div className="h-1 w-12 bg-accent mx-auto rounded-full" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#091A3E]">{t.retoTitle}</h2>
            <p className="text-muted-foreground leading-relaxed">{t.retoDesc}</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.retoCards.map((card, i) => (
              <div key={i} className="bg-card border border-border/40 rounded-2xl p-6 hover:shadow-card-hover hover:-translate-y-0.5 transition duration-300 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="w-9 h-9 rounded-xl bg-accent/10 text-accent font-black flex items-center justify-center text-sm">
                    0{i+1}
                  </div>
                  <h3 className="font-extrabold text-[#091A3E] text-base leading-snug">{card.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-card border border-border/40 rounded-3xl p-8 text-center max-w-3xl mx-auto shadow-md relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-2.5 bg-accent" />
            <p className="text-lg md:text-xl font-bold text-[#091A3E] leading-relaxed italic">
              &ldquo;{t.retoQuote}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Qué es EUROPAPP Section */}
      <section id="que-es" className="py-24 bg-section-gradient border-y border-border/30 scroll-margin-top-20 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#00E5FF]/8 border border-[#00E5FF]/20 text-[#008ba3] font-bold text-xs uppercase rounded-full">
              <Smartphone className="w-3.5 h-3.5" />
              {l === 'es' ? 'La Plataforma' : 'The Platform'}
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#091A3E]">{t.appTitle}</h2>
            <p className="text-muted-foreground leading-relaxed">{t.appDesc}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.appCards.map((card, i) => (
              <div key={i} className="bg-card border border-border/40 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between h-full hover:border-[#003399]/20 transition duration-300">
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-[#003399]/5 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#003399]" />
                  </div>
                  <h3 className="font-extrabold text-[#091A3E] text-base leading-snug">{card.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Band */}
          <div className="mt-16 border-t border-border/40 pt-10">
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-center">
              {t.appBand.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-semibold text-[#091A3E]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Alianza Section */}
      <section id="alianza" className="py-24 bg-background scroll-margin-top-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16 max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#091A3E]">{t.whyTitle}</h2>
            <div className="h-1 w-12 bg-accent mx-auto rounded-full" />
            <p className="text-muted-foreground leading-relaxed">{t.whySubtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Columna 1: Europapp */}
            <div className="bg-card border border-border/40 rounded-3xl p-8 space-y-6 relative overflow-hidden hover:shadow-card-hover transition duration-300">
              <div className="absolute top-4 right-4 text-xs font-bold text-accent uppercase tracking-wider bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full">EdTech</div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#003399]/5 flex items-center justify-center">
                  <Laptop className="w-5 h-5 text-[#003399]" />
                </div>
                <h3 className="text-xl font-bold text-[#091A3E]">{t.whyAppTitle}</h3>
              </div>
              <ul className="space-y-3.5">
                {t.whyAppItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00E5FF] mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna 2: Finnova */}
            <div className="bg-card border border-border/40 rounded-3xl p-8 space-y-6 relative overflow-hidden hover:shadow-card-hover transition duration-300">
              <div className="absolute top-4 right-4 text-xs font-bold text-[#003399] uppercase tracking-wider bg-[#003399]/10 border border-[#003399]/20 px-2 py-0.5 rounded-full">Institution</div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#003399]/5 flex items-center justify-center">
                  <Globe2 className="w-5 h-5 text-[#003399]" />
                </div>
                <h3 className="text-xl font-bold text-[#091A3E]">{t.whyFinnovaTitle}</h3>
              </div>
              <ul className="space-y-3.5">
                {t.whyFinnovaItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Soluciones Section */}
      <section id="soluciones" className="py-24 bg-section-gradient border-t border-border/30 scroll-margin-top-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16 max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#091A3E]">{t.solutionsTitle}</h2>
            <div className="h-1 w-12 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {t.solutions.map((sol, i) => (
              <div key={i} className="bg-card border border-border/40 rounded-3xl p-8 flex gap-5 hover:shadow-card-hover transition duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#003399]/5 flex items-center justify-center shrink-0">
                  {i === 0 && <Workflow className="w-6 h-6 text-[#003399]" />}
                  {i === 1 && <Award className="w-6 h-6 text-[#003399]" />}
                  {i === 2 && <BookOpen className="w-6 h-6 text-[#003399]" />}
                  {i === 3 && <Cpu className="w-6 h-6 text-[#003399]" />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#091A3E] mb-2">{sol.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{sol.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A quién va dirigido Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16 max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#091A3E]">{t.targetTitle}</h2>
            <div className="h-1 w-12 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {t.targetCards.map((card, i) => (
              <div key={i} className="bg-card border border-border/40 rounded-3xl p-8 hover:-translate-y-1 transition duration-300 flex flex-col justify-between h-full shadow-sm hover:shadow-md">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-[#008ba3]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#091A3E] leading-snug">{card.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impacto y Visión Section */}
      <section className="py-24 bg-section-gradient border-y border-border/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#091A3E]">{t.impactTitle}</h2>
              <div className="h-1 w-12 bg-accent rounded-full" />
              <p className="text-muted-foreground leading-relaxed">{t.impactDesc}</p>
            </div>
            
            <div className="bg-card border border-border/40 rounded-3xl p-8 space-y-6 shadow-sm">
              {t.impactStats.map((stat, i) => (
                <div key={i} className="flex items-center gap-4 border-b border-border/40 last:border-0 pb-4 last:pb-0">
                  <span className="text-3xl font-black text-[#003399] tracking-tight shrink-0">{stat.val}</span>
                  <span className="text-sm font-medium text-muted-foreground leading-snug">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section id="contacto" className="py-24 bg-background scroll-margin-top-20">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-black text-[#091A3E] leading-tight">
            {t.ctaTitle}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {t.ctaDesc}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a 
              href={europappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#003399] hover:bg-[#003399]/90 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition duration-200 flex items-center gap-2"
            >
              {t.ctaPrimary} <ExternalLink className="w-4 h-4" />
            </a>
            <a 
              href={`mailto:${finnovaEmail}`}
              className="px-8 py-4 bg-card hover:bg-card/85 text-[#091A3E] border border-border font-bold rounded-xl transition duration-200 flex items-center gap-2"
            >
              {t.ctaSecondary} <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border/50 py-16">
        <div className="container mx-auto px-4 max-w-6xl space-y-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-border pb-10">
            <div className="flex items-center gap-4">
              <img src="/assets/finnova-logo.png" alt="Finnova Foundation" className="h-8 w-auto" />
              <div className="h-5 w-px bg-border/80" />
              <img src="/assets/europapp/logo.png" alt="Europapp Logo" className="h-9 w-auto" />
            </div>
            <p className="text-sm font-medium text-muted-foreground max-w-xs text-center md:text-right">
              {t.footerTagline}
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-muted-foreground">
            <p>{t.footerCredits}</p>
            <div className="flex items-center gap-6">
              <a href={`/${l}/privacidad`} className="hover:text-primary transition duration-150">{t.footerPrivacy}</a>
              <a href="#" className="hover:text-primary transition duration-150">{t.footerCookies}</a>
              <a href={`/${l}/privacidad`} className="hover:text-primary transition duration-150">{t.footerLegal}</a>
              <a href={`mailto:${finnovaEmail}`} className="hover:text-primary transition duration-150">{t.footerContact}</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
