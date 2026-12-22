"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Video, MapPin, Users2, Mic2, Globe2, Calendar } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const CONTENT = {
  es: {
    badge:"Servicios", h1a:"Organización de", h1b:"Seminarios",
    subtitle:"Organizamos eventos, conferencias y seminarios —presenciales, online e híbridos— alineados con los ODS de la Unión Europea, creando contenido y espacios de networking.",
    introTitle:"Eventos que conectan Europa",
    p1:"La Fundación Finnova organiza seminarios, conferencias y eventos en diferentes formatos sobre temas alineados con los Objetivos de Desarrollo Sostenible de la Unión Europea.",
    p2:"Creamos tanto contenido de valor como acciones de networking para fomentar sinergias entre organizaciones, investigadores, instituciones públicas y empresas del ecosistema europeo.",
    stats:[{ v:"200+", l:"Seminarios realizados" },{ v:"2.000+", l:"Ponentes participantes" },{ v:"80.000+", l:"Asistentes totales" }],
    formatTitle:"Formatos de eventos", formatSub:"Adaptamos el formato a tus necesidades y objetivos",
    formats:[
      { title:"Eventos presenciales", desc:"Conferencias, jornadas y cumbres europeas en Bruselas y diversas comunidades autónomas." },
      { title:"Seminarios online", desc:"Webinars y seminarios en formato digital, accesibles desde cualquier lugar." },
      { title:"Eventos híbridos", desc:"Lo mejor de ambos mundos: participación presencial y online simultánea." },
      { title:"Mesas redondas y paneles", desc:"Debates de alto nivel con expertos, responsables políticos e investigadores." },
    ],
    temasTitle:"Temáticas que abordamos", temasSub:"Alineados con las prioridades de la agenda europea y los ODS de la ONU",
    temas:["Fondos Europeos y Financiación UE","Innovación y Emprendimiento","Sostenibilidad y Medio Ambiente","Digitalización y Tecnología 5G","Economía Circular","Transición Energética","Empleabilidad y Formación","Proyectos LIFE, Horizon e Interreg","NextGeneration EU","Startup Europe Awards"],
    ctaTitle:"¿Quieres organizar un evento europeo?", ctaSub:"Contamos con la experiencia y la red de contactos para organizar seminarios y eventos de impacto.",
    ctaBtn:"Solicitar información",
  },
  en: {
    badge:"Services", h1a:"Seminars &", h1b:"Events",
    subtitle:"We organise events, conferences and seminars — in-person, online and hybrid — aligned with the EU SDGs, creating content and networking spaces.",
    introTitle:"Events that connect Europe",
    p1:"Finnova Foundation organises seminars, conferences and events in different formats on topics aligned with the EU Sustainable Development Goals.",
    p2:"We create both valuable content and networking actions to foster synergies between organisations, researchers, public institutions and companies in the European ecosystem.",
    stats:[{ v:"200+", l:"Seminars held" },{ v:"2,000+", l:"Participating speakers" },{ v:"80,000+", l:"Total attendees" }],
    formatTitle:"Event formats", formatSub:"We adapt the format to your needs and objectives",
    formats:[
      { title:"In-person events", desc:"Conferences, forums and European summits in Brussels and across regional delegations." },
      { title:"Online seminars", desc:"Webinars and seminars in digital format, accessible from anywhere." },
      { title:"Hybrid events", desc:"The best of both worlds: simultaneous in-person and online participation." },
      { title:"Round tables & panels", desc:"High-level debates with experts, policy makers and researchers." },
    ],
    temasTitle:"Topics we cover", temasSub:"Aligned with European agenda priorities and UN SDGs",
    temas:["European Funds & EU Financing","Innovation & Entrepreneurship","Sustainability & Environment","Digitalisation & 5G Technology","Circular Economy","Energy Transition","Employability & Training","LIFE, Horizon & Interreg Projects","NextGeneration EU","Startup Europe Awards"],
    ctaTitle:"Want to organise a European event?", ctaSub:"We have the experience and network of contacts to organise high-impact seminars and events.",
    ctaBtn:"Request information",
  },
fr: {
    badge:"Services", h1a:"Organisation de", h1b:"Séminaires",
    subtitle:"Nous organisons des événements, des conférences et des séminaires — en présentiel, en ligne et hybrides — alignés sur les ODD de l'Union européenne, créant du contenu et des espaces de réseautage.",
    introTitle:"Des événements qui connectent l'Europe",
    p1:"La Fondation Finnova organise des séminaires, des conférences et des événements sous différents formats sur des thèmes alignés sur les objectifs de développement durable de l'Union européenne.",
    p2:"Nous créons à la fois du contenu à valeur ajoutée et des actions de réseautage pour favoriser les synergies entre les organisations, les chercheurs, les institutions publiques et les entreprises de l'écosystème européen.",
    stats:[{ v:"200+", l:"Séminaires organisés" },{ v:"2 000+", l:"Intervenants participants" },{ v:"80 000+", l:"Total des participants" }],
    formatTitle:"Formats d'événements", formatSub:"Nous adaptons le format à vos besoins et objectifs",
    formats:[
      { title:"Événements en présentiel", desc:"Conférences, forums et sommets européens à Madrid, Barcelone, Bruxelles et d'autres villes." },
      { title:"Séminaires en ligne", desc:"Webinaires et séminaires au format numérique, accessibles depuis n'importe où." },
      { title:"Événements hybrides", desc:"Le meilleur des deux mondes: participation simultanée en présentiel et en ligne." },
      { title:"Tables rondes et panels", desc:"Débats de haut niveau avec des experts, des décideurs politiques et des chercheurs." },
    ],
    temasTitle:"Thématiques abordées", temasSub:"Alignées sur les priorités de l'agenda européen et les ODD de l'ONU",
    temas:["Fonds Européens et Financement de l'UE","Innovation et Entrepreneuriat","Durabilité et Environnement","Numérisation et Technologie 5G","Économie Circulaire","Transition Énergétique","Employabilité et Formation","Projets LIFE, Horizon et Interreg","NextGeneration EU","Startup Europe Awards"],
    ctaTitle:"Vous souhaitez organiser un événement européen ?", ctaSub:"Nous avons l'expérience et le réseau de contacts pour organiser des séminaires et des événements à fort impact.",
    ctaBtn:"Demander des informations",
  },
it: {
    badge:"Servizi", h1a:"Organizzazione di", h1b:"Seminari",
    subtitle:"Organizziamo eventi, conferenze e seminari — in presenza, online e ibridi — allineati con gli OSS dell'Unione Europea, creando contenuti e spazi di networking.",
    introTitle:"Eventi che connettono l'Europa",
    p1:"La Fondazione Finnova organizza seminari, conferenze ed eventi in diversi formati su temi allineati con gli Obiettivi di Sviluppo Sostenibile dell'Unione Europea.",
    p2:"Creiamo sia contenuti di valore sia azioni di networking per favorire sinergie tra organizzazioni, ricercatori, istituzioni pubbliche e imprese dell'ecosistema europeo.",
    stats:[{ v:"200+", l:"Seminari realizzati" },{ v:"2.000+", l:"Relatori partecipanti" },{ v:"80.000+", l:"Partecipanti totali" }],
    formatTitle:"Formati di eventi", formatSub:"Adattiamo il formato alle tue esigenze e obiettivi",
    formats:[
      { title:"Eventi in presenza", desc:"Conferenze, forum e vertici europei a Madrid, Barcellona, Bruxelles e altre città." },
      { title:"Seminari online", desc:"Webinar e seminari in formato digitale, accessibili da qualsiasi luogo." },
      { title:"Eventi ibridi", desc:"Il meglio di entrambi i mondi: partecipazione simultanea in presenza e online." },
      { title:"Tavole rotonde e panel", desc:"Dibattiti di alto livello con esperti, decisori politici e ricercatori." },
    ],
    temasTitle:"Tematiche che affrontiamo", temasSub:"Allineati con le priorità dell'agenda europea e gli OSS dell'ONU",
    temas:["Fondi Europei e Finanziamento UE","Innovazione e Imprenditorialità","Sostenibilità e Ambiente","Digitalizzazione e Tecnologia 5G","Economia Circulaire","Transizione Energetica","Occupabilità e Formazione","Progetti LIFE, Horizon e Interreg","NextGeneration EU","Startup Europe Awards"],
    ctaTitle:"Vuoi organizzare un evento europeo?", ctaSub:"Abbiamo l'esperienza e la rete di contatti per organizzare seminari ed eventi di impatto.",
    ctaBtn:"Richiedi informazioni",
  },
};
const FORMAT_ICONS = [MapPin, Video, Globe2, Mic2];

export default function SeminariosPage() {
  const pathname = usePathname();
  const lang = (pathname?.includes("/en/") ? "en" : (pathname?.includes("/fr/") ? "fr" : (pathname?.includes("/it/") ? "it" : "es"))) as "es" | "en" | "fr" | "it";
  const t = CONTENT[lang];
  return (
    <>
      <section className="bg-hero-gradient py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4"><div className="h-px w-12 bg-accent" /><span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.badge}</span></div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">{t.h1a} <span className="text-gradient">{t.h1b}</span></h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">{t.subtitle}</p>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <motion.div initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}><h2 className="text-3xl font-bold text-foreground mb-6">{t.introTitle}</h2><p className="text-muted-foreground leading-relaxed mb-5">{t.p1}</p><p className="text-muted-foreground leading-relaxed">{t.p2}</p></motion.div>
            <motion.div initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} className="grid grid-cols-3 gap-4">{t.stats.map(s=><div key={s.l} className="bg-card border border-border rounded-xl p-5 text-center shadow-card"><div className="text-2xl font-extrabold text-accent mb-1">{s.v}</div><p className="text-xs text-muted-foreground">{s.l}</p></div>)}</motion.div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-10"><h2 className="text-2xl font-bold text-foreground mb-3">{t.formatTitle}</h2><p className="text-muted-foreground">{t.formatSub}</p></motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">{t.formats.map((f,i)=>{const Icon=FORMAT_ICONS[i]||MapPin;return(<motion.div key={f.title} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }} className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all"><div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4"><Icon className="w-6 h-6 text-accent" /></div><h3 className="font-bold text-foreground mb-2">{f.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p></motion.div>);})}</div>
        </div>
      </section>
      <section className="py-16 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-10"><h2 className="text-2xl font-bold text-primary-foreground mb-3">{t.temasTitle}</h2><p className="text-primary-foreground/60">{t.temasSub}</p></motion.div>
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">{t.temas.map(tema=><span key={tema} className="bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground/80 text-sm font-medium px-4 py-2 rounded-full">{tema}</span>)}</motion.div>
        </div>
      </section>
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">{t.ctaTitle}</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">{t.ctaSub}</p>
            <a href={`/${lang}/#contacto`} className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">{t.ctaBtn}</a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
