"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { GraduationCap, Monitor, Users2, Award, BookOpen, Gamepad2 } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const CONTENT = {
  es: {
    badge:"Servicios", h1a:"Cursos de Fondos", h1b:"Europeos",
    subtitle:"Formación diseñada por expertos en la UE. Plataforma e-learning gamificada con tutorías constantes. Obtén tu certificado oficial Finnova.",
    platformBadge:"EU Training Platform",
    introTitle:"Aprende de los mejores expertos en fondos europeos",
    p1:"Nuestra plataforma EU Training Platform ofrece cursos presenciales, e-learning, conferencias y seminarios sobre fondos europeos. Elige la opción que mejor se adapte a ti y empieza a dominar los instrumentos de financiación de la Unión Europea.",
    p2:"Todos los cursos cuentan con tutorías constantes de expertos y certificación oficial Finnova, reconocida en el entorno europeo.",
    tags:["Certificación oficial","Tutorías incluidas","Acceso flexible","Contenido actualizado"],
    stats:[{ v:"10.000+", l:"Personas formadas" },{ v:"6", l:"Modalidades de formación" },{ v:"15+", l:"Años formando" },{ v:"100%", l:"Certificación oficial" }],
    modalTitle:"Modalidades de formación",
    modals:[
      { title:"E-learning", desc:"Cursos online a tu ritmo con acceso ilimitado a la plataforma gamificada EU Training Platform." },
      { title:"Presencial", desc:"Formación presencial en nuestras instalaciones de Bruselas y delegaciones en España." },
      { title:"Conferencias y seminarios", desc:"Jornadas formativas sobre programas específicos: Horizon, LIFE, Interreg, Erasmus+ y NextGeneration EU." },
      { title:"Gamificado", desc:"Metodología innovadora con retos, puntos y recompensas para hacer el aprendizaje más efectivo." },
    ],
    coursesTitle:"Nuestros cursos", coursesSub:"Desde nivel básico hasta avanzado en cada programa europeo",
    courses:[
      { title:"Introducción a los Fondos Europeos", desc:"Visión general de los principales programas de financiación de la UE para el periodo 2021-2027.", level:"Básico", color:"bg-green-100 text-green-700" },
      { title:"Horizon Europe: Cómo participar", desc:"Guía práctica para elaborar propuestas competitivas en el programa marco de investigación e innovación.", level:"Intermedio", color:"bg-blue-100 text-blue-700" },
      { title:"Programa LIFE: Medio ambiente y clima", desc:"Claves para acceder al único instrumento financiero de la UE dedicado exclusivamente al medio ambiente.", level:"Intermedio", color:"bg-blue-100 text-blue-700" },
      { title:"Interreg y Cooperación Territorial", desc:"Cómo construir consorcios internacionales y participar en programas de cooperación transfronteriza.", level:"Avanzado", color:"bg-purple-100 text-purple-700" },
      { title:"Erasmus+ para organizaciones", desc:"Acceso a oportunidades de movilidad y cooperación para universidades, empresas y organizaciones educativas.", level:"Básico", color:"bg-green-100 text-green-700" },
      { title:"NextGeneration EU y fondos de recuperación", desc:"Cómo aprovechar los fondos de recuperación post-COVID para proyectos de digitalización y sostenibilidad.", level:"Avanzado", color:"bg-purple-100 text-purple-700" },
    ],
    ctaTitle:"Empieza a dominar los fondos europeos", ctaSub:"Accede a nuestros cursos y obtén tu certificación oficial Finnova. Formación práctica diseñada por expertos en financiación europea.",
    ctaBtn:"Solicitar información sobre cursos",
  },
  en: {
    badge:"Services", h1a:"European Funds", h1b:"Courses",
    subtitle:"Training designed by EU experts. Gamified e-learning platform with constant tutoring. Get your official Finnova certificate.",
    platformBadge:"EU Training Platform",
    introTitle:"Learn from the best European funds experts",
    p1:"Our EU Training Platform offers in-person courses, e-learning, conferences and seminars on European funds. Choose the option that best suits you and start mastering EU funding instruments.",
    p2:"All courses include constant expert tutoring and official Finnova certification, recognised in the European environment.",
    tags:["Official certification","Tutoring included","Flexible access","Updated content"],
    stats:[{ v:"10,000+", l:"People trained" },{ v:"6", l:"Training formats" },{ v:"15+", l:"Years training" },{ v:"100%", l:"Official certification" }],
    modalTitle:"Training formats",
    modals:[
      { title:"E-learning", desc:"Online courses at your own pace with unlimited access to the gamified EU Training Platform." },
      { title:"In-person", desc:"Face-to-face training at our facilities in Brussels and regional delegations in Spain." },
      { title:"Conferences & seminars", desc:"Training sessions on specific programmes: Horizon, LIFE, Interreg, Erasmus+ and NextGeneration EU." },
      { title:"Gamified", desc:"Innovative methodology with challenges, points and rewards to make learning more effective and motivating." },
    ],
    coursesTitle:"Our courses", coursesSub:"From beginner to advanced level for each European programme",
    courses:[
      { title:"Introduction to European Funds", desc:"Overview of the main EU funding programmes for the 2021-2027 period.", level:"Beginner", color:"bg-green-100 text-green-700" },
      { title:"Horizon Europe: How to participate", desc:"Practical guide to developing competitive proposals in the research and innovation framework programme.", level:"Intermediate", color:"bg-blue-100 text-blue-700" },
      { title:"LIFE Programme: Environment & climate", desc:"Keys to accessing the only EU financial instrument exclusively dedicated to the environment.", level:"Intermediate", color:"bg-blue-100 text-blue-700" },
      { title:"Interreg & Territorial Cooperation", desc:"How to build international consortia and participate in cross-border cooperation programmes.", level:"Advanced", color:"bg-purple-100 text-purple-700" },
      { title:"Erasmus+ for organisations", desc:"Access to mobility and cooperation opportunities for universities, companies and educational organisations.", level:"Beginner", color:"bg-green-100 text-green-700" },
      { title:"NextGeneration EU & recovery funds", desc:"How to leverage post-COVID recovery funds for digitalisation and sustainability projects.", level:"Advanced", color:"bg-purple-100 text-purple-700" },
    ],
    ctaTitle:"Start mastering European funds", ctaSub:"Access our courses and get your official Finnova certification. Practical training designed by European funding experts.",
    ctaBtn:"Request course information",
  },
fr: {
    badge:"Services", h1a:"Cours Fonds", h1b:"Européens",
    subtitle:"Formation conçue par des experts de l'UE. Plateforme d'apprentissage en ligne ludique avec tutorat constant. Obtenez votre certificat officiel Finnova.",
    platformBadge:"EU Training Platform",
    introTitle:"Apprenez des meilleurs experts en fonds européens",
    p1:"Notre plateforme EU Training Platform propose des cours en présentiel, en ligne, des conférences et des séminaires sur les fonds européens. Choisissez l'option qui vous convient le mieux et commencez à maîtriser les instruments de financement de l'Union européenne.",
    p2:"Tous les cours bénéficient d'un tutorat constant d'experts et d'une certification officielle Finnova, reconnue dans l'environnement européen.",
    tags:["Certification officielle","Tutorat inclus","Accès flexible","Contenu mis à jour"],
    stats:[{ v:"10 000+", l:"Personnes formées" },{ v:"6", l:"Modalités de formation" },{ v:"15+", l:"Années de formation" },{ v:"100%", l:"Certification officielle" }],
    modalTitle:"Modalités de formation",
    modals:[
      { title:"E-learning", desc:"Cours en ligne à votre rythme avec un accès illimité à la plateforme ludique EU Training Platform." },
      { title:"Présentiel", desc:"Formation en présentiel dans nos installations de Madrid, Barcelone, Valence et Bruxelles." },
      { title:"Conférences et séminaires", desc:"Journées de formation sur des programmes spécifiques: Horizon, LIFE, Interreg, Erasmus+ et NextGeneration EU." },
      { title:"Gamifié", desc:"Méthodologie innovante avec des défis, des points et des récompenses pour rendre l'apprentissage plus effective." },
    ],
    coursesTitle:"Nos cours", coursesSub:"Du niveau débutant au niveau avancé pour chaque programme européen",
    courses:[
      { title:"Introduction aux Fonds Européens", desc:"Aperçu général des principaux programmes de financement de l'UE pour la période 2021-2027.", level:"Débutant", color:"bg-green-100 text-green-700" },
      { title:"Horizon Europe: Comment participer", desc:"Guide pratique pour élaborer des propositions compétitives dans le programme-cadre de recherche et d'innovation.", level:"Intermédiaire", color:"bg-blue-100 text-blue-700" },
      { title:"Programme LIFE: Environnement et climat", desc:"Clés pour accéder au seul instrument financier de l'UE exclusivement dédié à l'environnement.", level:"Intermédiaire", color:"bg-blue-100 text-blue-700" },
      { title:"Interreg et Coopération Territoriale", desc:"Comment construire des consortiums internationaux et participer à des programmes de coopération transfrontalière.", level:"Avancé", color:"bg-purple-100 text-purple-700" },
      { title:"Erasmus+ pour les organisations", desc:"Accès aux opportunités de mobilité et de coopération pour les universités, les entreprises et les organisations éducatives.", level:"Débutant", color:"bg-green-100 text-green-700" },
      { title:"NextGeneration EU et fonds de relance", desc:"Comment tirer parti des fonds de relance post-COVID pour des projets de numérisation et de durabilité.", level:"Avancé", color:"bg-purple-100 text-purple-700" },
    ],
    ctaTitle:"Commencez à maîtriser les fonds européens", ctaSub:"Accédez à nos cours et obtenez votre certification officielle Finnova. Formation pratique conçue par des experts en financement européen.",
    ctaBtn:"Demander des informations sur les cours",
  },
it: {
    badge:"Servizi", h1a:"Corsi di Fondi", h1b:"Europei",
    subtitle:"Formazione progettata da esperti dell'UE. Piattaforma di e-learning ludica con tutoraggio costante. Ottieni il tuo certificato ufficiale Finnova.",
    platformBadge:"EU Training Platform",
    introTitle:"Impara dai migliori esperti di fondi europei",
    p1:"La nostra piattaforma EU Training Platform offre corsi in presenza, e-learning, conferenze e seminari sui fondi europei. Scegli l'opzione più adatta a te e inizia a padroneggiare gli strumenti di finanziamento dell'Unione Europea.",
    p2:"Tutti i corsi prevedono un tutoraggio costante da parte di esperti e la certificazione ufficiale Finnova, riconosciuta in ambito europeo.",
    tags:["Certificazione ufficiale","Tutoraggio incluso","Accesso flessibile","Contenuto aggiornato"],
    stats:[{ v:"10.000+", l:"Persone formate" },{ v:"6", l:"Modalità di formazione" },{ v:"15+", l:"Anni di formazione" },{ v:"100%", l:"Certificazione ufficiale" }],
    modalTitle:"Modalità di formazione",
    modals:[
      { title:"E-learning", desc:"Corsi online al tuo ritmo con accesso illimitato alla piattaforma ludica EU Training Platform." },
      { title:"In presenza", desc:"Formazione in presenza presso le nostre strutture di Madrid, Barcellona, via Valencia e Bruxelles." },
      { title:"Conferenze e seminari", desc:"Giornate formative su programmi specifici: Horizon, LIFE, Interreg, Erasmus+ e NextGeneration EU." },
      { title:"Gamificato", desc:"Metodologia innovativa con sfide, punti e premi per rendere l'apprendimento più efficace." },
    ],
    coursesTitle:"I nostri corsi", coursesSub:"Dal livello base a quello avanzato per ciascun programma europeo",
    courses:[
      { title:"Introduzione ai Fondi Europei", desc:"Panoramica dei principali programmi di finanziamento dell'UE per il periodo 2021-2027.", level:"Base", color:"bg-green-100 text-green-700" },
      { title:"Horizon Europe: Come partecipare", desc:"Guida pratica per elaborare proposte competitive nel programma quadro di ricerca e innovazione.", level:"Intermedio", color:"bg-blue-100 text-blue-700" },
      { title:"Programma LIFE: Ambiente e clima", desc:"Chiavi per accedere all'unico strumento finanziario dell'UE dedicato esclusivamente all'ambiente.", level:"Intermedio", color:"bg-blue-100 text-blue-700" },
      { title:"Interreg e Cooperazione Territoriale", desc:"Come costruire consorzi internazionali e partecipare a programmi di cooperazione transfrontaliera.", level:"Avanzato", color:"bg-purple-100 text-purple-700" },
      { title:"Erasmus+ per le organizzazioni", desc:"Accesso a opportunità di mobilità e cooperazione per università, imprese e organizzazioni educative.", level:"Base", color:"bg-green-100 text-green-700" },
      { title:"NextGeneration EU e fondi di ripresa", desc:"Come sfruttare i fondi di ripresa post-COVID per progetti di digitalizzazione e sostenibilità.", level:"Avanzato", color:"bg-purple-100 text-purple-700" },
    ],
    ctaTitle:"Inizia a padroneggiare i fondi europei", ctaSub:"Accedi ai nostri corsi e ottieni la tua certificazione ufficiale Finnova. Formazione pratica progettata da esperti di finanziamento europeo.",
    ctaBtn:"Richiedi informazioni sui corsi",
  },
};
const MODAL_ICONS = [Monitor, Users2, BookOpen, Gamepad2];

export default function CursosPage() {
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
              <div className="inline-block bg-accent/10 text-accent text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wide">{t.platformBadge}</div>
              <h2 className="text-3xl font-bold text-foreground mb-6">{t.introTitle}</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">{t.p1}</p>
              <p className="text-muted-foreground leading-relaxed mb-6">{t.p2}</p>
              <div className="flex flex-wrap gap-3">{t.tags.map(tag=><div key={tag} className="flex items-center gap-1.5 text-sm text-foreground"><div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center"><svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg></div>{tag}</div>)}</div>
            </motion.div>
            <motion.div initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} className="grid grid-cols-2 gap-4">
              {t.stats.map(s=><div key={s.l} className="bg-card border border-border rounded-xl p-6 text-center shadow-card"><div className="text-2xl font-extrabold text-accent mb-1">{s.v}</div><p className="text-sm text-muted-foreground">{s.l}</p></div>)}
            </motion.div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-10"><h2 className="text-2xl font-bold text-foreground mb-3">{t.modalTitle}</h2></motion.div>
          <div className="grid md:grid-cols-4 gap-5">{t.modals.map((m,i)=>{const Icon=MODAL_ICONS[i]||Monitor;return(<motion.div key={m.title} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }} className="bg-card border border-border rounded-xl p-6 text-center shadow-card"><div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4"><Icon className="w-6 h-6 text-accent" /></div><h3 className="font-bold text-foreground mb-2">{m.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p></motion.div>);})}</div>
        </div>
      </section>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-3">{t.coursesTitle}</h2>
            <p className="text-muted-foreground">{t.coursesSub}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{t.courses.map((c,i)=><motion.div key={c.title} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }} className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all"><div className="flex items-center justify-between mb-4"><div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center"><GraduationCap className="w-5 h-5 text-accent" /></div><span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.color}`}>{c.level}</span></div><h3 className="font-bold text-foreground mb-2">{c.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p></motion.div>)}</div>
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
