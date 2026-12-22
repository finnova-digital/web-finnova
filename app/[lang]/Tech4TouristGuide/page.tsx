import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getDict, type Lang } from '@/lib/i18n';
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
  DollarSign, 
  BookOpen, 
  Workflow 
} from 'lucide-react';

export default async function Tech4TouristGuidePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const l = (lang === 'en' ? 'en' : (lang === 'fr' ? 'fr' : (lang === 'it' ? 'it' : 'es'))) as Lang;

  const content = {
    es: {
      badge: "Proyecto Erasmus+ (KA210-ADU)",
      title: "Tech4TouristGuide",
      titleGradient: "Turismo Sostenible y Nuevas Tecnologías",
      subtitle: "Educación para personas adultas en las nuevas tecnologías aplicadas al turismo sostenible y de experiencia para su integración social y su empleabilidad como guías.",
      buttonMore: "Explorar Objetivos",
      buttonConsortium: "Ver el Consorcio",
      
      // Stats
      stats: [
        { val: "60.000 €", label: "Presupuesto Total (Erasmus+)" },
        { val: "18 Meses", label: "Duración del Proyecto" },
        { val: "6 Socios", label: "Entidades Participantes" },
        { val: "14+", label: "Adultos Formados en el Piloto" }
      ],

      // Section 1: Objectives
      objectivesTitle: "Objetivos del Proyecto",
      objectivesDesc: "Desarrollamos competencias para la inserción laboral y el autoempleo en el turismo experiencial.",
      objectives: [
        {
          icon: Compass,
          title: "Capacitación de Guías Autónomos",
          desc: "Capacitar a personas adultas en riesgo de exclusión para trabajar como guías independientes ('freelance') en free-tours, diseñando rutas de gran valor patrimonial europeo civil y religioso."
        },
        {
          icon: Laptop,
          title: "Competencias Tecnológicas y Digitales",
          desc: "Educar a los participantes en el manejo de nuevas tecnologías, aplicaciones móviles (APPs) y Marketplaces digitales aplicados al sector del turismo, el patrimonio y la cultura europea."
        },
        {
          icon: Target,
          title: "Integración Social y Autoestima",
          desc: "Proporcionar un aprendizaje práctico y experimental que fomente la autoestima, el desarrollo de habilidades sociales y la concienciación sobre los valores y la ciudadanía europea."
        }
      ],

      // Section 2: Target groups
      targetsTitle: "Colectivos Destinatarios",
      targetsSubtitle: "¿A quién va dirigido el proyecto?",
      targetsDesc: "Trabajamos activamente con colectivos vulnerables que se enfrentan diariamente a barreras adicionales para acceder a la educación y al empleo formal:",
      targets: [
        { title: "Reclusos en 3º grado penitenciario", desc: "Personas en régimen abierto o en fase final de condena que buscan una reintegración efectiva a través del autoempleo." },
        { title: "Inmigrantes y refugiados adultos", desc: "Colectivos que necesitan mejorar sus conocimientos lingüísticos y encontrar orientación para lograr plena autonomía." },
        { title: "Parados de larga duración (+35)", desc: "Personas desempleadas de forma prolongada que necesitan re-capacitación técnica y habilidades de emprendimiento." },
        { title: "Asistentes Operativos de baja alfabetización", desc: "Trabajadores municipales mayores de 40 años que se incorporan a las Unidades de Turismo locales." }
      ],

      // Section 3: Work plan / Activities
      activitiesTitle: "Plan de Trabajo",
      activitiesSubtitle: "Fases y actividades del proyecto",
      activities: [
        {
          num: "01",
          title: "Selección e Instructorado",
          period: "M1 - M6 (Oct 2024 - Mar 2025)",
          desc: "Selección del equipo de profesores y captación de los participantes adultos que recibirán la formación en cada territorio."
        },
        {
          num: "02",
          title: "Itinerarios y Plataforma Online",
          period: "M1 - M18 (Oct 2024 - Mar 2026)",
          desc: "Diseño de las rutas turísticas piloto (Sevilla, Coimbra y Módena) y desarrollo del aplicativo móvil y del Marketplace interactivo."
        },
        {
          num: "03",
          title: "Material Educativo y Plan Piloto",
          period: "M1 - M18 (Oct 2024 - Mar 2026)",
          desc: "Elaboración de contenidos didácticos, realización de talleres formativos y despliegue práctico de las rutas 'free-tour' en los tres países."
        },
        {
          num: "04",
          title: "Comunicación y Capitalización",
          period: "M1 - M18 (Oct 2024 - Mar 2026)",
          desc: "Difusión de resultados en la UE, eventos de networking, y la creación de un kit de buenas prácticas replicable para otras entidades."
        }
      ],

      // Section 4: Consortium
      consortiumTitle: "El Consorcio",
      consortiumSubtitle: "Sinergia Transnacional",
      consortiumDesc: "Una colaboración equilibrada de seis socios de España, Italia y Portugal que aportan sus respectivas fortalezas tecnológicas, metodológicas e institucionales.",
      partners: [
        {
          name: "Play and Go Experience S.L.",
          role: "Coordinador Tecnológico (España)",
          desc: "Pyme especializada en transformación digital, gamificación y apps de turismo inteligente. Desarrolla la plataforma interactiva del proyecto."
        },
        {
          name: "Hermandad de la Trinidad",
          role: "Socio de Inserción Social (España)",
          desc: "Cofradía de Sevilla fundada en 1507 con amplia labor social. Gestiona el programa 'Casa de Emaús - Esperanza de la Trinidad' de reinserción para personas reclusas."
        },
        {
          name: "Fundación Prolibertas",
          role: "Socio de Acompañamiento Laboral (España)",
          desc: "ONG trinitaria experta en exclusión social. Ofrece formación y programas integrales de orientación para el empleo en Sevilla."
        },
        {
          name: "Fundación Finnova",
          role: "Socio de Difusión y Capitalización (España)",
          desc: "Fundación europea experta en financiación de la innovación, ODS y emprendimiento. Lidera el plan de comunicación y posicionamiento en la UE."
        },
        {
          name: "Comunità L'Angolo",
          role: "Socio de Integración Social (Italia)",
          desc: "Cooperativa social de Módena. Proporciona programas individuales de acogida, asistencia jurídica y laboral para solicitantes de asilo y reclusos."
        },
        {
          name: "CIM Região de Coimbra",
          role: "Apoyo Supramunicipal (Portugal)",
          desc: "Comunidad Intermunicipal que agrupa 19 municipios portugueses. Lidera la formación de los asistentes operativos locales y promueve el turismo de experiencia."
        }
      ]
    },
    en: {
      badge: "Erasmus+ Project (KA210-ADU)",
      title: "Tech4TouristGuide",
      titleGradient: "Sustainable Tourism and New Technologies",
      subtitle: "Adults education in new technologies applied to sustainable tourism and experience for their social integration and employability as guides.",
      buttonMore: "Explore Objectives",
      buttonConsortium: "View Consortium",
      
      // Stats
      stats: [
        { val: "60,000 €", label: "Total Budget (Erasmus+)" },
        { val: "18 Months", label: "Project Duration" },
        { val: "6 Partners", label: "Participating Entities" },
        { val: "14+", label: "Adults Trained in the Pilot" }
      ],

      // Section 1: Objectives
      objectivesTitle: "Project Objectives",
      objectivesDesc: "We develop skills for occupational integration and self-employment in experiential tourism.",
      objectives: [
        {
          icon: Compass,
          title: "Freelance Guide Training",
          desc: "Train adult groups at risk of exclusion to work as independent ('freelance') guides in free-tours, designing routes of high European civil and religious heritage value."
        },
        {
          icon: Laptop,
          title: "Technical & Digital Skills",
          desc: "Educate participants in using new technologies, mobile apps (APPs), and digital Marketplaces applied to the tourism, heritage, and European culture sectors."
        },
        {
          icon: Target,
          title: "Social Integration & Self-Esteem",
          desc: "Provide practical and experiential learning that boosts self-esteem, develops social skills, and raises awareness of European values and citizenship."
        }
      ],

      // Section 2: Target groups
      targetsTitle: "Target Groups",
      targetsSubtitle: "Who is the project aimed at?",
      targetsDesc: "We actively work with vulnerable groups facing daily additional barriers to accessing education and formal employment:",
      targets: [
        { title: "Inmates in 3rd penitentiary grade", desc: "People in open regime or final sentence phase seeking effective reintegration through self-employment." },
        { title: "Adult immigrants and refugees", desc: "Groups needing linguistic improvement and orientation to achieve full autonomy." },
        { title: "Long-term unemployed (+35)", desc: "Unemployed adults needing technical re-training and entrepreneurial skills." },
        { title: "Low-literacy Operational Assistants", desc: "Municipal workers over 40 years of age joining local Tourism Units." }
      ],

      // Section 3: Work plan / Activities
      activitiesTitle: "Work Plan",
      activitiesSubtitle: "Project Phases & Activities",
      activities: [
        {
          num: "01",
          title: "Selection & Instructorship",
          period: "M1 - M6 (Oct 2024 - Mar 2025)",
          desc: "Selection of the teaching team and recruitment of adult participants who will receive training in each territory."
        },
        {
          num: "02",
          title: "Itineraries & Online Platform",
          period: "M1 - M18 (Oct 2024 - Mar 2026)",
          desc: "Design of pilot tourist routes (Seville, Coimbra, and Modena) and development of the mobile app and interactive Marketplace."
        },
        {
          num: "03",
          title: "Educational Material & Pilot Plan",
          period: "M1 - M18 (Oct 2024 - Mar 2026)",
          desc: "Creation of teaching content, conducting practical workshops, and practical deployment of 'free-tour' routes in the three countries."
        },
        {
          num: "04",
          title: "Communication & Capitalisation",
          period: "M1 - M18 (Oct 2024 - Mar 2026)",
          desc: "Dissemination of results in the EU, networking events, and the creation of a replicable good practices kit for other territories."
        }
      ],

      // Section 4: Consortium
      consortiumTitle: "The Consortium",
      consortiumSubtitle: "Transnational Synergy",
      consortiumDesc: "A balanced collaboration of six partners from Spain, Italy, and Portugal, bringing their respective technological, methodological, and institutional strengths.",
      partners: [
        {
          name: "Play and Go Experience S.L.",
          role: "Technological Coordinator (Spain)",
          desc: "SME specializing in digital transformation, gamification, and smart tourism apps. Develops the project's interactive platform."
        },
        {
          name: "Hermandad de la Trinidad",
          role: "Social Reintegration Partner (Spain)",
          desc: "Seville brotherhood founded in 1507 with extensive social work. Manages the 'Casa de Emaús - Esperanza de la Trinidad' reintegration program for inmates."
        },
        {
          name: "Fundación Prolibertas",
          role: "Employment Orientation Partner (Spain)",
          desc: "Trinitarian NGO expert in social exclusion. Offers training and comprehensive job guidance programs in Seville."
        },
        {
          name: "Fundación Finnova",
          role: "Dissemination & Capitalisation Partner (Spain)",
          desc: "European foundation expert in innovation funding, SDGs, and entrepreneurship. Leads the EU communication and positioning plan."
        },
        {
          name: "Comunità L'Angolo",
          role: "Social Integration Partner (Italy)",
          desc: "Social cooperative in Modena. Provides individual housing, legal, and job assistance programs for asylum seekers and inmates."
        },
        {
          name: "CIM Região de Coimbra",
          role: "Supramunicipal Support (Portugal)",
          desc: "Intermunicipal community grouping 19 Portuguese municipalities. Leads the training of local operational assistants and promotes experiential tourism."
        }
      ]
    },
fr: {
      badge: "Projet Erasmus+ (KA210-ADU)",
      title: "Tech4TouristGuide",
      titleGradient: "Tourisme Durable et Nouvelles Technologies",
      subtitle: "Éducation des adultes aux nouvelles technologies appliquées au tourisme durable et expérientiel pour leur intégration sociale et leur employabilité en tant que guides.",
      buttonMore: "Explorer les Objectifs",
      buttonConsortium: "Voir le Consortium",
      stats: [
        { val: "60 000 €", label: "Budget Total (Erasmus+)" },
        { val: "18 Mois", label: "Durée du Projet" },
        { val: "6 Partenaires", label: "Entités Participantes" },
        { val: "14+", label: "Adultes Formés lors du Pilote" }
      ],
      objectivesTitle: "Objectifs du Projet",
      objectivesDesc: "Nous développons des compétences pour l'insertion professionnelle et l'auto-emploi dans le tourisme expérientiel.",
      objectives: [
        {
          icon: Compass,
          title: "Formation de Guides Indépendants",
          desc: "Former des adultes en situation d'exclusion à travailler comme guides indépendants ('freelance') pour des free-tours, en concevant des itinéraires à forte valeur patrimoniale européenne civile et religieuse."
        },
        {
          icon: Laptop,
          title: "Compétences Technologiques et Numériques",
          desc: "Former les participants à l'utilisation des nouvelles technologies, des applications mobiles (APPs) et des marketplaces numériques appliquées au secteur du tourisme, du patrimoine et de la culture européenne."
        },
        {
          icon: Target,
          title: "Intégration Sociale et Estime de Soi",
          desc: "Fournir un apprentissage pratique et expérimental qui favorise l'estime de soi, le développement de compétences sociales et la sensibilisation aux valeurs et à la citoyenneté européenne."
        }
      ],
      targetsTitle: "Groupes Cibles",
      targetsSubtitle: "À qui s'adresse le projet ?",
      targetsDesc: "Nous travaillons activement avec des groupes vulnérables confrontés quotidiennement à des obstacles supplémentaires pour accéder à l'éducation et à l'emploi formel :",
      targets: [
        { title: "Détenus en semi-liberté (3ème degré)", desc: "Personnes en régime ouvert ou en fin de peine cherchant une réintégration efficace par l'auto-emploi." },
        { title: "Immigrés et réfugiés adultes", desc: "Groupes ayant besoin d'améliorer leurs compétences linguistiques et de trouver des conseils pour acquérir une pleine autonomie." },
        { title: "Chômeurs de longue durée (+35 ans)", desc: "Personnes sans emploi de longue durée nécessitant une reconversion technique et des compétences en entrepreneuriat." },
        { title: "Assistants opérationnels peu alphabétisés", desc: "Employés municipaux de plus de 40 ans rejoignant les offices de tourisme locaux." }
      ],
      activitiesTitle: "Plan de Travail",
      activitiesSubtitle: "Phases et activités du projet",
      activities: [
        {
          num: "01",
          title: "Sélection et Enseignement",
          period: "M1 - M6 (Oct 2024 - Mar 2025)",
          desc: "Sélection de l'équipe d'enseignants et recrutement des participants adultes qui recevront la formation dans chaque territoire."
        },
        {
          num: "02",
          title: "Itinéraires et Plateforme en Ligne",
          period: "M1 - M18 (Oct 2024 - Mar 2026)",
          desc: "Conception des itinéraires touristiques pilotes (Séville, Coimbra et Modène) et développement de l'application mobile et de la marketplace interactive."
        },
        {
          num: "03",
          title: "Matériel Éducatif et Plan Pilote",
          period: "M1 - M18 (Oct 2024 - Mar 2026)",
          desc: "Élaboration de contenus didactiques, réalisation d'ateliers de formation et déploiement pratique des itinéraires 'free-tour' dans les trois pays."
        },
        {
          num: "04",
          title: "Communication et Capitalisation",
          period: "M1 - M18 (Oct 2024 - Mar 2026)",
          desc: "Diffusion des résultats dans l'UE, événements de réseautage, et création d'un kit de bonnes pratiques reproductible pour d'autres entités."
        }
      ],
      consortiumTitle: "Le Consortium",
      consortiumSubtitle: "Synergie Transnationale",
      consortiumDesc: "Une collaboration équilibrée de six partenaires d'Espagne, d'Italie et du Portugal qui apportent leurs forces technologiques, méthodologiques et institutionnelles respectives.",
      partners: [
        {
          name: "Play and Go Experience S.L.",
          role: "Coordinateur Technologique (Espagne)",
          desc: "PME spécialisée dans la transformation numérique, la gamification et les applications de tourisme intelligent. Développe la plateforme interactive du projet."
        },
        {
          name: "Hermandad de la Trinidad",
          role: "Partenaire d'Insertion Sociale (Espagne)",
          desc: "Confrérie de Séville fondée en 1507 avec une large action sociale. Gère le programme 'Casa de Emaús - Esperanza de la Trinidad' de réinsertion des détenus."
        },
        {
          name: "Fundación Prolibertas",
          role: "Partenaire d'Accompagnement Professionnel (Espagne)",
          desc: "ONG trinitaire experte en exclusion sociale. Propose des formations et des programmes d'orientation professionnelle à Séville."
        },
        {
          name: "Fundación Finnova",
          role: "Partenaire de Diffusion et Capitalisation (Espagne)",
          desc: "Fondation européenne experte en financement de l'innovation, ODS et entrepreneuriat. Dirige le plan de communication et le positionnement dans l'UE."
        },
        {
          name: "Comunità L'Angolo",
          role: "Partenaire d'Intégration Sociale (Italie)",
          desc: "Coopérative sociale de Modène. Propose des programmes d'accueil individuels, une assistance juridique et professionnelle pour les demandeurs d'asile et les détenus."
        },
        {
          name: "CIM Região de Coimbra",
          role: "Soutien Supramunicipal (Portugal)",
          desc: "Communauté intermunicipale regroupant 19 municipalités portugaises. Dirige la formation des assistants opérationnels locaux et promeut le tourisme expérientiel."
        }
      ]
    },
it: {
      badge: "Progetto Erasmus+ (KA210-ADU)",
      title: "Tech4TouristGuide",
      titleGradient: "Turismo Sostenibile e Nuove Tecnologie",
      subtitle: "Educazione degli adulti alle nuove tecnologie applicate al turismo sostenibile ed esperienziale per la loro integrazione sociale e occupabilità come guide.",
      buttonMore: "Esplora gli Obiettivi",
      buttonConsortium: "Vedi il Consorzio",
      stats: [
        { val: "60.000 €", label: "Budget Totale (Erasmus+)" },
        { val: "18 Mesi", label: "Durata del Progetto" },
        { val: "6 Partner", label: "Entità Partecipanti" },
        { val: "14+", label: "Adulti Formati nel Piloto" }
      ],
      objectivesTitle: "Obiettivi del Progetto",
      objectivesDesc: "Sviluppiamo competenze per l'inserimento lavorativo e l'autoimpiego nel turismo esperienziale.",
      objectives: [
        {
          icon: Compass,
          title: "Formazione di Guide Autonome",
          desc: "Formare persone adulte a rischio di esclusione per lavorare come guide indipendenti ('freelance') nei free-tour, progettando itinerari di alto valore patrimoniale europeo civile e religioso."
        },
        {
          icon: Laptop,
          title: "Competenze Tecnologiche e Digitali",
          desc: "Educare i partecipanti all'uso delle nuove tecnologie, delle applicazioni mobili (APP) e dei marketplace digitali applicati al settore del turismo, del patrimonio e della cultura europea."
        },
        {
          icon: Target,
          title: "Integrazione Sociale e Autostima",
          desc: "Fornire un apprendimento pratico ed esperienziale che promuova l'autostima, lo sviluppo di abilità sociali e la consapevolezza dei valori e della cittadinanza europea."
        }
      ],
      targetsTitle: "Destinatari",
      targetsSubtitle: "A chi si rivolge il progetto?",
      targetsDesc: "Lavoriamo attivamente con gruppi vulnerabili che affrontano quotidianamente ulteriori barriere per accedere all'istruzione e all'occupazione formale:",
      targets: [
        { title: "Detenuti in regime di semilibertà", desc: "Persone in regime aperto o in fase finale di pena che cercano un reinserimento efficace attraverso l'autoimpiego." },
        { title: "Immigrati e rifugiati adulti", desc: "Gruppi che necessitano di migliorare le proprie competenze linguistiche e trovare orientamento per raggiungere la piena autonomia." },
        { title: "Disoccupati di lunga durata (+35)", desc: "Persone disoccupate da tempo che necessitano di riqualificazione tecnica e competenze imprenditoriali." },
        { title: "Assistenti operativi a bassa alfabetizzazione", desc: "Dipendenti comunali over 40 che entrano a far parte degli Uffici del Turismo locali." }
      ],
      activitiesTitle: "Piano di Lavoro",
      activitiesSubtitle: "Fasi e attività del progetto",
      activities: [
        {
          num: "01",
          title: "Selezione e Insegnamento",
          period: "M1 - M6 (Ott 2024 - Mar 2025)",
          desc: "Selezione del team di docenti e reclutamento dei partecipanti adulti che riceveranno la formazione in ciascun territorio."
        },
        {
          num: "02",
          title: "Itinerari e Piattaforma Online",
          period: "M1 - M18 (Ott 2024 - Mar 2026)",
          desc: "Progettazione degli itinerari turistici pilota (Siviglia, Coimbra e Modena) e sviluppo dell'applicazione mobile e del marketplace interattivo."
        },
        {
          num: "03",
          title: "Materiale Didattico e Piano Pilota",
          period: "M1 - M18 (Ott 2024 - Mar 2026)",
          desc: "Elaborazione di contenuti didattici, svolgimento di workshop formativi e implementazione pratica dei percorsi 'free-tour' nei tre paesi."
        },
        {
          num: "04",
          title: "Comunicazione e Capitalizzazione",
          period: "M1 - M18 (Ott 2024 - Mar 2026)",
          desc: "Diffusione dei risultati nell'UE, eventi di networking e creazione di un kit di buone pratiche replicabile per altre entità."
        }
      ],
      consortiumTitle: "Il Consorzio",
      consortiumSubtitle: "Sinergia Transnazionale",
      consortiumDesc: "Una collaborazione equilibrata di sei partner di Spagna, Italia e Portogallo che apportano le rispettive forze tecnologiche, metodologiche e istituzionali.",
      partners: [
        {
          name: "Play and Go Experience S.L.",
          role: "Coordinatore Tecnologico (Spagna)",
          desc: "PMI specializzata in trasformazione digitale, gamification e app di turismo intelligente. Sviluppa la piattaforma interattiva del progetto."
        },
        {
          name: "Hermandad de la Trinidad",
          role: "Partner di Inserimento Sociale (Spagna)",
          desc: "Confraternita di Siviglia fondata nel 1507 con un'ampia attività sociale. Gestisce il programma 'Casa de Emaús - Esperanza de la Trinidad' per il reinserimento dei detenuti."
        },
        {
          name: "Fundación Prolibertas",
          role: "Partner di Accompagnamento al Lavoro (Spagna)",
          desc: "ONG trinitaria esperta in esclusione sociale. Offre formazione e programmi di orientamento al lavoro a Siviglia."
        },
        {
          name: "Fundación Finnova",
          role: "Partner di Diffusione e Capitalizzazione (Spagna)",
          desc: "Fondazione europea esperta in finanziamenti all'innovazione, OSS e imprenditorialità. Coordina il piano di comunicazione e il posizionamento nell'UE."
        },
        {
          name: "Comunità L'Angolo",
          role: "Partner di Integrazione Sociale (Italia)",
          desc: "Cooperativa sociale di Modena. Fornisce programmi di accoglienza individuali, assistenza legale e lavorativa per richiedenti asilo e detenuti."
        },
        {
          name: "CIM Região de Coimbra",
          role: "Supporto Sovracomunale (Portogallo)",
          desc: "Comunità intercomunale che raggruppa 19 comuni portoghesi. Coordina la formazione degli assistenti operativi locali e promuove il turismo esperienziale."
        }
      ]
    },
};

  const t = content[l];
  const logoUrl = "/uploads/proyectos/Copia_de_Dise__o_sin_t__tulo__2_-1783421693151-204532666.png";

  return (
    <div className='min-h-screen bg-background'>
      <Navbar lang={l} />
      <main>
        {/* Hero Section */}
        <section className='pt-32 pb-20 bg-section-gradient relative overflow-hidden'>
          <div className='absolute inset-0 pointer-events-none'>
            <div className='absolute top-20 right-1/4 w-80 h-80 bg-accent/6 rounded-full blur-3xl' />
            <div className='absolute bottom-0 left-1/4 w-64 h-64 bg-finnova-mid/5 rounded-full blur-3xl' />
          </div>
          
          <div className='container mx-auto px-4 relative'>
            <div className='flex flex-col md:flex-row gap-8 items-center justify-between max-w-6xl mx-auto'>
              <div className='flex-1 text-left'>
                <div className='flex items-center gap-3 mb-4'>
                  <div className='h-px w-8 bg-accent' />
                  <span className='text-accent font-semibold text-xs tracking-widest uppercase'>{t.badge}</span>
                </div>
                
                <h1 className='text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6'>
                  {t.title} <br/>
                  <span className='text-gradient text-3xl md:text-4xl block mt-2'>{t.titleGradient}</span>
                </h1>
                
                <p className='text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl'>{t.subtitle}</p>
                
                <div className='flex flex-wrap gap-4'>
                  <a href='#objetivos' className='px-6 py-3.5 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-xl transition duration-300 shadow-md hover:shadow-lg flex items-center gap-2'>
                    {t.buttonMore} <ArrowRight className='w-4 h-4' />
                  </a>
                  <a href='#consorcio' className='px-6 py-3.5 bg-card hover:bg-card/80 text-foreground border border-border/85 font-semibold rounded-xl transition duration-300'>
                    {t.buttonConsortium}
                  </a>
                </div>
              </div>
              
              <div className='w-full md:w-auto shrink-0 flex justify-center'>
                <div className='w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-card border border-border/40 shadow-xl flex items-center justify-center p-6 hover:shadow-2xl transition duration-500 relative overflow-hidden'>
                  <div className='absolute inset-0 bg-accent/3 pointer-events-none' />
                  <img 
                    src={logoUrl} 
                    alt="Tech4TouristGuide Logo" 
                    className='max-h-full max-w-full object-contain drop-shadow-md'
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className='py-12 border-y border-border/30 bg-card/30'>
          <div className='container mx-auto px-4'>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-5xl mx-auto'>
              {t.stats.map((stat, i) => (
                <div key={i} className='space-y-1.5 p-3 rounded-xl hover:bg-card/50 transition duration-300'>
                  <p className='text-3xl md:text-4xl font-black text-accent tracking-tight'>{stat.val}</p>
                  <p className='text-xs md:text-sm text-muted-foreground font-medium uppercase tracking-wider'>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Objectives Section */}
        <section id='objetivos' className='py-20 bg-background scroll-margin-top-20'>
          <div className='container mx-auto px-4'>
            <div className='text-center mb-16 max-w-2xl mx-auto'>
              <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>{t.objectivesTitle}</h2>
              <div className='h-1 w-16 bg-accent mx-auto mb-4 rounded-full' />
              <p className='text-muted-foreground'>{t.objectivesDesc}</p>
            </div>
            
            <div className='grid md:grid-cols-3 gap-8 max-w-6xl mx-auto'>
              {t.objectives.map((obj, i) => (
                <div key={i} className='bg-card border border-border/40 rounded-2xl p-8 hover:shadow-card-hover hover:-translate-y-1 transition duration-300 flex flex-col justify-between h-full'>
                  <div>
                    <div className='w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 shrink-0'>
                      <obj.icon className='w-6 h-6 text-accent' />
                    </div>
                    <h3 className='font-bold text-foreground text-xl mb-3 leading-snug'>{obj.title}</h3>
                    <p className='text-muted-foreground text-sm leading-relaxed'>{obj.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Target Groups Section */}
        <section className='py-20 bg-section-gradient'>
          <div className='container mx-auto px-4'>
            <div className='grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto'>
              <div>
                <div className='flex items-center gap-3 mb-4'>
                  <div className='h-px w-8 bg-accent' />
                  <span className='text-accent font-semibold text-sm tracking-widest uppercase'>{t.targetsTitle}</span>
                </div>
                <h2 className='text-3xl font-extrabold text-foreground mb-6 leading-tight'>{t.targetsSubtitle}</h2>
                <p className='text-muted-foreground leading-relaxed mb-6'>{t.targetsDesc}</p>
                <div className='w-full h-px bg-border/40 my-6' />
                <div className='flex items-center gap-3 text-xs bg-accent/10 border border-accent/25 rounded-xl p-4 text-foreground/80 leading-relaxed'>
                  <ShieldCheck className='w-5 h-5 text-accent shrink-0' />
                  <span>
                    {l === 'en' ? 
                      "Funded by the European Union. Views and opinions expressed are however those of the author(s) only." : 
                      "Financiado por la Unión Europea. Las opiniones y puntos de vista expresados solo comprometen a sus autores."}
                  </span>
                </div>
              </div>
              
              <div className='grid sm:grid-cols-2 gap-4'>
                {t.targets.map((tgt, i) => (
                  <div key={i} className='bg-card border border-border/30 rounded-2xl p-5 hover:border-accent/40 transition duration-300'>
                    <div className='w-8 h-8 rounded-lg bg-accent/10 text-accent font-bold flex items-center justify-center text-sm mb-3.5'>
                      0{i+1}
                    </div>
                    <h4 className='font-bold text-foreground text-sm mb-1.5'>{tgt.title}</h4>
                    <p className='text-muted-foreground text-xs leading-relaxed'>{tgt.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Activities Section */}
        <section className='py-20 bg-background'>
          <div className='container mx-auto px-4'>
            <div className='text-center mb-16 max-w-2xl mx-auto'>
              <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>{t.activitiesTitle}</h2>
              <div className='h-1 w-16 bg-accent mx-auto mb-4 rounded-full' />
              <p className='text-muted-foreground'>{t.activitiesSubtitle}</p>
            </div>
            
            <div className='grid md:grid-cols-4 gap-6 max-w-6xl mx-auto'>
              {t.activities.map((act, i) => (
                <div key={i} className='bg-card/50 border border-border/40 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between h-full hover:border-accent/30 transition duration-300'>
                  <div>
                    <span className='absolute top-2 right-4 text-7xl font-black text-foreground/5 pointer-events-none'>{act.num}</span>
                    <p className='text-[10px] text-accent font-semibold uppercase tracking-wider mb-2 bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full inline-block'>{act.period}</p>
                    <h3 className='font-bold text-foreground text-base mb-3 leading-snug mt-2'>{act.title}</h3>
                    <p className='text-muted-foreground text-xs leading-relaxed'>{act.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consortium Section */}
        <section id='consorcio' className='py-20 bg-section-gradient border-t border-border/30 scroll-margin-top-20'>
          <div className='container mx-auto px-4'>
            <div className='text-center mb-16 max-w-2xl mx-auto'>
              <h2 className='text-3xl md:text-4xl font-bold text-foreground mb-4'>{t.consortiumTitle}</h2>
              <div className='h-1 w-16 bg-accent mx-auto mb-4 rounded-full' />
              <p className='text-muted-foreground'>{t.consortiumDesc}</p>
            </div>
            
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto'>
              {t.partners.map((partner, i) => (
                <div key={i} className='bg-card border border-border/40 rounded-2xl p-6 flex flex-col justify-between h-full hover:shadow-card-hover transition duration-300'>
                  <div>
                    <div className='flex items-center gap-3.5 mb-4 border-b border-border/40 pb-4'>
                      <div className='w-8 h-8 rounded-full bg-accent/10 text-accent font-bold flex items-center justify-center text-xs shrink-0'>
                        {i + 1}
                      </div>
                      <div>
                        <h4 className='font-bold text-foreground text-sm leading-tight'>{partner.name}</h4>
                        <p className='text-[10px] text-accent uppercase font-bold tracking-wider mt-0.5'>{partner.role}</p>
                      </div>
                    </div>
                    <p className='text-muted-foreground text-xs leading-relaxed'>{partner.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer lang={l} />
    </div>
  );
}
