"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getDict, type Lang } from "@/lib/i18n";

const PROG_LINKS = [
  '', '', '', '',
  'https://single-market-economy.ec.europa.eu/access-to-finance/cosme-programme_en',
  'https://next-generation-eu.europa.eu/',
  'https://eic.ec.europa.eu/eic-funding/eic-accelerator_en',
  'https://commission.europa.eu/strategy-and-policy/priorities-2019-2024/european-green-deal_en',
];
const PROG_PATHS = ['horizon', 'life', 'interreg', 'erasmus', '', '', '', ''];

export default function EuProgramsSection({ lang = 'es' }: { lang?: Lang }) {
  const t = getDict(lang).programmes;

  return (
    <section className="py-24 bg-dark-section relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-finnova-sky/5 blur-3xl" />
      <div className="container relative z-10 mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.badge}</span>
            <div className="h-px w-12 bg-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">{t.title}</h2>
          <p className="text-lg text-primary-foreground/60 max-w-2xl mx-auto">{t.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {t.items.map((program, i) => {
            const extHref = PROG_LINKS[i];
            const intPath = PROG_PATHS[i] ? `/${lang}/programas/${PROG_PATHS[i]}` : '';
            const href = intPath || extHref || '#';
            const isExt = href.startsWith('http');
            return (
              <motion.div key={program.name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}>
                <a href={href} target={isExt ? "_blank" : undefined} rel={isExt ? "noopener noreferrer" : undefined}
                  className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-xl p-5 text-center hover:bg-primary-foreground/10 hover:border-accent/30 transition-all duration-300 group flex flex-col items-center justify-center h-full min-h-[90px]">
                  <h3 className="text-base font-bold text-primary-foreground group-hover:text-accent transition-colors mb-1">{program.name}</h3>
                  <p className="text-xs text-primary-foreground/50 mb-2">{program.desc}</p>
                  <span className="flex items-center gap-1 text-xs text-accent/70 group-hover:text-accent transition-colors font-medium">
                    {t.viewProjects} <ArrowRight className="w-3 h-3" />
                  </span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
