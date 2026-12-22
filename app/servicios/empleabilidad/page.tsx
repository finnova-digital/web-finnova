"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Globe2, Users2, ArrowRight, Star } from "lucide-react";

const servicios = [
  {
    icon: Briefcase,
    title: "Portal de empleo",
    desc: "Accede a las últimas ofertas de empleo y prácticas, nacionales e internacionales, filtradas por perfil y sector. Regístrate, adjunta tu CV y forma parte de nuestra comunidad.",
  },
  {
    icon: GraduationCap,
    title: "Next Talent Generation EU",
    desc: "Becas y oportunidades formativas en economía circular, medio ambiente, fondos europeos, comunicación y más. Priorizamos experiencias en el extranjero, principalmente en Europa.",
  },
  {
    icon: Globe2,
    title: "Prácticas internacionales",
    desc: "Ofertas de traineeship europeo que te proporcionarán experiencia real en el sector que elijas: economía circular, medio ambiente, fondos europeos, comunicación y muchos más.",
  },
  {
    icon: Users2,
    title: "Mentoría y acompañamiento",
    desc: "Acceso a una red de mentores expertos en el ecosistema europeo que te guiarán en tu desarrollo profesional y en la búsqueda de oportunidades.",
  },
];

const sectores = [
  "Economía circular",
  "Medio ambiente",
  "Fondos europeos",
  "Comunicación e innovación",
  "Tecnología y digitalización",
  "Sostenibilidad y energía",
  "Investigación e innovación",
  "Emprendimiento social",
];

export default function EmpleabilidadPage() {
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
              Portal de <span className="text-gradient">Empleabilidad</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">
              ¡Encuentra tu oportunidad laboral y dedícate a lo que más te apasiona! Accede a las últimas ofertas de empleo y prácticas, nacionales e internacionales, a través de nuestra plataforma.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-6">Tu puerta al mercado laboral europeo</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Desde nuestra plataforma puedes acceder a las últimas ofertas de empleo y prácticas, nacionales e internacionales. Regístrate, adjunta tu CV y completa tu perfil profesional para que las empresas puedan encontrarte.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Cuando aparezca una oferta alineada con tu perfil, serás candidato automáticamente. Trabajamos con organizaciones del ecosistema europeo de innovación y sostenibilidad.
              </p>
              <div className="space-y-3">
                {["Regístrate y completa tu perfil", "Sube tu CV y descripción profesional", "Las empresas te encuentran cuando hay una oferta", "Postula a prácticas y empleos internacionales"].map((step, i) => (
                  <div key={step} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-white">{i + 1}</div>
                    <p className="text-sm text-foreground">{step}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-card border border-border rounded-2xl p-8 shadow-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Star className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Next Talent Generation EU</p>
                    <p className="text-sm text-muted-foreground">Programa de becas y oportunidades europeas</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  Next Talent Generation EU ofrece información sobre becas y oportunidades a nivel teórico y práctico, incluyendo opciones de apoyo para trabajar en el extranjero, principalmente en Europa.
                </p>
                <a href="https://nextalentgeneration.eu/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-accent font-semibold hover:underline">
                  Solicitar información <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-3">Nuestros servicios de empleabilidad</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {servicios.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="bg-card border border-border rounded-xl p-6 shadow-card">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectores */}
      <section className="py-14 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
            <h2 className="text-2xl font-bold text-primary-foreground mb-3">Sectores con oportunidades</h2>
            <p className="text-primary-foreground/60">Accede a empleos y prácticas en los sectores más dinámicos del ecosistema europeo</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {sectores.map((s) => (
              <span key={s} className="bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground/80 text-sm font-medium px-4 py-2 rounded-full">{s}</span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">¿Buscas empleo o prácticas en Europa?</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">Regístrate en nuestra plataforma y accede a las mejores oportunidades laborales del ecosistema europeo de innovación y sostenibilidad.</p>
            <a href="https://nextalentgeneration.eu/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">
              Acceder al portal de empleo
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
