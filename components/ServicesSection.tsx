"use client";

import { motion } from "framer-motion";
import { FileText, Rocket, GraduationCap, CalendarCheck, Bell, Landmark, Briefcase, Trophy, ArrowRight } from "lucide-react";
import { getDict, type Lang } from "@/lib/i18n";

const ICONS = [FileText, Rocket, GraduationCap, CalendarCheck, Bell, Landmark, Briefcase, Trophy];
const LINKS = [
  { href: '', internal: true },   // consultoria
  { href: '', internal: true },   // aceleradora
  { href: '', internal: true },   // cursos
  { href: '', internal: true },   // seminarios
  { href: '', internal: true },   // alertas
  { href: 'https://finnova.eu/en/nextgeneration_eng', internal: false },
  { href: '', internal: true },   // empleabilidad
  { href: 'https://startupeuropeawards.eu/', internal: false },
];
const SERVICE_PATHS = ['consultoria-europea', 'aceleradora-startup', 'cursos-fondos-europeos', 'seminarios', 'alertas-mailing', '', 'empleabilidad', ''];

export default function ServicesSection({ lang = 'es' }: { lang?: Lang }) {
  const t = getDict(lang).services;

  return (
    <section id="servicios" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.badge}</span>
            <div className="h-px w-12 bg-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t.title}{" "}<span className="text-gradient">{t.titleGradient}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.items.map((service, i) => {
            const Icon = ICONS[i] || FileText;
            const link = LINKS[i];
            const href = link.internal && SERVICE_PATHS[i] ? `/${lang}/servicios/${SERVICE_PATHS[i]}` : link.href;
            return (
              <motion.a key={service.title} href={href} target={link.internal ? undefined : "_blank"} rel={link.internal ? undefined : "noopener noreferrer"}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 border border-border/50 flex flex-col">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{service.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-accent text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  {link.internal ? t.learnMore : t.seeMore}
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
