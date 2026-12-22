"use client";

import { motion } from "framer-motion";
import { GraduationCap, Monitor, Users2, Award, BookOpen, Gamepad2 } from "lucide-react";

const modalidades = [
  { icon: Monitor, title: "E-learning", desc: "Cursos online a tu ritmo con acceso ilimitado a la plataforma gamificada EU Training Platform." },
  { icon: Users2, title: "Presencial", desc: "Formación presencial en nuestras instalaciones de Bruselas y delegaciones en España." },
  { icon: BookOpen, title: "Conferencias y seminarios", desc: "Jornadas formativas sobre programas específicos: Horizon, LIFE, Interreg, Erasmus+ y NextGeneration EU." },
  { icon: Gamepad2, title: "Gamificado", desc: "Metodología innovadora con retos, puntos y recompensas para hacer el aprendizaje más efectivo y motivador." },
];

const cursos = [
  {
    title: "Introducción a los Fondos Europeos",
    desc: "Visión general de los principales programas de financiación de la UE para el periodo 2021-2027.",
    nivel: "Básico",
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Horizon Europe: Cómo participar",
    desc: "Guía práctica para elaborar propuestas competitivas en el programa marco de investigación e innovación.",
    nivel: "Intermedio",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Programa LIFE: Medio ambiente y clima",
    desc: "Claves para acceder al único instrumento financiero de la UE dedicado exclusivamente al medio ambiente.",
    nivel: "Intermedio",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Interreg y Cooperación Territorial",
    desc: "Cómo construir consorcios internacionales y participar en programas de cooperación transfronteriza.",
    nivel: "Avanzado",
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "Erasmus+ para organizaciones",
    desc: "Acceso a oportunidades de movilidad y cooperación para universidades, empresas y organizaciones educativas.",
    nivel: "Básico",
    color: "bg-green-100 text-green-700",
  },
  {
    title: "NextGeneration EU y fondos de recuperación",
    desc: "Cómo aprovechar los fondos de recuperación post-COVID para proyectos de digitalización y sostenibilidad.",
    nivel: "Avanzado",
    color: "bg-purple-100 text-purple-700",
  },
];

export default function CursosPage() {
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
              Cursos de Fondos <span className="text-gradient">Europeos</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">
              Formación diseñada por expertos en la UE. Plataforma e-learning gamificada con tutorías constantes. Obtén tu certificado oficial Finnova y accede a financiación para tus proyectos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* EU Training Platform */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-block bg-accent/10 text-accent text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wide">EU Training Platform</div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Aprende de los mejores expertos en fondos europeos</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Nuestra plataforma EU Training Platform ofrece cursos presenciales, e-learning, conferencias y seminarios sobre fondos europeos. Elige la opción que mejor se adapte a ti y empieza a dominar los instrumentos de financiación de la Unión Europea.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Todos los cursos cuentan con tutorías constantes de expertos y certificación oficial Finnova, reconocida en el entorno europeo.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Certificación oficial", "Tutorías incluidas", "Acceso flexible", "Contenido actualizado"].map((tag) => (
                  <div key={tag} className="flex items-center gap-1.5 text-sm text-foreground">
                    <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                    </div>
                    {tag}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
              {[
                { value: "10.000+", label: "Personas formadas" },
                { value: "6", label: "Modalidades de formación" },
                { value: "15+", label: "Años formando" },
                { value: "100%", label: "Certificación oficial" },
              ].map((s) => (
                <div key={s.label} className="bg-card border border-border rounded-xl p-6 text-center shadow-card">
                  <div className="text-2xl font-extrabold text-accent mb-1">{s.value}</div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modalidades */}
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-3">Modalidades de formación</h2>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-5">
            {modalidades.map((m, i) => (
              <motion.div key={m.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="bg-card border border-border rounded-xl p-6 text-center shadow-card">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <m.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{m.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Catálogo de cursos */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-3">Nuestros cursos</h2>
            <p className="text-muted-foreground">Desde nivel básico hasta avanzado en cada programa europeo</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cursos.map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-accent" />
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.color}`}>{c.nivel}</span>
                </div>
                <h3 className="font-bold text-foreground mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">Empieza a dominar los fondos europeos</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">Accede a nuestros cursos y obtén tu certificación oficial Finnova. Formación práctica diseñada por expertos en financiación europea.</p>
            <a href="/#contacto" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">
              Solicitar información sobre cursos
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
