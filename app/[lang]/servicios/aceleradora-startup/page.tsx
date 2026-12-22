"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Rocket, Target, Users2, Trophy, Lightbulb, ExternalLink } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const CONTENT = {
  es: {
    badge:"Servicios", h1a:"Aceleradora de", h1b:"Startups",
    subtitle:"Startup Europe Accelerathon identifica ideas innovadoras financiables por la UE, alineadas con los ODS. Aceleramos startups y PYMEs hacia modelos de negocio sostenibles y circulares.",
    whatTitle:"¿Qué es el Startup Europe Accelerathon?",
    p1:"El Startup Europe Accelerathon es un programa de innovación abierta implementado por Finnova en el marco del Startup Europe Awards de la DG Connect, que identifica ideas innovadoras financiables por la Unión Europea como LIFE, Green Deal, Horizon Europe y NextGeneration EU.",
    p2:"El programa sigue los indicadores de los Objetivos de Desarrollo Sostenible de las Naciones Unidas, contribuyendo a los ODS propuestos desde cada desafío.",
    stats:[{ v:"500+", l:"Empresas aceleradas" },{ v:"1-7M€", l:"Financiación potencial" },{ v:"2016", l:"Año de inicio" }],
    features:[
      { title:"Innovación abierta", desc:"Metodología probada desde 2016 para identificar ideas disruptivas alineadas con la UE." },
      { title:"Financiación UE", desc:"LIFE, Horizon Europe, Green Deal, NextGeneration EU y más programas europeos." },
      { title:"Mentoring experto", desc:"Acompañamiento por expertos en innovación, sostenibilidad y fondos europeos." },
      { title:"Reconocimiento", desc:"Premio internacional con jurado europeo y voto popular en ceremonia final." },
    ],
    howTitle:"¿Cómo funciona?", howSub:"Un proceso estructurado en 5 fases para llevar tu idea desde el concepto hasta la financiación europea.",
    phases:[
      { n:"01", title:"Lanzamiento del reto", desc:"Se lanza un desafío alineado con los ODS de la ONU y los programas de financiación de la UE." },
      { n:"02", title:"Formación en Fondos Europeos", desc:"Todos los participantes acceden a la plataforma de formación gamificada EU Training Platform." },
      { n:"03", title:"Mentoring y desarrollo", desc:"Los equipos compiten con el apoyo y la mentoría de expertos en innovación y financiación europea." },
      { n:"04", title:"Ceremonia final", desc:"Un jurado internacional decide junto con el voto del público el equipo ganador." },
      { n:"05", title:"Ticket de Aceleración", desc:"El ganador recibe apoyo para presentar su proyecto a una convocatoria europea de 1-7 millones." },
    ],
    accLink:"Acceder a Accelerathon.eu",
    ctaTitle:"¿Tienes una idea innovadora?", ctaSub:"Inscríbete en el Accelerathon y compite por un ticket de aceleración para acceder a financiación europea de hasta 7 millones de euros.",
    ctaBtn:"Solicitar más información",
  },
  en: {
    badge:"Services", h1a:"Startup", h1b:"Accelerator",
    subtitle:"Startup Europe Accelerathon identifies EU-fundable innovative ideas aligned with the SDGs. We accelerate startups and SMEs towards sustainable and circular business models.",
    whatTitle:"What is the Startup Europe Accelerathon?",
    p1:"The Startup Europe Accelerathon is an open innovation programme implemented by Finnova within the framework of the Startup Europe Awards of DG Connect, identifying EU-fundable innovative ideas such as LIFE, Green Deal, Horizon Europe and NextGeneration EU.",
    p2:"The programme follows the Sustainable Development Goals indicators of the United Nations, contributing to the SDGs proposed from each challenge.",
    stats:[{ v:"500+", l:"Accelerated companies" },{ v:"1-7M€", l:"Potential funding" },{ v:"2016", l:"Year founded" }],
    features:[
      { title:"Open innovation", desc:"Proven methodology since 2016 to identify disruptive ideas aligned with EU priorities." },
      { title:"EU Funding", desc:"LIFE, Horizon Europe, Green Deal, NextGeneration EU and more European programmes." },
      { title:"Expert mentoring", desc:"Support from experts in innovation, sustainability and European funds." },
      { title:"Recognition", desc:"International award with a European jury and public vote at the final ceremony." },
    ],
    howTitle:"How does it work?", howSub:"A structured 5-phase process to take your idea from concept to European funding.",
    phases:[
      { n:"01", title:"Challenge launch", desc:"A challenge aligned with the UN SDGs and EU funding programmes is launched." },
      { n:"02", title:"European Funds Training", desc:"All participants access the gamified EU Training Platform to learn about European funds." },
      { n:"03", title:"Mentoring & development", desc:"Teams compete with the support and mentoring of innovation and EU funding experts." },
      { n:"04", title:"Final ceremony", desc:"An international jury decides together with a public vote which team wins." },
      { n:"05", title:"Acceleration Ticket", desc:"The winner receives support to submit their project to a European call for 1-7 million euros." },
    ],
    accLink:"Visit Accelerathon.eu",
    ctaTitle:"Do you have an innovative idea?", ctaSub:"Sign up for the Accelerathon and compete for an acceleration ticket to access EU funding of up to €7 million.",
    ctaBtn:"Request more information",
  },
fr: {
    badge:"Services", h1a:"Accélérateur de", h1b:"Startups",
    subtitle:"Startup Europe Accelerathon identifie les idées innovantes finançables par l'UE, alignées sur les ODD. Nous accélérons les startups et les PME vers des modèles d'affaires durables et circulaires.",
    whatTitle:"Qu'est-ce que le Startup Europe Accelerathon ?",
    p1:"Le Startup Europe Accelerathon est un programme d'innovation ouverte mis en œuvre par Finnova dans le cadre des Startup Europe Awards de la DG Connect. Il identifie les idées innovantes finançables par l'Union européenne telles que LIFE, Green Deal, Horizon Europe et NextGeneration EU.",
    p2:"Le programme suit les indicateurs des Objectifs de Développement Durable des Nations Unies, contribuant aux ODD proposés pour chaque défi.",
    stats:[{ v:"500+", l:"Entreprises accélérées" },{ v:"1-7M€", l:"Financement potentiel" },{ v:"2016", l:"Année de lancement" }],
    features:[
      { title:"Innovation ouverte", desc:"Méthodologie éprouvée depuis 2016 pour identifier des idées disruptives alignées sur l'UE." },
      { title:"Financement de l'UE", desc:"LIFE, Horizon Europe, Green Deal, NextGeneration EU et d'autres programmes européens." },
      { title:"Mentorat d'experts", desc:"Accompagnement par des experts en innovation, durabilité et fonds européens." },
      { title:"Reconnaissance", desc:"Prix international avec jury européen et vote populaire lors d'une cérémonie finale." },
    ],
    howTitle:"Comment ça marche ?", howSub:"Un processus structuré en 5 phases pour mener votre idée du concept au financement européen.",
    phases:[
      { n:"01", title:"Lancement du défi", desc:"Un défi aligné sur les ODD de l'ONU et les programmes de financement de l'UE est lancé." },
      { n:"02", title:"Formation aux Fonds Européens", desc:"Tous les participants accèdent à la plateforme de formation ludique EU Training Platform." },
      { n:"03", title:"Mentorat et développement", desc:"Les équipes s'affrontent avec le soutien et le mentorat d'experts en innovation et financement européen." },
      { n:"04", title:"Cérémonie finale", desc:"Un jury international décide, avec le vote du public, de l'équipe gagnante." },
      { n:"05", title:"Ticket d'Accélération", desc:"Le gagnant reçoit un soutien pour présenter son projet à un appel européen de 1 à 7 millions d'euros." },
    ],
    accLink:"Accéder à Accelerathon.eu",
    ctaTitle:"Avez-vous une idée innovante ?", ctaSub:"Inscrivez-vous à l'Accelerathon et concourez pour un ticket d'accélération afin d'accéder à un financement européen allant jusqu'à 7 millions d'euros.",
    ctaBtn:"Demander plus d'informations",
  },
it: {
    badge:"Servizi", h1a:"Acceleratore di", h1b:"Startup",
    subtitle:"Startup Europe Accelerathon individua idee innovative finanziabili dall'UE, allineate con gli OSS. Acceleriamo startup e PMI verso modelli di business sostenibili e circolari.",
    whatTitle:"Cos'è lo Startup Europe Accelerathon?",
    p1:"Lo Startup Europe Accelerathon è un programma di innovazione aperta implementato da Finnova nell'ambito dei Startup Europe Awards di DG Connect, che individua idee innovative finanziabili dall'Unione Europea come LIFE, Green Deal, Horizon Europe e NextGeneration EU.",
    p2:"Il programma segue gli indicatori degli Obiettivi di Sviluppo Sostenibile delle Nazioni Unite, contribuendo agli OSS proposti per ciascuna sfida.",
    stats:[{ v:"500+", l:"Imprese accelerate" },{ v:"1-7M€", l:"Finanziamento potenziale" },{ v:"2016", l:"Anno di inizio" }],
    features:[
      { title:"Innovazione aperta", desc:"Metodologia collaudata dal 2016 per identificare idee dirompenti allineate con l'UE." },
      { title:"Finanziamenti UE", desc:"LIFE, Horizon Europe, Green Deal, NextGeneration EU e altri programmi europei." },
      { title:"Mentoring esperto", desc:"Accompagnamento da parte di esperti in innovazione, sostenibilità e fondi europei." },
      { title:"Riconoscimento", desc:"Premio internazionale con giuria europea e voto popolare nella cerimonia finale." },
    ],
    howTitle:"Come funziona?", howSub:"Un processo strutturato in 5 fasi per portare la tua idea dal concetto al finanziamento europeo.",
    phases:[
      { n:"01", title:"Lancio della sfida", desc:"Viene lanciata una sfida allineata con gli OSS dell'ONU e i programmi di finanziamento dell'UE." },
      { n:"02", title:"Formazione sui Fondi Europei", desc:"Tutti i partecipanti accedono alla piattaforma di formazione ludica EU Training Platform." },
      { n:"03", title:"Mentoring e sviluppo", desc:"I team competono con il supporto e il tutoraggio di esperti in innovazione e finanziamenti europei." },
      { n:"04", title:"Cerimonia finale", desc:"Una giuria internazionale decide insieme al voto del pubblico il team vincitore." },
      { n:"05", title:"Ticket di Accelerazione", desc:"Il vincitore riceve supporto per presentare il proprio progetto a un bando europeo da 1-7 milioni." },
    ],
    accLink:"Accedi a Accelerathon.eu",
    ctaTitle:"Hai un'idea innovativa?", ctaSub:"Iscriviti all'Accelerathon e competi per un ticket di accelerazione per accedere a finanziamenti europei fino a 7 milioni di euro.",
    ctaBtn:"Richiedi maggiori informazioni",
  },
};

const FEAT_ICONS = [Lightbulb, Target, Users2, Trophy];

export default function AceleradoraPage() {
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
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
              <h2 className="text-3xl font-bold text-foreground mb-6">{t.whatTitle}</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">{t.p1}</p>
              <p className="text-muted-foreground leading-relaxed mb-6">{t.p2}</p>
              <div className="grid grid-cols-3 gap-4">{t.stats.map(s=><div key={s.l} className="bg-card border border-border rounded-xl p-4 text-center shadow-card"><div className="text-xl font-extrabold text-accent mb-1">{s.v}</div><p className="text-xs text-muted-foreground">{s.l}</p></div>)}</div>
            </motion.div>
            <motion.div initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} className="grid grid-cols-2 gap-4">
              {t.features.map((f,i)=>{const Icon=FEAT_ICONS[i]||Lightbulb;return(<div key={f.title} className="bg-card border border-border rounded-xl p-5 shadow-card"><div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3"><Icon className="w-5 h-5 text-accent" /></div><h3 className="font-bold text-sm text-foreground mb-1">{f.title}</h3><p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p></div>);})}
            </motion.div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-foreground mb-3">{t.howTitle}</h2>
            <p className="text-primary-foreground/60 max-w-2xl mx-auto">{t.howSub}</p>
          </motion.div>
          <div className="flex flex-col md:flex-row gap-4 max-w-5xl mx-auto">
            {t.phases.map((f,i)=><motion.div key={f.n} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.08 }} className="flex-1 bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl p-5"><div className="text-3xl font-black text-accent/30 mb-2">{f.n}</div><h3 className="font-bold text-primary-foreground mb-2 text-sm">{f.title}</h3><p className="text-xs text-primary-foreground/60 leading-relaxed">{f.desc}</p></motion.div>)}
          </div>
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mt-10">
            <a href="https://www.accelerathon.eu/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-6 py-3 rounded-xl hover:bg-accent/90 transition-all">{t.accLink} <ExternalLink className="w-4 h-4" /></a>
          </motion.div>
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
