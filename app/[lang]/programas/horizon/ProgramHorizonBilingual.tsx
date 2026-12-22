"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ExternalLink, Zap, Microscope, Globe2, Lightbulb } from "lucide-react";

const T = {
  es: {
    badge:"Programa Europeo", h1:"Horizon", h1g:"Europe",
    subtitle:"El principal programa marco de la UE para la financiación de la investigación y la innovación durante el periodo 2021-2027.",
    whatTitle:"¿Qué es Horizon Europe?",
    p1:"Horizon Europe es el principal programa marco de la Unión Europea para la financiación de la investigación y la innovación durante el periodo 2021-2027. Refuerza la base científica y tecnológica de Europa, mejora la capacidad de innovación, impulsa la competitividad industrial y contribuye a abordar los principales retos sociales, económicos y medioambientales.",
    p2:"El programa cuenta con un presupuesto aproximado de ", budget:"95.500 millones de euros",
    stats:[{ v:"95.500 M€", l:"Presupuesto total 2021-2027" },{ v:"3 pilares", l:"Estructura del programa" },{ v:"Consorcio", l:"Forma de participación" },{ v:"Excelencia", l:"Criterio principal" }],
    objTitle:"Objetivos estratégicos",
    objectives:["Fortalecer la excelencia científica y el liderazgo europeo en investigación","Fomentar la innovación y la competitividad industrial","Impulsar soluciones a desafíos globales: cambio climático, salud y digitalización","Promover la cooperación entre centros de investigación, universidades y empresas","Apoyar las prioridades políticas de la UE: Pacto Verde Europeo y transición digital"],
    pillarTitle:"Los tres pilares de Horizon Europe", pillarSub:"El programa se organiza en tres pilares principales que estructuran los tipos de proyectos financiables.",
    pillars:[
      { n:"1", title:"Ciencia Excelente", sub:"Excellent Science", desc:"Fortalece la base científica de la UE y apoya la investigación de frontera. Incluye el European Research Council y las Marie Skłodowska-Curie Actions.", icon:Microscope, color:"from-purple-600 to-indigo-600" },
      { n:"2", title:"Retos Globales y Competitividad Industrial", sub:"Global Challenges & European Industrial Competitiveness", desc:"Financia proyectos colaborativos destinados a abordar grandes retos sociales: salud, cultura, seguridad civil, digitalización, clima y alimentación.", icon:Globe2, color:"from-blue-600 to-cyan-600" },
      { n:"3", title:"Europa Innovadora", sub:"Innovative Europe", desc:"Impulsa innovaciones disruptivas y apoya el crecimiento de empresas innovadoras a través del European Innovation Council.", icon:Lightbulb, color:"from-orange-500 to-amber-500" },
    ],
    criteria:"Criterios de evaluación", criteriaItems:["Excelencia científica","Impacto potencial","Calidad de la implementación"],
    projBadge:"Nuestra participación", projTitle:"Proyectos Horizon Europe de Finnova",
    projSub:"La Fundación Finnova participa en proyectos de investigación e innovación financiados por Horizon Europe.",
    consortium:"Consorcio", visitWeb:"Visitar web del proyecto",
    ctaTitle:"¿Quieres participar en un proyecto Horizon Europe?",
    ctaSub:"Nuestro equipo de expertos puede ayudarte a diseñar una propuesta ganadora y a encontrar los socios adecuados.",
    ctaBtn:"Contactar con nuestro equipo",
  },
  en: {
    badge:"European Programme", h1:"Horizon", h1g:"Europe",
    subtitle:"The EU's main framework programme for funding research and innovation during the 2021-2027 period.",
    whatTitle:"What is Horizon Europe?",
    p1:"Horizon Europe is the EU's main framework programme for funding research and innovation during the 2021-2027 period. It strengthens Europe's scientific and technological base, improves innovation capacity, drives industrial competitiveness and contributes to addressing major social, economic and environmental challenges.",
    p2:"The programme has a budget of approximately ", budget:"€95.5 billion",
    stats:[{ v:"€95.5B", l:"Total budget 2021-2027" },{ v:"3 pillars", l:"Programme structure" },{ v:"Consortium", l:"Participation form" },{ v:"Excellence", l:"Main criterion" }],
    objTitle:"Strategic objectives",
    objectives:["Strengthen scientific excellence and European leadership in research","Foster innovation and industrial competitiveness","Drive solutions to global challenges: climate change, health and digitalisation","Promote cooperation between research centres, universities and companies","Support EU policy priorities: European Green Deal and digital transition"],
    pillarTitle:"The three pillars of Horizon Europe", pillarSub:"The programme is organised into three main pillars that structure the types of fundable projects.",
    pillars:[
      { n:"1", title:"Excellent Science", sub:"Ciencia Excelente", desc:"Strengthens the EU's scientific base and supports frontier research. Includes the European Research Council and Marie Skłodowska-Curie Actions.", icon:Microscope, color:"from-purple-600 to-indigo-600" },
      { n:"2", title:"Global Challenges & European Industrial Competitiveness", sub:"Retos Globales y Competitividad Industrial", desc:"Funds collaborative projects to address major social challenges: health, culture, civil security, digitalisation, climate and food.", icon:Globe2, color:"from-blue-600 to-cyan-600" },
      { n:"3", title:"Innovative Europe", sub:"Europa Innovadora", desc:"Drives disruptive innovations and supports the growth of innovative companies through the European Innovation Council.", icon:Lightbulb, color:"from-orange-500 to-amber-500" },
    ],
    criteria:"Evaluation criteria", criteriaItems:["Scientific excellence","Potential impact","Quality of implementation"],
    projBadge:"Our participation", projTitle:"Finnova Horizon Europe Projects",
    projSub:"Finnova Foundation participates in research and innovation projects funded by Horizon Europe.",
    consortium:"Consortium", visitWeb:"Visit project website",
    ctaTitle:"Want to participate in a Horizon Europe project?",
    ctaSub:"Our expert team can help you design a winning proposal and find the right partners for your consortium.",
    ctaBtn:"Contact our team",
  },
fr: {
    badge:"Programme Européen", h1:"Horizon", h1g:"Europe",
    subtitle:"Le principal programme-cadre de l'UE pour le financement de la recherche et de l'innovation pour la période 2021-2027.",
    whatTitle:"Qu'est-ce qu'Horizon Europe ?",
    p1:"Horizon Europe est le principal programme-cadre de l'Union européenne pour le financement de la recherche et de l'innovation pour la période 2021-2027. Il renforce la base scientifique et technologique de l'Europe, améliore la capacité d'innovation, stimule la compétitivité industrielle et contribue à relever les grands défis sociaux, économiques et environnementaux.",
    p2:"Le programme dispose d'un budget d'environ ", budget:"95 500 millions d'euros",
    stats:[{ v:"95 500 M€", l:"Budget total 2021-2027" },{ v:"3 piliers", l:"Structure du programme" },{ v:"Consortium", l:"Forme de participation" },{ v:"Excellence", l:"Critère principal" }],
    objTitle:"Objectifs stratégiques",
    objectives:["Renforcer l'excellence scientifique et le leadership européen dans la recherche","Favoriser l'innovation et la compétitivité industrielle","Promouvoir des solutions aux défis mondiaux: changement climatique, santé et numérisation","Encourager la coopération entre les centres de recherche, les universités et les entreprises","Soutenir les priorités politiques de l'UE: le Pacte vert européen et la transition numérique"],
    pillarTitle:"Les trois piliers d'Horizon Europe", pillarSub:"Le programme est structuré autour de trois piliers principaux qui organisent les types de projets finançables.",
    pillars:[
      { n:"1", title:"Science Excellente", sub:"Excellent Science", desc:"Renforce la base scientifique de l'UE et soutient la recherche de pointe. Comprend le Conseil européen de la recherche et les Actions Marie Skłodowska-Curie.", icon:Microscope, color:"from-purple-600 to-indigo-600" },
      { n:"2", title:"Défis Mondiaux et Competitivité Industrielle", sub:"Global Challenges & European Industrial Competitiveness", desc:"Finance des projets collaboratifs visant à relever de grands défis sociétaux: santé, culture, sécurité civile, numérisation, climat et alimentation.", icon:Globe2, color:"from-blue-600 to-cyan-600" },
      { n:"3", title:"Europe Innovante", sub:"Innovative Europe", desc:"Stimule les innovations de rupture et soutient la croissance des entreprises innovantes grâce au Conseil européen de l'innovation.", icon:Lightbulb, color:"from-orange-500 to-amber-500" },
    ],
    criteria:"Critères d'évaluation", criteriaItems:["Excellence scientifique","Impact potentiel","Qualité de la mise en œuvre"],
    projBadge:"Notre participation", projTitle:"Projets Horizon Europe de Finnova",
    projSub:"La Fondation Finnova participe à des projets de recherche et d'innovation financés par Horizon Europe.",
    consortium:"Consortium", visitWeb:"Visiter le site du projet",
    ctaTitle:"Vous souhaitez participer à un projet Horizon Europe ?",
    ctaSub:"Notre équipe d'experts peut vous aider à concevoir une proposition gagnante et à trouver les bons partenaires.",
    ctaBtn:"Contacter notre équipe",
  },
it: {
    badge:"Programma Europeo", h1:"Horizon", h1g:"Europe",
    subtitle:"Il principale programma quadro dell'UE per il finanziamento della ricerca e dell'innovazione per il periodo 2021-2027.",
    whatTitle:"Cos'è Horizon Europe?",
    p1:"Horizon Europe è il principale programma quadro dell'Unione Europea per il finanziamento della ricerca e dell'innovazione per il periodo 2021-2027. Rafforza la base scientifica e tecnologica dell'Europa, migliora la capacità di innovazione, stimola la competitività industriale e contribuisce ad affrontare le principali sfide sociali, economiche e ambientali.",
    p2:"Il programma dispone di un bilancio di circa ", budget:"95.500 milioni di euro",
    stats:[{ v:"95.500 M€", l:"Budget totale 2021-2027" },{ v:"3 pilastri", l:"Struttura del programma" },{ v:"Consorzio", l:"Forma di partecipazione" },{ v:"Eccellenza", l:"Criterio principal" }],
    objTitle:"Obiettivi strategici",
    objectives:["Rafforzare l'eccellenza scientifica e la leadership europea nella ricerca","Favorire l'innovazione e la competitività industriale","Promuovere soluzioni alle sfide globali: cambiamento economico, salute e digitalizzazione","Incoraggiare la cooperazione tra centri di ricerca, università e imprese","Sostenere le priorità politiche dell'UE: il Green Deal europeo e la transizione digitale"],
    pillarTitle:"I tre pilastri di Horizon Europe", pillarSub:"Il programma si articola in tre pilastri principali che strutturano i tipi di progetti finanziabili.",
    pillars:[
      { n:"1", title:"Scienza Eccellente", sub:"Excellent Science", desc:"Rafforza la base scientifica dell'UE e sostiene la ricerca di frontiera. Include il Consiglio europeo della ricerca e le azioni Marie Skłodowska-Curie.", icon:Microscope, color:"from-purple-600 to-indigo-600" },
      { n:"2", title:"Sfide Globali e Competitività Industriale", sub:"Global Challenges & European Industrial Competitiveness", desc:"Finanzia progetti collaborativi volti ad affrontare le principali sfide sociali: salute, cultura, sicurezza civile, digitalizzazione, clima e alimentazione.", icon:Globe2, color:"from-blue-600 to-cyan-600" },
      { n:"3", title:"Europa Innovativa", sub:"Innovative Europe", desc:"Promuove innovazioni dirompenti e sostiene la crescita di imprese innovative attraverso il Consiglio europeo dell'innovazione.", icon:Lightbulb, color:"from-orange-500 to-amber-500" },
    ],
    criteria:"Criteri di valutazione", criteriaItems:["Eccellenza scientifica","Impatto potenziale","Qualità dell'attuazione"],
    projBadge:"La nostra partecipazione", projTitle:"Progetti Horizon Europe di Finnova",
    projSub:"La Fondazione Finnova partecipa a progetti di ricerca e innovazione finanziati da Horizon Europe.",
    consortium:"Consorzio", visitWeb:"Visita il sito del progetto",
    ctaTitle:"Vuoi partecipare a un progetto Horizon Europe?",
    ctaSub:"Il nostro team di esperti può aiutarti a progettare una proposta vincente e a trovare i partner giusti.",
    ctaBtn:"Contatta il nostro team",
  },
};

interface P { id:string; title:string; codigo?:string; programa?:string; periodo?:string; presupuesto?:string; cofinanciacion?:string; coordinador?:string; descripcion?:string; detalle?:string; tags?:string[]; socios?:string[]; nsocios?:string; web?:string; logo?:string; logoWide?:string; }

export default function ProgramHorizonBilingual({ projects }: { projects: P[] }) {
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
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="max-w-4xl mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{t.whatTitle}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">{t.p1}</p>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.p2}<span className="font-semibold text-foreground">{t.budget}</span>.</p>
          </motion.div>
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ delay:0.2 }} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {t.stats.map((s,i)=><div key={i} className="bg-card border border-border rounded-xl p-6 text-center shadow-card"><div className="text-2xl font-extrabold text-accent mb-2">{s.v}</div><p className="text-sm text-muted-foreground">{s.l}</p></div>)}
          </motion.div>
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="bg-card border border-border rounded-2xl p-8 shadow-card">
            <h3 className="text-xl font-bold text-foreground mb-6">{t.objTitle}</h3>
            <div className="grid md:grid-cols-2 gap-4">{t.objectives.map((obj,i)=><div key={i} className="flex items-start gap-3"><div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5"><div className="w-2 h-2 rounded-full bg-accent" /></div><p className="text-sm text-muted-foreground">{obj}</p></div>)}</div>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">{t.pillarTitle}</h2>
            <p className="text-primary-foreground/60 max-w-2xl mx-auto">{t.pillarSub}</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {t.pillars.map((pilar,i)=>{const Icon=pilar.icon;return(<motion.div key={pilar.n} initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ delay:i*0.1 }} className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl overflow-hidden"><div className={`bg-gradient-to-r ${pilar.color} p-6`}><div className="text-5xl font-black text-white/20 mb-2">{pilar.n}</div><h3 className="text-lg font-bold text-white leading-tight">{pilar.title}</h3><p className="text-white/60 text-xs mt-1">{pilar.sub}</p></div><div className="p-6"><p className="text-primary-foreground/70 text-sm leading-relaxed">{pilar.desc}</p></div></motion.div>);})}
          </div>
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="mt-10 bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl p-6">
            <h3 className="text-primary-foreground font-semibold mb-3">{t.criteria}</h3>
            <div className="flex flex-wrap gap-4">{t.criteriaItems.map(c=><div key={c} className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent" /><span className="text-primary-foreground/70 text-sm">{c}</span></div>)}</div>
          </motion.div>
        </div>
      </section>
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="h-px w-12 bg-accent" /><span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.projBadge}</span><div className="h-px w-12 bg-accent" /></div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.projTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.projSub}</p>
          </motion.div>
          <div className="space-y-8">{projects.map((p,i)=>(
            <motion.div key={p.id} initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ delay:i*0.1 }} className="bg-card border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all">
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 border border-blue-200 flex items-center justify-center shrink-0">
                    {p.logoWide || p.logo ? <img src={p.logoWide ?? p.logo} alt={p.title} className="max-h-12 max-w-full object-contain" loading="lazy" /> : <Zap className="w-10 h-10 text-blue-600" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3"><h3 className="text-xl font-bold text-foreground">{p.title}</h3>{p.programa && <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full">🇪🇺 {p.programa}</span>}</div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {p.codigo && <span className="text-xs font-mono bg-muted/80 text-muted-foreground font-semibold px-3 py-1 rounded-full border border-border/50">ID: {p.codigo}</span>}
                      {p.periodo && <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">📅 {p.periodo}</span>}
                      {p.presupuesto && <span className="text-xs bg-accent/10 text-accent font-semibold px-3 py-1 rounded-full">💰 {p.presupuesto}</span>}
                      {p.coordinador && <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">🏛️ {p.coordinador}</span>}
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-3">{p.descripcion}</p>
                    {p.tags && <div className="flex flex-wrap gap-2 mt-4">{p.tags.map(tag=><span key={tag} className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-md font-medium">{tag}</span>)}</div>}
                    {p.socios && <div className="mt-4 pt-4 border-t border-border"><p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">{t.consortium}</p><p className="text-sm text-muted-foreground">{p.socios.join(" · ")}</p></div>}
                    {p.web && <a href={p.web} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 text-sm text-accent hover:underline font-medium">{t.visitWeb} <ExternalLink className="w-3.5 h-3.5" /></a>}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}</div>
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
