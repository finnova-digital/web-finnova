"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Bell, Filter, Mail, Clock, Globe2, Shield } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const CONTENT = {
  es: {
    badge:"Servicios", h1a:"Sistema de Alertas", h1b:"Europeas",
    subtitle:"Mantente informado de las últimas convocatorias de fondos europeos con nuestro sistema de alertas gratuito, personalizado por sector y área de interés.",
    introTitle:"Información europea directa y personalizada",
    p1:"La Fundación Finnova busca proporcionarte información específica y de primera mano a través de alertas europeas. Como parte del mecanismo de engranaje para obtener fondos europeos, nos sentimos directamente responsables de la difusión de este conocimiento.",
    p2:"Existe actualmente una falta de información y muchas empresas españolas y organizaciones públicas están perdiendo la oportunidad de obtener estos fondos. Por eso hemos desarrollado un sistema de alertas procedentes directamente del marco de la Unión Europea.",
    benefTitle:"¿Qué incluye el servicio?", benefSub:"Un servicio gratuito diseñado para que no te pierdas ninguna oportunidad europea",
    benefs:[
      { title:"Alertas en tiempo real", desc:"Recibe notificaciones directamente desde el marco de la UE sobre nuevas convocatorias, plazos y oportunidades de financiación." },
      { title:"Personalizado por sector", desc:"Configura tu perfil de alertas según tu sector, área de interés y tipo de organización para recibir solo la información relevante." },
      { title:"Boletín semanal", desc:"Un resumen estructurado de las convocatorias más importantes de la semana, directo a tu correo sin ruido ni información irrelevante." },
      { title:"Nunca te pierdas un plazo", desc:"Recordatorios automáticos con suficiente antelación para que puedas preparar tu propuesta antes del cierre de la convocatoria." },
      { title:"Cobertura europea completa", desc:"Monitorizamos Horizon Europe, LIFE, Interreg, Erasmus+, NextGeneration EU, COSME, EIC y muchos más programas." },
      { title:"Totalmente gratuito", desc:"El sistema de alertas es un servicio gratuito que la Fundación Finnova ofrece a empresas, organizaciones y administraciones públicas." },
    ],
    sectorsTitle:"Sectores y áreas que monitorizamos", sectorsSub:"Alertas específicas para cada sector del ecosistema europeo",
    sectores:["Turismo","Economía circular","Blockchain y tecnología","Salud e investigación","Textil y moda","Energía y renovables","Arte y cultura","Agricultura y alimentación","Residuos y medioambiente","Transporte y logística","Comunicaciones","Digitalización"],
    ctaTitle:"Activa tus alertas europeas gratuitas", ctaSub:"Regístrate en nuestro sistema de alertas y sé el primero en conocer las convocatorias europeas relevantes para tu sector. Totalmente gratuito.",
    ctaBtn:"Suscribirme a las alertas",
  },
  en: {
    badge:"Services", h1a:"European Alert", h1b:"System",
    subtitle:"Stay informed about the latest European funding calls with our free alert system, personalised by sector and area of interest.",
    introTitle:"Direct and personalised European information",
    p1:"Finnova Foundation aims to provide you with specific, first-hand information through European alerts. As part of the mechanism for obtaining European funds, we feel directly responsible for disseminating this knowledge.",
    p2:"There is currently a lack of information and many companies and public organisations are missing the opportunity to obtain these funds. That is why we have developed an alert system coming directly from the European Union framework.",
    benefTitle:"What does the service include?", benefSub:"A free service designed so you never miss a European opportunity",
    benefs:[
      { title:"Real-time alerts", desc:"Receive notifications directly from the EU framework about new calls, deadlines and funding opportunities." },
      { title:"Personalised by sector", desc:"Set up your alert profile by sector, area of interest and organisation type to receive only relevant information." },
      { title:"Weekly newsletter", desc:"A structured summary of the most important calls of the week, delivered to your inbox without noise or irrelevant information." },
      { title:"Never miss a deadline", desc:"Automatic reminders with enough advance notice so you can prepare your proposal before the call closes." },
      { title:"Full European coverage", desc:"We monitor Horizon Europe, LIFE, Interreg, Erasmus+, NextGeneration EU, COSME, EIC and many more programmes." },
      { title:"Completely free", desc:"The alert system is a free service that Finnova Foundation offers to companies, organisations and public administrations." },
    ],
    sectorsTitle:"Sectors and areas we monitor", sectorsSub:"Specific alerts for each sector of the European ecosystem",
    sectores:["Tourism","Circular economy","Blockchain & technology","Health & research","Textile & fashion","Energy & renewables","Arts & culture","Agriculture & food","Waste & environment","Transport & logistics","Communications","Digitalisation"],
    ctaTitle:"Activate your free European alerts", ctaSub:"Sign up for our alert system and be the first to know about European calls relevant to your sector. Completely free.",
    ctaBtn:"Subscribe to alerts",
  },
fr: {
    badge:"Services", h1a:"Système d'Alertes", h1b:"Européennes",
    subtitle:"Restez informé des derniers appels de fonds européens grâce à notre système d'alerte gratuit, personnalisé par secteur et domaine d'intérêt.",
    introTitle:"Informations européennes directes et personnalisées",
    p1:"La Fondation Finnova cherche à vous fournir des informations spécifiques et de première main à travers des alertes européennes. Dans le cadre du mécanisme d'obtention des fonds européens, nous nous sentons directement responsables de la diffusion de ces connaissances.",
    p2:"Il existe actuellement un manque d'informations et de nombreuses entreprises et organisations publiques manquent l'opportunité d'obtenir ces fonds. C'est pourquoi nous avons développé un système d'alertes provenant directement du cadre de l'Union européenne.",
    benefTitle:"Que comprend le service ?", benefSub:"Un service gratuit conçu pour que vous ne manquiez aucune opportunité européenne",
    benefs:[
      { title:"Alertes en temps réel", desc:"Recevez des notifications directement depuis le cadre de l'UE sur les nouveaux appels, les délais et les opportunités de financement." },
      { title:"Personnalisé par secteur", desc:"Configurez votre profil d'alerte en fonction de votre secteur, domaine d'intérêt et type d'organisation pour ne recevoir que les informations pertinentes." },
      { title:"Bulletin hebdomadaire", desc:"Un résumé structuré des appels les plus importants de la semaine, directement dans votre boîte de réception, sans bruit ni information non pertinente." },
      { title:"Ne manquez jamais un délai", desc:"Rappels automatiques suffisamment à l'avance pour vous permettre de préparer votre proposition avant la clôture de l'appel." },
      { title:"Couverture européenne complète", desc:"Nous surveillons Horizon Europe, LIFE, Interreg, Erasmus+, NextGeneration EU, COSME, EIC et bien d'autres programmes." },
      { title:"Totalement gratuit", desc:"Le système d'alertes est un service gratuit que la Fondation Finnova offre aux entreprises, organisations et administrations publiques." },
    ],
    sectorsTitle:"Secteurs et domaines que nous surveillons", sectorsSub:"Alertes spécifiques pour chaque secteur de l'écosystème européen",
    sectores:["Tourisme","Économie circulaire","Blockchain et technologie","Santé et recherche","Textile et mode","Énergie et renouvelables","Art et culture","Agriculture et alimentation","Déchets et environnement","Transport et logistique","Communications","Numérisation"],
    ctaTitle:"Activez vos alertes européennes gratuites", ctaSub:"Inscrivez-vous à notre système d'alerte et soyez le premier à connaître les appels européens pertinents pour votre secteur. Totalement gratuit.",
    ctaBtn:"M'abonner aux alertes",
  },
it: {
    badge:"Servizi", h1a:"Sistema di Allerte", h1b:"Europee",
    subtitle:"Resta informato sugli ultimi bandi di finanziamento europei con il nostro sistema di allerta gratuito, personalizzato per settore e area di interesse.",
    introTitle:"Informazioni europee dirette e personalizzate",
    p1:"La Fondazione Finnova mira a fornirti informazioni specifiche e di prima mano attraverso le allerte europee. Come parte del meccanismo per ottenere fondi europei, ci sentiamo direttamente responsabili della diffusione di questa conoscenza.",
    p2:"Attualmente vi è una mancanza di informazioni e molte imprese e organizzazioni pubbliche stanno perdendo l'opportunità di ottenere questi fondi. Per questo abbiamo sviluppato un sistema di allerta che proviene direttamente dal quadro dell'Unione Europea.",
    benefTitle:"Cosa include il servizio?", benefSub:"Un servizio gratuito progettato per non farti perdere nessuna opportunità europea",
    benefs:[
      { title:"Allerte in tempo reale", desc:"Ricevi notifiche direttamente dal quadro dell'UE su nuovi bandi, scadenze e opportunità di finanziamento." },
      { title:"Personalizzato per settore", desc:"Configura il tuo profilo di allerta in base al tuo settore, area di interesse e tipo di organizzazione per ricevere solo informazioni rilevanti." },
      { title:"Newsletter settimanale", desc:"Un riepilogo strutturato dei bandi più importanti della settimana, direttamente nella tua casella di posta senza rumore o informazioni irrilevanti." },
      { title:"Non perdere mai una scadenza", desc:"Promemoria automatici con sufficiente anticipo per consentirti di preparare la tua proposta prima della chiusura del bando." },
      { title:"Copertura europea completa", desc:"Monitoriamo Horizon Europe, LIFE, Interreg, Erasmus+, NextGeneration EU, COSME, EIC e molti altri programmi." },
      { title:"Totalmente gratuito", desc:"Il sistema di allerta è un servizio gratuito che la Fondazione Finnova offre a imprese, organizzazioni e amministrazioni pubbliche." },
    ],
    sectorsTitle:"Settori e aree che monitoriamo", sectorsSub:"Allerte specifiche per ciascun settore dell'ecosistema europeo",
    sectores:["Turismo","Economia circolare","Blockchain e tecnologia","Salute e ricerca","Tessile e moda","Energia e rinnovabili","Arte e cultura","Agricoltura e alimentazione","Rifiuti e ambiente","Trasporto e logistica","Comunicazioni","Digitalizzazione"],
    ctaTitle:"Attiva le tue allerte europee gratuite", ctaSub:"Registrati al nostro sistema di allerta e sii il primo a conoscere i bandi europei rilevanti per il tuo settore. Totalmente gratuito.",
    ctaBtn:"Iscriviti alle allerte",
  },
};
const BENEF_ICONS = [Bell, Filter, Mail, Clock, Globe2, Shield];

export default function AlertasPage() {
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
        <div className="container mx-auto px-4"><div className="max-w-3xl mb-12">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
            <h2 className="text-3xl font-bold text-foreground mb-6">{t.introTitle}</h2>
            <p className="text-muted-foreground leading-relaxed mb-5">{t.p1}</p>
            <p className="text-muted-foreground leading-relaxed">{t.p2}</p>
          </motion.div>
        </div></div>
      </section>
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-3">{t.benefTitle}</h2>
            <p className="text-muted-foreground">{t.benefSub}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{t.benefs.map((b,i)=>{const Icon=BENEF_ICONS[i]||Bell;return(<motion.div key={b.title} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }} className="bg-card border border-border rounded-xl p-6 shadow-card"><div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4"><Icon className="w-6 h-6 text-accent" /></div><h3 className="font-bold text-foreground mb-2">{b.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p></motion.div>);})}</div>
        </div>
      </section>
      <section className="py-14 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="text-center mb-8">
            <h2 className="text-2xl font-bold text-primary-foreground mb-3">{t.sectorsTitle}</h2>
            <p className="text-primary-foreground/60">{t.sectorsSub}</p>
          </motion.div>
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {t.sectores.map(s=><span key={s} className="bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground/80 text-sm font-medium px-4 py-2 rounded-full">{s}</span>)}
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
            <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-6"><Bell className="w-8 h-8 text-accent" /></div>
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">{t.ctaTitle}</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">{t.ctaSub}</p>
            <a href={`/${lang}/#contacto`} className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">{t.ctaBtn}</a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
