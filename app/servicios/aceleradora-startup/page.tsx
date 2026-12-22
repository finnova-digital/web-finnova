"use client";

import { motion } from "framer-motion";
import { Rocket, Target, Users2, Trophy, Lightbulb, ExternalLink } from "lucide-react";

const fases = [
  {
    num: "01",
    title: "Lanzamiento del reto",
    desc: "Se lanza un desafío alineado con los Objetivos de Desarrollo Sostenible de la ONU y los programas de financiación de la UE.",
  },
  {
    num: "02",
    title: "Formación en Fondos Europeos",
    desc: "Todos los participantes acceden a la plataforma de formación gamificada EU Training Platform para aprender sobre fondos europeos.",
  },
  {
    num: "03",
    title: "Mentoring y desarrollo",
    desc: "Los equipos compiten con el apoyo y la mentoría de expertos en innovación, sostenibilidad y financiación europea.",
  },
  {
    num: "04",
    title: "Ceremonia final",
    desc: "Un jurado internacional decide junto con el voto del público el equipo ganador. El premio es un ticket de aceleración.",
  },
  {
    num: "05",
    title: "Ticket de Aceleración",
    desc: "El equipo ganador recibe apoyo para presentar su proyecto a una convocatoria europea con financiación de entre 1 y 7 millones de euros.",
  },
];

export default function AceleradoraPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">Servicios</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Aceleradora de <span className="text-gradient">Startups</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">
              Startup Europe Accelerathon identifica ideas innovadoras financiables por la UE, alineadas con los ODS. Aceleramos startups y PYMEs hacia modelos de negocio sostenibles y circulares.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Qué es */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-6">¿Qué es el Startup Europe Accelerathon?</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                El Startup Europe Accelerathon es un programa de innovación abierta implementado por Finnova en el marco del Startup Europe Awards de la DG Connect, que identifica ideas innovadoras financiables por la Unión Europea como LIFE, Green Deal, Horizon Europe y NextGeneration EU.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                El programa sigue los indicadores de los Objetivos de Desarrollo Sostenible de las Naciones Unidas, contribuyendo a los ODS propuestos desde cada desafío.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: "500+", label: "Empresas aceleradas" },
                  { value: "1-7M€", label: "Financiación potencial" },
                  { value: "2016", label: "Año de inicio" },
                ].map((s) => (
                  <div key={s.label} className="bg-card border border-border rounded-xl p-4 text-center shadow-card">
                    <div className="text-xl font-extrabold text-accent mb-1">{s.value}</div>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
              {[
                { icon: Lightbulb, title: "Innovación abierta", desc: "Metodología probada desde 2016 para identificar ideas disruptivas alineadas con la UE." },
                { icon: Target, title: "Financiación UE", desc: "LIFE, Horizon Europe, Green Deal, NextGeneration EU y más programas europeos." },
                { icon: Users2, title: "Mentoring experto", desc: "Acompañamiento por expertos en innovación, sostenibilidad y fondos europeos." },
                { icon: Trophy, title: "Reconocimiento", desc: "Premio internacional con jurado europeo y voto popular en ceremonia final." },
              ].map((f, i) => (
                <div key={f.title} className="bg-card border border-border rounded-xl p-5 shadow-card">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
                    <f.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-bold text-sm text-foreground mb-1">{f.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="py-16 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-foreground mb-3">¿Cómo funciona?</h2>
            <p className="text-primary-foreground/60 max-w-2xl mx-auto">Un proceso estructurado en 5 fases para llevar tu idea desde el concepto hasta la financiación europea.</p>
          </motion.div>
          <div className="flex flex-col md:flex-row gap-4 max-w-5xl mx-auto">
            {fases.map((f, i) => (
              <motion.div key={f.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="flex-1 bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl p-5">
                <div className="text-3xl font-black text-accent/30 mb-2">{f.num}</div>
                <h3 className="font-bold text-primary-foreground mb-2 text-sm">{f.title}</h3>
                <p className="text-xs text-primary-foreground/60 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mt-10">
            <a href="https://www.accelerathon.eu/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-6 py-3 rounded-xl hover:bg-accent/90 transition-all">
              Acceder a Accelerathon.eu <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">¿Tienes una idea innovadora?</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">Inscríbete en el Accelerathon y compite por un ticket de aceleración para acceder a financiación europea de hasta 7 millones de euros.</p>
            <a href="/#contacto" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">
              Solicitar más información
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
