"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ExternalLink, Leaf } from "lucide-react";

const T = {
  es: {
    badge: "Programa Europeo", h1: "Programa", h1g: "LIFE",
    subtitle: "El único instrumento financiero de la UE dedicado exclusivamente al medio ambiente y la acción por el clima para el período 2021-2027.",
    whatTitle: "¿Qué es el Programa LIFE?",
    p1: "El Programa LIFE es el único instrumento financiero de la Unión Europea dedicado, de forma exclusiva, al medio ambiente y a la acción por el clima para el periodo 2021-2027. A lo largo de su historia, ha impulsado un cambio fundamental en el medio ambiente y en la vida de las personas con más de 6.000 proyectos a nivel local.",
    p2: "Su objetivo general es ser uno de los principales contribuyentes al Pacto Verde Europeo, buscando transformar a la UE en una sociedad justa, próspera y con una economía climáticamente neutra en 2050. Para este periodo, el programa cuenta con una dotación financiera total de ",
    budget: "5.432 millones de euros",
    p3: "Este programa está dividido en dos subprogramas: uno orientado al medioambiente (75%) y otro destinado a la acción por el clima (25%).",
    stats: [{ v:"5.432 M€", l:"Presupuesto total 2021-2027" },{ v:"+6.000", l:"Proyectos financiados" },{ v:"2021–2027", l:"Periodo de aplicación" },{ v:"60%", l:"Cofinanciación típica" }],
    subTitle: "Subprogramas", subSub: "El Programa LIFE se estructura en dos grandes subprogramas con áreas prioritarias diferenciadas.",
    subs: [
      { title:"Medio Ambiente", budget:"3.488 M€", cofin:"60% costes subvencionables (75% para Naturaleza y Biodiversidad)", benef:"Consorcios formados por universidades, centros tecnológicos, entidades públicas, pymes, ONGs y startups", color:"from-green-600 to-teal-600", border:"border-green-200", areas:[
        { name:"Naturaleza y Biodiversidad", budget:"2.143 M€", desc:"Protección y restauración de la naturaleza de Europa, detener y revertir la pérdida de biodiversidad." },
        { name:"Economía Circular y Calidad de Vida", budget:"1.345 M€", desc:"Facilitar la transición hacia una economía sostenible, circular, libre de tóxicos y eficiente en energía." },
      ]},
      { title:"Acción por el Clima", budget:"1.944 M€", cofin:"60% costes subvencionables (hasta 95% para acciones de coordinación)", benef:"Universidades, centros de investigación, pymes, startups, entidades sociales y organismos públicos", color:"from-blue-600 to-cyan-600", border:"border-blue-200", areas:[
        { name:"Mitigación y Adaptación al Cambio Climático", budget:"947 M€", desc:"Apoya la aplicación del marco de política climática de la UE para 2030 y la neutralidad climática para 2050." },
        { name:"Transición hacia las Energías Limpias", budget:"997 M€", desc:"Estimular inversiones y acelerar el despliegue tecnológico para energías renovables." },
      ]},
    ],
    call: "📅 Próxima convocatoria:", callDate: "septiembre – octubre de 2026",
    resourceTitle: "Recursos y formación", resourceSub: "Vídeos informativos del Programa LIFE",
    ytLabel: "Ver en YouTube",
    projBadge: "Nuestra participación", projTitle: "Proyectos LIFE de Finnova",
    projSub: "La Fundación Finnova participa activamente en proyectos financiados por el programa LIFE en áreas de medioambiente, biodiversidad y energía.",
    consortium: "Consorcio", moreInfo: "Más información",
    ctaTitle: "¿Tienes un proyecto para el Programa LIFE?",
    ctaSub: "Nuestro equipo de expertos en fondos europeos puede ayudarte a diseñar, desarrollar y gestionar tu propuesta.",
    ctaBtn: "Solicitar asesoramiento",
    startLabel: "Inicio:",
  },
  en: {
    badge: "European Programme", h1: "LIFE", h1g: "Programme",
    subtitle: "The only EU financial instrument exclusively dedicated to the environment and climate action for the 2021-2027 period.",
    whatTitle: "What is the LIFE Programme?",
    p1: "The LIFE Programme is the only EU financial instrument exclusively dedicated to the environment and climate action for the 2021-2027 period. Over its history, it has driven fundamental change in the environment and people's lives through more than 6,000 projects at local level.",
    p2: "Its overall objective is to be one of the main contributors to the European Green Deal, seeking to transform the EU into a fair, prosperous society with a climate-neutral economy by 2050. For this period, the programme has a total financial allocation of ",
    budget: "€5.432 billion",
    p3: "The programme is divided into two sub-programmes: one focused on the environment (75%) and one dedicated to climate action (25%).",
    stats: [{ v:"€5.432B", l:"Total budget 2021-2027" },{ v:"+6,000", l:"Funded projects" },{ v:"2021–2027", l:"Implementation period" },{ v:"60%", l:"Typical co-funding" }],
    subTitle: "Sub-programmes", subSub: "The LIFE Programme is structured into two major sub-programmes with distinct priority areas.",
    subs: [
      { title:"Environment", budget:"€3.488B", cofin:"60% of eligible costs (75% for Nature & Biodiversity priority projects)", benef:"Consortia comprising universities, technology centres, public or mixed entities, SMEs, cooperatives, NGOs and startups", color:"from-green-600 to-teal-600", border:"border-green-200", areas:[
        { name:"Nature & Biodiversity", budget:"€2.143B", desc:"Protection and restoration of Europe's nature, stopping and reversing biodiversity loss." },
        { name:"Circular Economy & Quality of Life", budget:"€1.345B", desc:"Facilitating the transition to a sustainable, circular, toxics-free, energy-efficient and climate-resilient economy." },
      ]},
      { title:"Climate Action", budget:"€1.944B", cofin:"60% of eligible costs (up to 95% for coordination and support actions)", benef:"Universities, research centres, SMEs, startups, social entities, energy cooperatives and public bodies", color:"from-blue-600 to-cyan-600", border:"border-blue-200", areas:[
        { name:"Climate Change Mitigation & Adaptation", budget:"€947M", desc:"Supports the implementation of the EU's 2030 climate policy framework and the 2050 climate neutrality target." },
        { name:"Clean Energy Transition", budget:"€997M", desc:"Stimulate investment and accelerate the deployment of renewable energy technologies and new business models." },
      ]},
    ],
    call: "📅 Next call:", callDate: "September – October 2026",
    resourceTitle: "Resources & training", resourceSub: "Informational videos about the LIFE Programme",
    ytLabel: "Watch on YouTube",
    projBadge: "Our participation", projTitle: "Finnova LIFE Projects",
    projSub: "Finnova Foundation actively participates in projects funded by the LIFE programme in the areas of environment, biodiversity and energy.",
    consortium: "Consortium", moreInfo: "More information",
    ctaTitle: "Do you have a project for the LIFE Programme?",
    ctaSub: "Our team of European funds experts can help you design, develop and manage your proposal.",
    ctaBtn: "Request advice",
    startLabel: "Start:",
  },
fr: {
    badge: "Programme Européen", h1: "Programme", h1g: "LIFE",
    subtitle: "Le seul instrument financier de l'UE exclusivement dédié à l'environnement et à l'action pour le climat pour la période 2021-2027.",
    whatTitle: "Qu'est-ce que le Programme LIFE ?",
    p1: "Le Programme LIFE est le seul instrument financier de l'Union européenne exclusivement dédié à l'environnement et à l'action pour le climat pour la période 2021-2027. Tout au long de son histoire, il a impulsé un changement fondamental dans l'environnement et dans la vie des personnes avec plus de 6 000 projets au niveau local.",
    p2: "Son objectif général est d'être l'un des principaux contributeurs au Pacte vert européen, cherchant à transformer l'UE en une société juste, prospère et dotée d'une économie climatiquement neutre en 2050. Pour cette période, le programme dispose d'une dotation financière totale de ",
    budget: "5 432 millions d'euros",
    p3: "Ce programme est divisé en deux sous-programmes : l'un orienté vers l'environnement (75 %) et l'autre destiné à l'action pour le climat (25 %).",
    stats: [{ v:"5 432 M€", l:"Budget total 2021-2027" },{ v:"+6 000", l:"Projets financés" },{ v:"2021–2027", l:"Période d'application" },{ v:"60%", l:"Cofinancement typique" }],
    subTitle: "Sous-programmes", subSub: "Le Programme LIFE est structuré en deux grands sous-programmes avec des domaines prioritaires différenciés.",
    subs: [
      { title:"Environnement", budget:"3 488 M€", cofin:"60% des coûts admissibles (75% pour la Nature et la Biodiversité)", benef:"Consortiums formés par des universités, des centres technologiques, des entités publiques, des PME, des ONG et des startups", color:"from-green-600 to-teal-600", border:"border-green-200", areas:[
        { name:"Nature et Biodiversité", budget:"2 143 M€", desc:"Protection et restauration de la nature en Europe, arrêter et inverser la perte de biodiversité." },
        { name:"Économie Circulaire et Qualité de Vie", budget:"1 345 M€", desc:"Faciliter la transition vers une économie durable, circulaire, sans produits toxiques et efficace en énergie." },
      ]},
      { title:"Action pour le Climat", budget:"1 944 M€", cofin:"60% des coûts admissibles (jusqu'à 95% pour les actions de coordination)", benef:"Universités, centres de recherche, PME, startups, entités sociales et organismes publics", color:"from-blue-600 to-cyan-600", border:"border-blue-200", areas:[
        { name:"Atténuation et Adaptation au Changement Climatique", budget:"947 M€", desc:"Soutient l'application du cadre de politique climatique de l'UE pour 2030 et la neutralité climatique pour 2050." },
        { name:"Transition vers les Énergies Propres", budget:"997 M€", desc:"Stimuler les investissements et accélérer le déploiement technologique pour les énergies renouvelables." },
      ]},
    ],
    call: "📅 Prochain appel :", callDate: "septembre – octobre 2026",
    resourceTitle: "Ressources et formation", resourceSub: "Vidéos informatives du Programme LIFE",
    ytLabel: "Voir sur YouTube",
    projBadge: "Notre participation", projTitle: "Projets LIFE de Finnova",
    projSub: "La Fondation Finnova participe activement aux projets financés par le programme LIFE dans les domaines de l'environnement, de la biodiversité et de l'énergie.",
    consortium: "Consortium", moreInfo: "Plus d'informations",
    ctaTitle: "Avez-vous un projet pour le Programme LIFE ?",
    ctaSub: "Notre équipe d'experts en fonds européens peut vous aider à concevoir, développer et gérer votre proposition.",
    ctaBtn: "Demander conseil",
    startLabel: "Début :",
  },
it: {
    badge: "Programma Europeo", h1: "Programma", h1g: "LIFE",
    subtitle: "L'unico strumento finanziario dell'UE dedicato esclusivamente all'ambiente e all'azione per il clima per il periodo 2021-2027.",
    whatTitle: "Cos'è il Programma LIFE?",
    p1: "Il Programma LIFE è l'unico strumento finanziario dell'Unione Europea dedicato, in modo esclusivo, all'ambiente e all'azione per il clima per il periodo 2021-2027. Nel corso della sua storia, ha promosso un cambiamento fondamentale nell'ambiente e nella vita delle persone con oltre 6.000 progetti a livello locale.",
    p2: "Il suo obiettivo generale è quello di essere uno dei principali contributori al Green Deal europeo, cercando di trasformare l'UE in una società giusta, prospera e con un'economia neutrale dal punto di vista climatico nel 2050. Per questo periodo, il programma ha una dotazione finanziaria totale di ",
    budget: "5.432 milioni di euro",
    p3: "Questo programma è suddiviso in due sottoprogrammi: uno orientato all'ambiente (75%) e l'altro destinato all'azione per il clima (25%).",
    stats: [{ v:"5.432 M€", l:"Budget totale 2021-2027" },{ v:"+6.000", l:"Progetti finanziati" },{ v:"2021–2027", l:"Periodo di applicazione" },{ v:"60%", l:"Cofinanziamento tipico" }],
    subTitle: "Sottoprogrammi", subSub: "Il Programma LIFE è strutturato in due grandi sottoprogrammi con aree prioritarie differenziate.",
    subs: [
      { title:"Ambiente", budget:"3.488 M€", cofin:"60% dei costi ammissibili (75% per Natura e Biodiversità)", benef:"Consorzi formati da università, centri tecnologici, enti pubblici, PMI, ONG e startup", color:"from-green-600 to-teal-600", border:"border-green-200", areas:[
        { name:"Natura e Biodiversità", budget:"2.143 M€", desc:"Protezione e ripristino della natura in Europa, arrestare e invertire la perdita di biodiversità." },
        { name:"Economia Circolare e Qualità della Vita", budget:"1.345 M€", desc:"Facilitare la transizione verso un'economia sostenibile, circolare, priva di sostanze tossiche ed efficiente dal punto di vista energetico." },
      ]},
      { title:"Azione per il Clima", budget:"1.944 M€", cofin:"60% dei costi ammissibili (fino al 95% per azioni di coordinamento)", benef:"Università, centri di ricerca, PMI, startup, enti sociali e organismi pubblici", color:"from-blue-600 to-cyan-600", border:"border-blue-200", areas:[
        { name:"Mitigazione e Adattamento al Cambiamento Climatico", budget:"947 M€", desc:"Supporta l'attuazione del quadro politico dell'UE per il clima per il 2030 e la neutralità climatica entro il 2050." },
        { name:"Transizione verso l'Energia Pulita", budget:"997 M€", desc:"Stimolare gli investimenti e accelerare la diffusione tecnologica per le energie rinnovabili." },
      ]},
    ],
    call: "📅 Prossimo bando:", callDate: "settembre – ottobre 2026",
    resourceTitle: "Risorse e formazione", resourceSub: "Video informativi del Programma LIFE",
    ytLabel: "Guarda su YouTube",
    projBadge: "La nostra partecipazione", projTitle: "Progetti LIFE di Finnova",
    projSub: "La Fondazione Finnova partecipa attivamente a progetti finanziati dal programma LIFE nei settori dell'ambiente, della biodiversità e dell'energia.",
    consortium: "Consorzio", moreInfo: "Maggiori informazioni",
    ctaTitle: "Hai un progetto per il Programma LIFE?",
    ctaSub: "Il nostro team di esperti in fondi europei può aiutarti a progettare, sviluppare e gestire la tua proposta.",
    ctaBtn: "Richiedi consulenza",
    startLabel: "Inizio:",
  },
};

interface P { id:string; title:string; codigo?:string; presupuesto?:string; cofinanciacion?:string; duracion?:string; inicio?:string; descripcion?:string; detalle?:string; socios?:string[]; nsocios?:string; web?:string; logo?:string; logoWide?:string; }

export default function ProgramLifeBilingual({ projects }: { projects: P[] }) {
  const pathname = usePathname();
  const lang = (pathname?.includes("/en/") ? "en" : (pathname?.includes("/fr/") ? "fr" : (pathname?.includes("/it/") ? "it" : "es"))) as "es" | "en" | "fr" | "it";
  const t = T[lang];

  return (
    <>
      <section className="bg-hero-gradient py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.6 }} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4"><div className="h-px w-12 bg-accent" /><span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.badge}</span></div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">{t.h1} <span className="text-gradient">{t.h1g}</span></h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">{t.subtitle}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{t.whatTitle}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">{t.p1}</p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{t.p2}<span className="font-semibold text-foreground">{t.budget}</span>.</p>
            <p className="text-muted-foreground leading-relaxed">{t.p3}</p>
          </motion.div>
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ delay:0.2 }} className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {t.stats.map((s,i)=><div key={i} className="bg-card border border-border rounded-xl p-6 text-center shadow-card"><div className="text-2xl font-extrabold text-accent mb-2">{s.v}</div><p className="text-sm text-muted-foreground">{s.l}</p></div>)}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.subTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.subSub}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {t.subs.map((sub,i)=>(
              <motion.div key={sub.title} initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ delay:i*0.1 }} className={`bg-card border ${sub.border} rounded-2xl overflow-hidden shadow-card`}>
                <div className={`bg-gradient-to-r ${sub.color} p-6 text-white`}>
                  <h3 className="text-xl font-bold mb-1">{sub.title}</h3>
                  <p className="text-white/80 text-sm">{lang === "en" ? "Budget:" : "Presupuesto:"} <strong>{sub.budget}</strong></p>
                </div>
                <div className="p-6 space-y-4">
                  <div><p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">{lang === "en" ? "Co-financing" : "Cofinanciación"}</p><p className="text-sm text-foreground">{sub.cofin}</p></div>
                  <div><p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">{lang === "en" ? "Beneficiaries" : "Beneficiarios"}</p><p className="text-sm text-muted-foreground">{sub.benef}</p></div>
                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{lang === "en" ? "Priority areas" : "Áreas prioritarias"}</p>
                    {sub.areas.map(a=><div key={a.name} className="rounded-lg bg-muted/50 p-3"><div className="flex justify-between items-start gap-2 mb-1"><p className="text-sm font-semibold text-foreground">{a.name}</p>{a.budget && <span className="text-xs bg-accent/10 text-accent font-semibold px-2 py-0.5 rounded-full whitespace-nowrap">{a.budget}</span>}</div><p className="text-xs text-muted-foreground">{a.desc}</p></div>)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="mt-8 bg-accent/10 border border-accent/20 rounded-xl p-6 text-center">
            <p className="text-foreground font-semibold text-lg">{t.call} <span className="text-accent">{t.callDate}</span></p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="text-center mb-10">
            <h2 className="text-2xl font-bold text-primary-foreground mb-2">{t.resourceTitle}</h2>
            <p className="text-primary-foreground/60">{t.resourceSub}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              { href:"https://www.youtube.com/watch?v=TcjcY40YVio", title:"EU Life Info Days 2026" },
              { href:"https://www.youtube.com/watch?v=CuovwpwuOzM", title:"LIFE Programme – protecting the environment and climate" },
            ].map(v=>(
              <a key={v.href} href={v.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-xl p-5 hover:bg-primary-foreground/20 transition-all group">
                <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shrink-0"><svg className="w-5 h-5 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
                <div><p className="text-primary-foreground font-semibold text-sm group-hover:text-accent transition-colors">{v.title}</p><p className="text-primary-foreground/50 text-xs flex items-center gap-1 mt-0.5">{t.ytLabel} <ExternalLink className="w-3 h-3" /></p></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="h-px w-12 bg-accent" /><span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.projBadge}</span><div className="h-px w-12 bg-accent" /></div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.projTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.projSub}</p>
          </motion.div>
          <div className="space-y-8">
            {projects.map((p,i)=>(
              <motion.div key={p.id} initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ delay:i*0.1 }} className="bg-card border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all">
                <div className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-green-100 to-teal-100 border border-green-200 flex items-center justify-center shrink-0">
                      {p.logoWide || p.logo ? <img src={p.logoWide ?? p.logo} alt={p.title} className="max-h-12 max-w-full object-contain" loading="lazy" /> : <Leaf className="w-10 h-10 text-green-600" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-3">{p.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {p.codigo && <span className="text-xs font-mono bg-muted/80 text-muted-foreground font-semibold px-3 py-1 rounded-full border border-border/50">ID: {p.codigo}</span>}
                        {p.presupuesto && <span className="text-xs bg-accent/10 text-accent font-semibold px-3 py-1 rounded-full">💰 {p.presupuesto}</span>}
                        {p.cofinanciacion && <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full">🇪🇺 {p.cofinanciacion}</span>}
                        {p.duracion && <span className="text-xs bg-muted text-muted-foreground font-medium px-3 py-1 rounded-full">⏱ {p.duracion}</span>}
                        {p.inicio && <span className="text-xs bg-muted text-muted-foreground font-medium px-3 py-1 rounded-full">📅 {t.startLabel} {p.inicio}</span>}
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-4">{p.descripcion}</p>
                      <p className="text-muted-foreground leading-relaxed text-sm">{p.detalle}</p>
                      {p.socios && <div className="mt-4 pt-4 border-t border-border"><p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">{t.consortium} {p.nsocios ? `(${p.nsocios})` : ""}</p><p className="text-sm text-muted-foreground">{p.socios.join(" · ")}</p></div>}
                      {p.web && <a href={p.web} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 text-sm text-accent hover:underline font-medium">{t.moreInfo} <ExternalLink className="w-3.5 h-3.5" /></a>}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">{t.ctaTitle}</h2>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">{t.ctaSub}</p>
            <a href={`/${lang}/#contacto`} className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">{t.ctaBtn}</a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
