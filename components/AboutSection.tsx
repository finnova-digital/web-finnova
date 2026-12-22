"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Globe, Users, Award } from "lucide-react";
import Image from "next/image";
import { getDict, type Lang } from "@/lib/i18n";

const ICONS = [Globe, Users, Award, CheckCircle2];

export default function AboutSection({ lang = 'es' }: { lang?: Lang }) {
  const t = getDict(lang).about;

  return (
    <section id="about" className="py-28 bg-section-gradient overflow-x-clip">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-hero">
              <Image src="/assets/about-team.png" alt="Finnova team" width={800} height={600} className="w-full h-auto object-cover aspect-[4/3]" />
              <div className="absolute inset-0 bg-gradient-to-t from-finnova-deep/30 to-transparent" />
            </div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-card rounded-xl p-5 shadow-card-hover border border-border/50 max-w-[220px]">
              <div className="text-3xl font-extrabold text-accent mb-1">2010</div>
              <p className="text-sm text-muted-foreground">{t.founded}</p>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.badge}</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              {t.title}{" "}<span className="text-gradient">{t.titleGradient}</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">{t.p1}</p>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">{t.p2}</p>
            <div className="space-y-4">
              {t.highlights.map((text, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    {(() => { const Icon = ICONS[i] || CheckCircle2; return <Icon className="w-4 h-4 text-accent" />; })()}
                  </div>
                  <p className="text-foreground/80 text-sm">{text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
