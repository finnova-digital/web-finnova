"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const SUBTITLE = { es: "El programa europeo de cooperación territorial que une regiones y países de toda Europa para proyectos conjuntos.", en: "The European territorial cooperation programme that connects regions and countries across Europe for joint projects.", fr: "Le programme européen de coopération territoriale qui unit les régions et les pays de toute l'Europe pour des projets communs.", it: "Il programma europeo di cooperazione territoriale che unisce regioni e paesi di tutta Europa per progetti congiunti." };
const WHAT = { es: "¿Qué es el Programa Interreg?", en: "What is the Interreg Programme?", fr: "Qu'est-ce que le programme Interreg ?", it: "Cos'è il programma Interreg?" };
const CTA = { es: "¿Tienes un proyecto de cooperación territorial?", en: "Do you have a territorial cooperation project?", fr: "Avez-vous un projet de coopération territoriale ?", it: "Hai un progetto di cooperazione territoriale?" };

interface P { id:string; title:string; codigo?:string; presupuesto?:string; duracion?:string; descripcion?:string; detalle?:string; socios?:string[]; web?:string; logo?:string; logoWide?:string; subtitulo?:string; ayuda?:string; paises?:string[]; coordinador?:string; tags?:string[]; }

export default function ProgramBilingual({ programme, programmeEn, projects }: { programme: string; programmeEn: string; projects: P[] }) {
  const pathname = usePathname();
  const lang = (pathname?.includes("/en/") ? "en" : (pathname?.includes("/fr/") ? "fr" : (pathname?.includes("/it/") ? "it" : "es"))) as "es" | "en" | "fr" | "it";
  const badge = lang === "en" ? "European Programme" : (lang === "fr" ? "Programme Européen" : (lang === "it" ? "Programma Europeo" : "Programa Europeo"));
  const subtitle = SUBTITLE[lang];
  const whatTitle = WHAT[lang];
  const ctaTitle = CTA[lang];
  const ctaBtn = lang === "en" ? "Contact our team" : (lang === "fr" ? "Contacter notre équipe" : (lang === "it" ? "Contatta il nostro team" : "Contactar con nuestro equipo"));
  const ctaSub = lang === "en" ? "Our expert team can help you develop a competitive proposal and find the right partners." : (lang === "fr" ? "Notre équipe d'experts peut vous aider à élaborer une proposition compétitive et à trouver les bons partenaires." : (lang === "it" ? "Il nostro team di esperti può aiutarti a sviluppare una proposta competitiva e a trovare i partner giusti." : "Nuestro equipo de expertos puede ayudarte a desarrollar una propuesta competitiva y encontrar los socios adecuados."));
  const projBadge = lang === "en" ? "Our participation" : (lang === "fr" ? "Notre participation" : (lang === "it" ? "La nostra partecipazione" : "Nuestra participación"));
  const projTitle = lang === "en" ? `Finnova ${programmeEn} Projects` : (lang === "fr" ? `Projets ${programme} de Finnova` : (lang === "it" ? `Progetti ${programme} di Finnova` : `Proyectos ${programme} de Finnova`));
  const projSub = lang === "en" ? `Finnova Foundation actively participates in projects funded by the ${programmeEn} programme.` : (lang === "fr" ? `La Fondation Finnova participe activement aux projets financés par le programme ${programmeEn}.` : (lang === "it" ? `La Fondazione Finnova partecipa attivamente ai progetti finanziati dal programma ${programmeEn}.` : `La Fundación Finnova participa activamente en proyectos financiados por el programa ${programme}.`));
  const moreInfo = lang === "en" ? "More information" : (lang === "fr" ? "Plus d'informations" : (lang === "it" ? "Maggiori informazioni" : "Más información"));
  const consortium = lang === "en" ? "Consortium" : (lang === "fr" ? "Consortium" : (lang === "it" ? "Consorzio" : "Consorcio"));

  return (
    <>
      <section className="bg-hero-gradient py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.6 }} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4"><div className="h-px w-12 bg-accent" /><span className="text-accent font-semibold text-sm tracking-widest uppercase">{badge}</span></div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight"><span className="text-gradient">{lang === "en" ? programmeEn : programme}</span></h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">{subtitle}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="h-px w-12 bg-accent" /><span className="text-accent font-semibold text-sm tracking-widest uppercase">{projBadge}</span><div className="h-px w-12 bg-accent" /></div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{projTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{projSub}</p>
          </motion.div>
          <div className="space-y-6">{projects.map((p,i)=>(
            <motion.div key={p.id} initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ delay:i*0.08 }} className="bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all">
              <div className="flex flex-col md:flex-row md:items-start gap-5">
                {(p.logoWide || p.logo) && <img src={p.logoWide ?? p.logo} alt={p.title} className="h-16 w-auto max-w-[120px] object-contain shrink-0" loading="lazy" />}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2">{p.title}</h3>
                  {p.subtitulo && <p className="text-sm text-muted-foreground mb-2">{p.subtitulo}</p>}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {p.codigo && <span className="text-xs font-mono bg-muted/80 text-muted-foreground font-semibold px-3 py-1 rounded-full border border-border/50">ID: {p.codigo}</span>}
                    {p.presupuesto && <span className="text-xs bg-accent/10 text-accent font-semibold px-3 py-1 rounded-full">💰 {p.presupuesto}</span>}
                    {p.ayuda && <span className="text-xs bg-accent/10 text-accent font-semibold px-3 py-1 rounded-full">🇪🇺 {p.ayuda}</span>}
                    {p.duracion && <span className="text-xs bg-muted text-muted-foreground font-medium px-3 py-1 rounded-full">⏱ {p.duracion}</span>}
                    {p.paises && <span className="text-xs bg-muted text-muted-foreground font-medium px-3 py-1 rounded-full">🌍 {p.paises.join(", ")}</span>}
                  </div>
                  {p.descripcion && <p className="text-muted-foreground leading-relaxed text-sm mb-2">{p.descripcion}</p>}
                  {p.socios && <div className="mt-3 pt-3 border-t border-border"><p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">{consortium}</p><p className="text-sm text-muted-foreground">{p.socios.join(" · ")}</p></div>}
                  {p.web && <a href={p.web} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 text-sm text-accent hover:underline font-medium">{moreInfo} <ExternalLink className="w-3.5 h-3.5" /></a>}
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
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">{ctaTitle}</h2>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">{ctaSub}</p>
            <a href={`/${lang}/#contacto`} className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">{ctaBtn}</a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
