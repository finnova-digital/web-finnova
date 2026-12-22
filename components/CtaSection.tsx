"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDict, type Lang } from "@/lib/i18n";

export default function CtaSection({ lang = 'es' }: { lang?: Lang }) {
  const t = getDict(lang).cta;

  return (
    <section id="contacto" className="py-28 bg-dark-section relative overflow-hidden">
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute bottom-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full bg-finnova-sky/5 blur-3xl" />
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.badge}</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              {t.title}{" "}<span className="text-gradient">{t.titleGradient}</span>{t.titleEnd}
            </h2>
            <p className="text-lg text-primary-foreground/60 leading-relaxed mb-10">{t.subtitle}</p>
            <Button variant="hero" size="lg" asChild>
              <a href="mailto:info@finnova.eu">{t.button}<ArrowRight className="ml-1" /></a>
            </Button>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-6">
            {[
              { icon: MapPin, title: t.hq, text: t.hqAddress },
              { icon: MapPin, title: t.offices, text: t.officesAddress },
              { icon: Mail, title: t.write, text: t.writeDesc },
            ].map((card) => (
              <div key={card.title} className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
                    <card.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-primary-foreground mb-1">{card.title}</h3>
                    <p className="text-sm text-primary-foreground/60 whitespace-pre-line">{card.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
