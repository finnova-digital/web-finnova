"use client";

import { motion } from "framer-motion";
import { Video, MapPin, Users2, Mic2, Globe2, Calendar } from "lucide-react";

const tipos = [
  {
    icon: MapPin,
    title: "Eventos presenciales",
    desc: "Conferencias, jornadas y cumbres europeas en Bruselas y diversas comunidades autónomas. Networking de alto nivel con actores clave del ecosistema europeo.",
  },
  {
    icon: Video,
    title: "Seminarios online",
    desc: "Webinars y seminarios en formato digital, accesibles desde cualquier lugar. Sin desplazamientos, con la misma calidad de contenido y networking.",
  },
  {
    icon: Globe2,
    title: "Eventos híbridos",
    desc: "Lo mejor de ambos mundos: participación presencial y online simultánea, maximizando el alcance y la diversidad de los participantes.",
  },
  {
    icon: Mic2,
    title: "Mesas redondas y paneles",
    desc: "Debates de alto nivel con expertos, responsables políticos, investigadores y líderes empresariales sobre los grandes temas de la agenda europea.",
  },
];

const temas = [
  "Fondos Europeos y Financiación UE",
  "Innovación y Emprendimiento",
  "Sostenibilidad y Medio Ambiente",
  "Digitalización y Tecnología 5G",
  "Economía Circular",
  "Transición Energética",
  "Empleabilidad y Formación",
  "Proyectos LIFE, Horizon e Interreg",
  "NextGeneration EU",
  "Startup Europe Awards",
];

export default function SeminariosPage() {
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
              Organización de <span className="text-gradient">Seminarios</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">
              Organizamos eventos, conferencias y seminarios —presenciales, online e híbridos— alineados con los ODS de la Unión Europea, creando contenido y espacios de networking para promover sinergias entre miembros.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro + stats */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-6">Eventos que conectan Europa</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                La Fundación Finnova organiza seminarios, conferencias y eventos en diferentes formatos —presenciales, online e híbridos— sobre temas alineados con los Objetivos de Desarrollo Sostenible (ODS) de la Unión Europea.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Creamos tanto contenido de valor como acciones de networking para fomentar sinergias entre organizaciones, investigadores, instituciones públicas y empresas del ecosistema europeo.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-3 gap-4">
              {[
                { value: "200+", label: "Seminarios realizados" },
                { value: "2.000+", label: "Ponentes participantes" },
                { value: "80.000+", label: "Asistentes totales" },
              ].map((s) => (
                <div key={s.label} className="bg-card border border-border rounded-xl p-5 text-center shadow-card">
                  <div className="text-2xl font-extrabold text-accent mb-1">{s.value}</div>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tipos de eventos */}
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-3">Formatos de eventos</h2>
            <p className="text-muted-foreground">Adaptamos el formato a tus necesidades y objetivos</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {tipos.map((t, i) => (
              <motion.div key={t.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <t.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{t.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Temáticas */}
      <section className="py-16 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-2xl font-bold text-primary-foreground mb-3">Temáticas que abordamos</h2>
            <p className="text-primary-foreground/60">Alineados con las prioridades de la agenda europea y los ODS de la ONU</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {temas.map((tema) => (
              <span key={tema} className="bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground/80 text-sm font-medium px-4 py-2 rounded-full">
                {tema}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">¿Quieres organizar un evento europeo?</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">Contamos con la experiencia y la red de contactos para organizar seminarios y eventos de impacto, tanto presenciales como online.</p>
            <a href="/#contacto" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">
              Solicitar información
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
