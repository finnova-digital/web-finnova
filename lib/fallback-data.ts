/**
 * lib/fallback-data.ts
 *
 * Datos de fallback que se usan cuando el CMS no está disponible
 * (desarrollo local sin conexión, CMS caído, etc.).
 *
 * Estos son los mismos datos que tenía la web hardcodeados originalmente.
 * Cuando el CMS esté en producción, estos datos sólo actúan como red de seguridad.
 */

import type { Project, NewsItem, ContractorProfile } from "@/types";

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: "life-ecodigestion",
    name: "LIFE-ECODIGESTION 2.0",
    tag: "LIFE",
    area: "Medio Ambiente",
    description:
      "Escalado de tecnología para producción de biogás bajo demanda con lodos de EDAR, utilizando residuos agroalimentarios como cosustrato. Maximiza la producción de biogás y la capacidad de tratamiento de residuos.",
  },
  {
    id: "interreg-cilifo",
    name: "INTERREG CILIFO",
    tag: "INTERREG",
    area: "Cambio Climático",
    description:
      "Inversión para abordar riesgos específicos y garantizar la adaptación a desastres en el marco del programa POCTEP, con enfoque en adaptación al cambio climático.",
  },
  {
    id: "res4city",
    name: "RES4CITY",
    tag: "HORIZON",
    area: "Energía Renovable",
    description:
      "Desarrollo de tecnologías de energía renovable sostenible en ciudades, promoviendo circularidad y desplegando programas educativos innovadores co-diseñados con stakeholders.",
  },
  {
    id: "circoax",
    name: "CirCoAX",
    tag: "COSME",
    area: "Economía Circular",
    description:
      "Transformación de las industrias de moda y textil a través de innovación social, generando modelos de negocio circulares con la aceleradora CirCoAX.",
  },
  {
    id: "nextfumigreen",
    name: "NextFumigreen",
    tag: "LIFE",
    area: "Agricultura",
    description:
      "Desarrollo de fumigantes naturales a partir de extractos vegetales para controlar plagas en cultivos hortícolas, mejorando la seguridad alimentaria y biodiversidad.",
  },
  {
    id: "interreg-firepoctep",
    name: "INTERREG FIREPOCTEP",
    tag: "INTERREG",
    area: "Prevención Incendios",
    description:
      "Capitalización de buenas prácticas en prevención y extinción de incendios forestales, activando el EMPLEO VERDE en gestión de riesgos.",
  },
  {
    id: "interreg-napoctep",
    name: "INTERREG NAPOCTEP",
    tag: "INTERREG",
    area: "Turismo Cultural",
    description:
      "Promoción del patrimonio cultural del periodo napoleónico mediante la creación de rutas turísticas innovadoras entre Portugal y España.",
  },
  {
    id: "destine",
    name: "DESTINE",
    tag: "ERASMUS+",
    area: "Educación",
    description:
      "Diversidad y tolerancia en entornos de aprendizaje online, desarrollando competencias de profesores y formadores de FP en educación inclusiva.",
  },
  {
    id: "multilevel-hybrid-learning",
    name: "Multilevel Hybrid Learning",
    tag: "ERASMUS+",
    area: "Formación",
    description:
      "Modelo innovador que impulsa la formación profesional con la adquisición de nuevas competencias universitarias adaptadas a perfiles emergentes del mercado laboral.",
  },
  {
    id: "guard",
    name: "GUARD",
    tag: "ERASMUS+",
    codigo: "2025-1-PT01-KA210-VET-000364772",
    area: "Seguridad Portuaria",
    description:
      "Desarrollo de un programa de formación especializado para mejorar las habilidades y conocimientos del personal portuario en el manejo seguro y eficiente de grúas portuarias.",
  },
];

export const FALLBACK_NEWS: NewsItem[] = [
  {
    id: "one-blue-atlantic-campaign",
    slug: "one-blue-atlantic-campaign",
    date: "2026-02-27",
    title: "ONE-BLUE lanza la campaña final de muestreo del proyecto en el Océano Atlántico",
    excerpt:
      "ONE-BLUE lanzó oficialmente su última campaña en el Atlántico el martes 24 de febrero, partiendo desde Vigo...",
    link: "https://finnova.eu/en/one-blue-launches-the-final-sampling-campaign-of-the-project-in-the-atlantic-ocean/",
    image:
      "https://finnova.eu/wp-content/uploads/2026/02/Expedicion-One-Blue-Atlantic-en-el-Puerto-de-Vigo-2.jpeg",
  },
  {
    id: "finnova-transfiere-ecoffee",
    slug: "finnova-transfiere-ecoffee",
    date: "2026-02-20",
    title: "Finnova participará en Transfiere con el proyecto europeo ECOFFEE",
    excerpt:
      "Juanma Revuelta, CEO de Finnova, presentará el proyecto europeo ECOFFEE en un 'Elevator Pitch' y moderará una mesa redonda...",
    link: "https://finnova.eu/en/finnova-foundation-will-have-double-participation-in-transfiere-through-an-elevator-pitch-and-the-moderation-of-a-roundtable/",
    image: "https://finnova.eu/wp-content/uploads/2026/02/2.png",
  },
  {
    id: "c-sustain-makeathon",
    slug: "c-sustain-makeathon",
    date: "2026-02-20",
    title: "C-SUSTAIN reúne a 70 jóvenes europeos en un Makeathon internacional",
    excerpt:
      "Participantes de diferentes países trabajaron en siete equipos para abordar retos como la contaminación por plásticos...",
    link: "https://finnova.eu/en/the-c-sustain-project-brings-together-70-young-europeans-in-an-international-makeathon-on-circular-economy-and-entrepreneurship/",
    image: "https://finnova.eu/wp-content/uploads/2026/02/makeathon-1-after.png",
  },
  {
    id: "one-blue-wex-global",
    slug: "one-blue-wex-global",
    date: "2026-02-18",
    title: "ONE-BLUE en WEX Global 2026 en Sevilla",
    excerpt:
      "Participación en la sesión 'Navigating Emerging Contaminants & Regulatory Landscapes' con Juanma Revuelta, CEO de Finnova...",
    link: "https://finnova.eu/en/one-blue-at-wex-global-2026-in-seville/",
    image: "https://finnova.eu/wp-content/uploads/2026/02/Untitled-design-11.jpg",
  },
];

export const FALLBACK_CONTRACTOR_PROFILES: ContractorProfile[] = [
  {
    id: "contractor-ana-lopez",
    name: "Ana López",
    role: "EU Project Manager",
    location: "Brussels, Belgium",
    bio: "Especialista en gestión de proyectos Horizon Europe y LIFE con foco en sostenibilidad urbana y economía circular.",
    expertise: ["Horizon Europe", "LIFE", "Gestión de consorcios"],
    image: "/assets/about-team.png",
    email: "ana.lopez@finnova.eu",
    linkedin: "https://be.linkedin.com/company/finnovaregio",
  },
  {
    id: "contractor-carlos-ruiz",
    name: "Carlos Ruiz",
    role: "Innovation Funding Analyst",
    location: "Valencia, Spain",
    bio: "Apoya la estructuración financiera y la preparación de propuestas para convocatorias Interreg y COSME.",
    expertise: ["Interreg", "COSME", "Modelos financieros"],
    image: "/assets/about-team.png",
    email: "carlos.ruiz@finnova.eu",
    linkedin: "https://be.linkedin.com/company/finnovaregio",
  },
  {
    id: "contractor-lucia-garcia",
    name: "Lucía García",
    role: "Communication & Dissemination",
    location: "Madrid, Spain",
    bio: "Coordina la estrategia de comunicación y difusión de resultados para proyectos europeos.",
    expertise: ["Comunicación", "Diseminación", "Eventos"],
    image: "/assets/about-team.png",
    email: "lucia.garcia@finnova.eu",
    linkedin: "https://be.linkedin.com/company/finnovaregio",
  },
];

// ─── Team Members ─────────────────────────────────────────────────────────────
import type { TeamMember } from '@/types';

export const FALLBACK_TEAM: TeamMember[] = [
  // Leadership
  { id: 'frederik-leloup',      name: 'Frederik Leloup',         role: 'President',                          group: 'equipo', photo: '/assets/team/frederik-leloup.png',      location: 'Brussels' },
  { id: 'juan-manuel-revuelta', name: 'Juan Manuel Revuelta',    role: 'General Director',                   group: 'equipo', photo: '/assets/team/juan-manuel-revuelta.png', location: 'Madrid' },
  { id: 'juan-viesca',          name: 'Juan Viesca',             role: 'Director of European Funds',         group: 'equipo', photo: '/assets/team/juan-viesca.png',           location: 'Brussels' },
  { id: 'alberto-navarro',      name: 'Alberto Navarro',         role: 'Director of Training & HR',          group: 'equipo', photo: '/assets/team/alberto-navarro.png',       location: 'Spain' },
  // Management
  { id: 'adrian-noheda',       name: 'Adrián Noheda',           role: 'EU Project Manager',                 group: 'equipo', photo: '/assets/team/adrian-noheda.png',        location: 'Brussels' },
  { id: 'jose-manuel-requena', name: 'José Manuel Requena',     role: 'EU Project Manager',                 group: 'equipo', photo: '/assets/team/jose-manuel-requena.png',  location: 'Spain' },
  { id: 'eduardo-mercado',     name: 'Eduardo Mercado',         role: 'Chief Technology Officer',           group: 'equipo', photo: '/assets/team/eduardo-mercado.png',       location: 'Spain' },
  { id: 'dolores-bordas',      name: 'Dolores Bordas',          role: 'Chief Marketing Officer',            group: 'equipo', photo: '/assets/team/dolores-bordas.png',        location: 'Spain' },
  { id: 'patricia-cavanillas', name: 'Patricia Cavanillas',     role: 'Chief Communication Officer',        group: 'equipo', photo: '/assets/team/patricia-cavanillas.png',  location: 'Spain' },
  { id: 'daniel-gomez',        name: 'Daniel Gómez',            role: 'IT Officer',                         group: 'equipo', photo: '/assets/team/daniel-gomez.png',          location: 'Spain' },
  { id: 'lorena-perez',        name: 'Lorena Pérez',            role: 'Executive Assistant & Translator',   group: 'equipo', photo: '/assets/team/lorena-perez.png',          location: 'Spain' },
  // International Advisory
  { id: 'michel-lapierre',       name: 'Michel Lapierre',         role: 'LATAM · MERCOSUR',                 group: 'internacional', photo: '/assets/team/michel-lapierre.png',       location: 'Latin America' },
  { id: 'eli-kessler',           name: 'Eli Kessler',             role: 'VP USA Investment',                group: 'internacional', photo: '/assets/team/eli-kessler.png',           location: 'United States' },
  { id: 'harry-hersch-reich',    name: 'Harry Hersch Reich',      role: 'VP Europe Investment',             group: 'internacional', photo: '/assets/team/harry-hersch-reich.png',    location: 'Europe' },
  { id: 'massimiliano-dragoni',  name: 'Massimiliano Dragoni',    role: 'Digitalization',                   group: 'internacional', photo: '/assets/team/massimiliano-dragoni.png',  location: 'Italy' },
  { id: 'juan-filgueira',        name: 'Juan Filgueira',          role: 'Senior Consultant',                group: 'internacional', photo: '/assets/team/juan-filgueira.png',        location: 'Spain' },
];
