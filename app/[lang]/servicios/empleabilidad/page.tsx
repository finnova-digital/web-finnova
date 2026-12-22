"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Globe2, Users2, ArrowRight, Star } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const CONTENT = {
  es: {
    badge:"Servicios", h1a:"Portal de", h1b:"Empleabilidad",
    subtitle:"¡Encuentra tu oportunidad laboral! Accede a las últimas ofertas de empleo y prácticas, nacionales e internacionales, a través de nuestra plataforma.",
    introTitle:"Tu puerta al mercado laboral europeo",
    p1:"Desde nuestra plataforma puedes acceder a las últimas ofertas de empleo y prácticas, nacionales e internacionales. Regístrate, adjunta tu CV y completa tu perfil profesional para que las empresas puedan encontrarte.",
    p2:"Cuando aparezca una oferta alineada con tu perfil, serás candidato automáticamente. Trabajamos con organizaciones del ecosistema europeo de innovación y sostenibilidad.",
    steps:["Regístrate y completa tu perfil","Sube tu CV y descripción profesional","Las empresas te encuentran cuando hay una oferta","Postula a prácticas y empleos internacionales"],
    ntgTitle:"Next Talent Generation EU", ntgSub:"Programa de becas y oportunidades europeas",
    ntgDesc:"Next Talent Generation EU ofrece información sobre becas y oportunidades a nivel teórico y práctico, incluyendo opciones de apoyo para trabajar en el extranjero, principalmente en Europa.",
    ntgLink:"Solicitar información",
    servTitle:"Nuestros servicios de empleabilidad",
    servs:[
      { title:"Portal de empleo", desc:"Accede a las últimas ofertas de empleo y prácticas, nacionales e internacionales, filtradas por perfil y sector." },
      { title:"Next Talent Generation EU", desc:"Becas y oportunidades formativas en economía circular, medio ambiente, fondos europeos, comunicación y más." },
      { title:"Prácticas internacionales", desc:"Ofertas de traineeship europeo que te proporcionarán experiencia real en el sector que elijas." },
      { title:"Mentoría y acompañamiento", desc:"Acceso a una red de mentores expertos en el ecosistema europeo que te guiarán en tu desarrollo profesional." },
    ],
    sectorsTitle:"Sectores con oportunidades", sectorsSub:"Accede a empleos y prácticas en los sectores más dinámicos del ecosistema europeo",
    sectores:["Economía circular","Medio ambiente","Fondos europeos","Comunicación e innovación","Tecnología y digitalización","Sostenibilidad y energía","Investigación e innovación","Emprendimiento social"],
    ctaTitle:"¿Buscas empleo o prácticas en Europa?", ctaSub:"Regístrate en nuestra plataforma y accede a las mejores oportunidades laborales del ecosistema europeo de innovación y sostenibilidad.",
    ctaBtn:"Acceder al portal de empleo",
  },
  en: {
    badge:"Services", h1a:"Employability", h1b:"Portal",
    subtitle:"Find your career opportunity! Access the latest job and internship offers, national and international, through our platform.",
    introTitle:"Your gateway to the European job market",
    p1:"Through our platform you can access the latest job and internship offers, national and international. Register, upload your CV and complete your professional profile so companies can find you.",
    p2:"When a vacancy aligned with your profile appears, you will automatically be a candidate. We work with organisations in the European innovation and sustainability ecosystem.",
    steps:["Register and complete your profile","Upload your CV and professional description","Companies find you when there is a vacancy","Apply for international internships and jobs"],
    ntgTitle:"Next Talent Generation EU", ntgSub:"Scholarship and European opportunities programme",
    ntgDesc:"Next Talent Generation EU provides information on scholarships and opportunities at a theoretical and practical level, including options to work abroad, primarily in Europe.",
    ntgLink:"Request information",
    servTitle:"Our employability services",
    servs:[
      { title:"Job portal", desc:"Access the latest job and internship offers, national and international, filtered by profile and sector." },
      { title:"Next Talent Generation EU", desc:"Scholarships and training opportunities in circular economy, environment, European funds, communication and more." },
      { title:"International internships", desc:"European traineeship offers that will provide you with real experience in your chosen sector." },
      { title:"Mentoring & support", desc:"Access to a network of expert mentors in the European ecosystem who will guide you in your professional development." },
    ],
    sectorsTitle:"Sectors with opportunities", sectorsSub:"Access jobs and internships in the most dynamic sectors of the European ecosystem",
    sectores:["Circular economy","Environment","European funds","Communication & innovation","Technology & digitalisation","Sustainability & energy","Research & innovation","Social entrepreneurship"],
    ctaTitle:"Looking for a job or internship in Europe?", ctaSub:"Register on our platform and access the best job opportunities in the European innovation and sustainability ecosystem.",
    ctaBtn:"Access the employment portal",
  },
fr: {
    badge:"Services", h1a:"Portail d'", h1b:"Employabilité",
    subtitle:"Trouvez votre opportunité professionnelle! Accédez aux dernières offres d'emploi et de stage, nationales et internationales, via notre plateforme.",
    introTitle:"Votre porte d'entrée sur le marché du travail européen",
    p1:"Depuis notre plateforme, vous pouvez accéder aux dernières offres d'emploi et de stage, nationales et internationales. Inscrivez-vous, joignez votre CV et complétez votre profil professionnel afin que les entreprises puissent vous trouver.",
    p2:"Lorsqu'une offre correspondant à votre profil apparaîtra, vous serez automatiquement candidat. Nous travaillons avec des organisations de l'écosystème européen de l'innovation et de la durabilité.",
    steps:["Inscrivez-vous et complétez votre profil","Téléchargez votre CV et description professionnelle","Les entreprises vous trouvent lorsqu'une offre existe","Postulez à des stages et emplois internationaux"],
    ntgTitle:"Next Talent Generation EU", ntgSub:"Programme de bourses et d'opportunités européennes",
    ntgDesc:"Next Talent Generation EU offre des informations sur les bourses et les opportunités au niveau théorique et pratique, y compris des options de soutien pour travailler à l'étranger, principalement en Europe.",
    ntgLink:"Demander des informations",
    servTitle:"Nos services d'employabilité",
    servs:[
      { title:"Portail de l'emploi", desc:"Accédez aux dernières offres d'emploi et de stage, nationales et internationales, filtrées par profil et secteur." },
      { title:"Next Talent Generation EU", desc:"Bourses et opportunités de formation en économie circulaire, environnement, fonds européens, communication et plus." },
      { title:"Stages internationaux", desc:"Offres de traineeship européen qui vous apporteront une expérience réelle dans le secteur de votre choix." },
      { title:"Mentorat et accompagnement", desc:"Accès à un réseau de mentors experts dans l'écosystème européen qui vous guideront dans votre développement professionnel." },
    ],
    sectorsTitle:"Secteurs avec opportunités", sectorsSub:"Accédez à des emplois et des stages dans les secteurs les plus dynamiques de l'écosystème européen",
    sectores:["Économie circulaire","Environnement","Fonds européens","Communication et innovation","Technologie et numérisation","Durabilité et énergie","Recherche et innovation","Entrepreneuriat social"],
    ctaTitle:"Vous recherchez un emploi ou un stage en Europe ?", ctaSub:"Inscrivez-vous sur notre plateforme et accédez aux meilleures opportunités d'emploi dans l'écosystème européen de l'innovation et de la durabilité.",
    ctaBtn:"Accéder au portail de l'emploi",
  },
it: {
    badge:"Servizi", h1a:"Portale di", h1b:"Occupabilità",
    subtitle:"Trova la tua opportunità di lavoro! Accedi alle ultime offerte di lavoro e tirocinio, nazionali e internazionali, attraverso la nostra piattaforma.",
    introTitle:"La tua porta d'accesso al mercato del lavoro europeo",
    p1:"Dalla nostra piattaforma puoi accedere alle ultime offerte di lavoro e tirocinio, nazionali e internazionali. Registrati, allega il tuo CV e completa il tuo profilo professionale in modo che le aziende possano trovarti.",
    p2:"Quando appare un'offerta allineata al tuo profilo, sarai automaticamente un candidato. Lavoriamo con organizzazioni dell'ecosistema europeo dell'innovazione e della sostenibilità.",
    steps:["Registrati e completa il tuo profilo","Carica il tuo CV e la descrizione professionale","Le aziende ti trovano quando c'è un'offerta","Canditati per tirocini e lavori internazionali"],
    ntgTitle:"Next Talent Generation EU", ntgSub:"Programma di borse di studio e opportunità europee",
    ntgDesc:"Next Talent Generation EU offre informazioni su borse di studio e opportunità a livello teorico e pratico, comprese opzioni di supporto per lavorare all'estero, principalmente in Europa.",
    ntgLink:"Richiedi informazioni",
    servTitle:"I nostri servizi di occupabilità",
    servs:[
      { title:"Portale del lavoro", desc:"Accedi alle ultime offerte di lavoro e tirocinio, nazionali e internazionali, filtrate per profilo e settore." },
      { title:"Next Talent Generation EU", desc:"Borse di studio e opportunità formative in economia circolare, ambiente, fondi europei, comunicazione e altro." },
      { title:"Tirocini internazionali", desc:"Offerte di traineeship europeo che ti forniranno un'esperienza reale nel settore di tua scelta." },
      { title:"Mentoring e accompagnamento", desc:"Accesso a una rete di mentori esperti nell'ecosistema europeo che ti guideranno nel tuo sviluppo professionale." },
    ],
    sectorsTitle:"Settori con opportunità", sectorsSub:"Accedi a posti di lavoro e tirocini nei settori più dinamici dell'ecosistema europeo",
    sectores:["Economia circolare","Ambiente","Fondi europei","Comunicazione e innovazione","Tecnologia e digitalizzazione","Sostenibilità e energia","Ricerca e innovazione","Imprenditoria sociale"],
    ctaTitle:"Cerchi lavoro o un tirocinio in Europa?", ctaSub:"Registrati sulla nostra piattaforma e accedi alle migliori opportunità di lavoro dell'ecosistema europeo dell'innovazione e della sostenibilità.",
    ctaBtn:"Accedi al portale del lavoro",
  },
};
const SERV_ICONS = [Briefcase, GraduationCap, Globe2, Users2];

export default function EmpleabilidadPage() {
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
            {lang === "es" && <a className="mt-5 inline-block font-semibold text-primary-foreground underline underline-offset-4" href="/empleabilidad">Programa Talento Joven · Ayuda a la contratación</a>}
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
              <h2 className="text-3xl font-bold text-foreground mb-6">{t.introTitle}</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">{t.p1}</p>
              <p className="text-muted-foreground leading-relaxed mb-6">{t.p2}</p>
              <div className="space-y-3">{t.steps.map((step,i)=><div key={step} className="flex items-start gap-3"><div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-white">{i+1}</div><p className="text-sm text-foreground">{step}</p></div>)}</div>
            </motion.div>
            <motion.div initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
              <div className="bg-card border border-border rounded-2xl p-8 shadow-card">
                <div className="flex items-center gap-3 mb-6"><div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center"><Star className="w-6 h-6 text-accent" /></div><div><p className="font-bold text-foreground">{t.ntgTitle}</p><p className="text-sm text-muted-foreground">{t.ntgSub}</p></div></div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{t.ntgDesc}</p>
                <a href="https://nextalentgeneration.eu/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-accent font-semibold hover:underline">{t.ntgLink} <ArrowRight className="w-4 h-4" /></a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-10"><h2 className="text-2xl font-bold text-foreground mb-3">{t.servTitle}</h2></motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">{t.servs.map((s,i)=>{const Icon=SERV_ICONS[i]||Briefcase;return(<motion.div key={s.title} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }} className="bg-card border border-border rounded-xl p-6 shadow-card"><div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4"><Icon className="w-6 h-6 text-accent" /></div><h3 className="font-bold text-foreground mb-2">{s.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p></motion.div>);})}</div>
        </div>
      </section>
      <section className="py-14 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-8"><h2 className="text-2xl font-bold text-primary-foreground mb-3">{t.sectorsTitle}</h2><p className="text-primary-foreground/60">{t.sectorsSub}</p></motion.div>
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">{t.sectores.map(s=><span key={s} className="bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground/80 text-sm font-medium px-4 py-2 rounded-full">{s}</span>)}</motion.div>
        </div>
      </section>
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">{t.ctaTitle}</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">{t.ctaSub}</p>
            <a href="https://nextalentgeneration.eu/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">{t.ctaBtn}</a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
