"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FileText, CheckCircle2, Globe2, Scale, Megaphone, BarChart3, TrendingUp } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const CONTENT = {
  es: {
    badge: "Servicios", h1a: "Consultoría", h1b: "Europea",
    subtitle: "Expertos en programas de financiación europeos: redacción de propuestas, gestión de proyectos y comunicación. Más de 15 años transformando ideas en proyectos financiados por la UE.",
    introTitle: "Expertos en fondos europeos a tu servicio",
    introP1: "La Fundación Finnova proporciona expertise en programas de financiación europeos, con particular experiencia en Horizon Europe, EIC Accelerator, LIFE, Interreg, CERV y Erasmus+. Desarrollamos campañas de comunicación y diseminación, promovemos proyectos y llegamos a grupos clave para generar participación entre el público europeo.",
    introP2: "Desde la dimensión regulatoria, nos especializamos en lobbying y advocacy, defendiendo y representando los intereses de nuestros clientes en las instituciones europeas.",
    stats: [{ v:"15+", l:"Años de experiencia" },{ v:"200+", l:"Propuestas redactadas" },{ v:"9", l:"Sellos de Excelencia CE" },{ v:"3", l:"Instrumentos PYME aprobados" }],
    areasTitle: "Áreas de servicio", areasSub: "Una oferta integral para acompañarte en todo el ciclo de vida de tus proyectos europeos.",
    areas: [
      { title:"Redacción de Propuestas", desc:"Co-redacción de propuestas para diferentes programas europeos para el sector público y privado. Formación, apoyo y acompañamiento en la elaboración de proyectos." },
      { title:"Análisis de Mercado y Modelos de Negocio", desc:"Apoyo en la creación de nuevos modelos de negocio sostenibles y efectivos basados en investigación de mercado para internacionalización." },
      { title:"Asesoría Legal y Regulatoria", desc:"Análisis de marcos legales y regulatorios europeos y nacionales. Evaluación de barreras y oportunidades legales y requisitos de certificación." },
      { title:"Diseminación y Comunicación", desc:"Difusión de contenidos a través de medios impresos y audiovisuales. Estrategias de comunicación para maximizar el impacto social de los proyectos europeos." },
      { title:"Actividades de Explotación", desc:"Apoyo en la transferencia de resultados de proyectos al mercado. Estrategias de escalado y comercialización de innovaciones financiadas por la UE." },
      { title:"Gestión de Proyectos", desc:"Coordinación integral de proyectos europeos: reporting, gestión financiera, relaciones con la Comisión Europea y con los socios del consorcio." },
    ],
    ctaTitle: "¿Tienes un proyecto europeo en mente?",
    ctaSub: "Nuestro equipo de consultores te acompaña desde la idea inicial hasta la aprobación y ejecución del proyecto.",
    ctaBtn: "Solicitar consulta gratuita",
  },
  en: {
    badge: "Services", h1a: "European", h1b: "Consultancy",
    subtitle: "Experts in European funding programmes: proposal writing, project management and communication. Over 15 years transforming ideas into EU-funded projects.",
    introTitle: "European funds experts at your service",
    introP1: "Finnova Foundation provides expertise in European funding programmes, with particular experience in Horizon Europe, EIC Accelerator, LIFE, Interreg, CERV and Erasmus+. We develop communication and dissemination campaigns, promote projects and reach key groups to generate participation among the European public.",
    introP2: "From the regulatory dimension, we specialise in lobbying and advocacy, defending and representing the interests of our clients before European institutions.",
    stats: [{ v:"15+", l:"Years of experience" },{ v:"200+", l:"Proposals written" },{ v:"9", l:"CE Seals of Excellence" },{ v:"3", l:"SME instruments approved" }],
    areasTitle: "Service areas", areasSub: "A comprehensive offer to support you throughout the entire lifecycle of your European projects.",
    areas: [
      { title:"Proposal Writing", desc:"Co-writing of proposals for different European programmes for the public and private sector. Training, support and guidance in project development." },
      { title:"Market Analysis & Business Models", desc:"Support in creating sustainable and effective business models based on market research for internationalisation." },
      { title:"Legal & Regulatory Advisory", desc:"Analysis of European and national legal and regulatory frameworks. Evaluation of legal barriers and opportunities and certification requirements." },
      { title:"Dissemination & Communication", desc:"Dissemination of content through print and audiovisual media. Communication strategies to maximise the social impact of European projects." },
      { title:"Exploitation Activities", desc:"Support in transferring project results to the market. Scaling and commercialisation strategies for EU-funded innovations." },
      { title:"Project Management", desc:"Comprehensive coordination of European projects: reporting, financial management, relations with the European Commission and consortium partners." },
    ],
    ctaTitle: "Do you have a European project in mind?",
    ctaSub: "Our team of consultants supports you from the initial idea through to the approval and execution of the project.",
    ctaBtn: "Request a free consultation",
  },
fr: {
    badge: "Services", h1a: "Conseil", h1b: "Européen",
    subtitle: "Experts en programmes de financement européens: rédaction de propositions, gestion de projets et communication. Plus de 15 ans de transformation d'idées en projets de l'UE.",
    introTitle: "Experts en fonds européens à votre service",
    introP1: "La Fondation Finnova apporte son expertise dans les programmes de financement européens, avec une expérience particulière dans Horizon Europe, EIC Accelerator, LIFE, Interreg, CERV et Erasmus+. Nous développons des campagnes de communication et de diffusion, promouvons des projets et atteignons des groupes clés pour générer la participation du public européen.",
    introP2: "Sur le plan réglementaire, nous sommes spécialisés dans le lobbying et le plaidoyer, défendant et représentant les intérêts de nos clients auprès des institutions européennes.",
    stats: [{ v:"15+", l:"Années d'expérience" },{ v:"200+", l:"Propositions rédigées" },{ v:"9", l:"Sceaux d'excellence CE" },{ v:"3", l:"Instruments PME approuvés" }],
    areasTitle: "Domaines de service", areasSub: "Une offre complète pour vous accompagner tout au long du cycle de vie de vos projets européens.",
    areas: [
      { title:"Rédaction de Propositions", desc:"Co-rédaction de propositions pour différents programmes européens pour les secteurs public et privé. Formation, soutien et accompagnement dans l'élaboration de projets." },
      { title:"Analyse de Marché et Modèles d'Affaires", desc:"Soutien à la création de nouveaux modèles d'affaires durables et efficaces basés sur des études de marché pour l'internationalisation." },
      { title:"Conseil Juridique et Réglementaire", desc:"Analyse des cadres juridiques et réglementaires européens et nationaux. Évaluation des obstacles et opportunités juridiques et des exigences de certification." },
      { title:"Diffusion et Communication", desc:"Diffusion de contenus à travers les médias imprimés et audiovisuels. Stratégies de communication pour maximiser l'impact social des projets européens." },
      { title:"Activités d'Exploitation", desc:"Soutien au transfert des résultats des projets vers le marché. Stratégies de mise à l'échelle et de commercialisation d'innovations financées par l'UE." },
      { title:"Gestion de Projets", desc:"Coordination intégrale de projets européens: reporting, gestion financière, relations avec la Commission européenne et les partenaires du consortium." },
    ],
    ctaTitle: "Avez-vous un projet européen en tête ?",
    ctaSub: "Notre équipe de consultants vous accompagne de l'idée initiale à l'approbation et à l'exécution du projet.",
    ctaBtn: "Demander une consultation gratuite",
  },
it: {
    badge: "Servizi", h1a: "Consulenza", h1b: "Europea",
    subtitle: "Esperti in programmi di finanziamento europei: redazione di proposte, gestione di progetti e comunicazione. Oltre 15 anni trascorsi a trasformare idee in progetti finanziati dall'UE.",
    introTitle: "Esperti in fondi europei al tuo servizio",
    introP1: "La Fondazione Finnova fornisce competenze nei programmi di finanziamento europei, con particolare esperienza in Horizon Europe, EIC Accelerator, LIFE, Interreg, CERV ed Erasmus+. Sviluppiamo campagne di comunicazione e diffusione, promuoviamo progetti e raggiungiamo gruppi chiave per generare partecipazione tra il pubblico europeo.",
    introP2: "Dal punto di vista normativo, siamo specializzati in lobbying e advocacy, difendendo e rappresentando gli interessi dei nostri clienti presso le istituzioni europee.",
    stats: [{ v:"15+", l:"Anni di esperienza" },{ v:"200+", l:"Proposte redatte" },{ v:"9", l:"Sigilli di Eccellenza CE" },{ v:"3", l:"Strumenti PMI approvati" }],
    areasTitle: "Aree di servizio", areasSub: "Un'offerta completa per accompagnarti in tutto il ciclo di vita dei tuoi progetti europei.",
    areas: [
      { title: "Redazione di Proposte", desc: "Co-redazione di proposte per diversi programmi europei per il settore pubblico e privato. Formazione, supporto e accompagnamento nell'elaborazione di progetti." },
      { title: "Analisi di Mercato e Modelli di Business", desc: "Supporto nella creazione di nuovi modelli di business sostenibili ed efficaci basati su ricerche di mercato per l'internazionalizzazione." },
      { title: "Consulenza Legale e Normativa", desc: "Analisi dei quadri giuridici e normativi europei e nazionali. Valutazione delle barriere e opportunità legali e dei requisiti di certificazione." },
      { title: "Diffusione e Comunicazione", desc: "Diffusione di contenuti attraverso media stampati e audiovisivi. Strategie di comunicazione per massimizzare l'impatto sociale dei progetti europei." },
      { title: "Attività di Sfruttamento", desc: "Supporto nel trasferimento dei risultati del progetto al mercato. Strategie di scaling e commercializzazione di innovazioni finanziate dall'UE." },
      { title: "Gestione dei Progetti", desc: "Coordinamento completo dei progetti europei: rendicontazione, gestione finanziaria, relazioni con la Commissione Europea e con i partner del consorzio." },
    ],
    ctaTitle: "Hai in mente un progetto europeo?",
    ctaSub: "Il nostro team di consulenti ti accompagna dall'idea iniziale fino all'approvazione e all'esecuzione del progetto.",
    ctaBtn: "Richiedi una consulenza gratuita",
  },
};

const ICONS = [FileText, BarChart3, Scale, Megaphone, TrendingUp, Globe2];
const PROGRAMAS = ["Horizon Europe","EIC Accelerator","LIFE","Interreg","Erasmus+","CERV","NextGeneration EU","Interreg Sudoe","Interreg Atlantic Area"];

export default function ConsultoriaPage() {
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
              <h2 className="text-3xl font-bold text-foreground mb-6">{t.introTitle}</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">{t.introP1}</p>
              <p className="text-muted-foreground leading-relaxed mb-6">{t.introP2}</p>
              <div className="flex flex-wrap gap-2">{PROGRAMAS.map(p=><span key={p} className="text-xs bg-accent/10 text-accent font-semibold px-3 py-1.5 rounded-full">{p}</span>)}</div>
            </motion.div>
            <motion.div initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
              <div className="grid grid-cols-2 gap-4">{t.stats.map(s=><div key={s.l} className="bg-card border border-border rounded-xl p-6 text-center shadow-card"><div className="text-3xl font-extrabold text-accent mb-1">{s.v}</div><p className="text-sm text-muted-foreground">{s.l}</p></div>)}</div>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">{t.areasTitle}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t.areasSub}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{t.areas.map((a,i)=>{const Icon=ICONS[i]||FileText;return(<motion.div key={a.title} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }} className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all"><div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4"><Icon className="w-6 h-6 text-accent" /></div><h3 className="font-bold text-foreground mb-2">{a.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p></motion.div>);})}</div>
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
