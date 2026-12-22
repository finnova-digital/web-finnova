"use client";


import { motion } from "framer-motion";
import { ExternalLink, Microscope, Zap, Globe2, Lightbulb } from "lucide-react";

export interface ProgramProject {
  id: string;
  title: string;
  codigo?: string;
  programa?: string;
  periodo?: string;
  presupuesto?: string;
  cofinanciacion?: string;
  coordinador?: string;
  descripcion?: string;
  detalle?: string;
  tags?: string[];
  socios?: string[];
  nsocios?: string;
  web?: string;
  logo?: string;
  logoWide?: string;
}


const pilares = [
  {
    number: "1",
    title: "Ciencia Excelente",
    subtitle: "Excellent Science",
    desc: "Fortalece la base científica de la UE y apoya la investigación de frontera. Incluye el European Research Council y las Marie Skłodowska-Curie Actions, orientadas a la formación, movilidad y desarrollo de carreras científicas.",
    icon: Microscope,
    color: "from-purple-600 to-indigo-600",
  },
  {
    number: "2",
    title: "Retos Globales y Competitividad Industrial Europea",
    subtitle: "Global Challenges and European Industrial Competitiveness",
    desc: "Financia proyectos colaborativos destinados a abordar grandes retos sociales: salud, cultura, seguridad civil, digitalización, clima, energía y alimentación.",
    icon: Globe2,
    color: "from-blue-600 to-cyan-600",
  },
  {
    number: "3",
    title: "Europa Innovadora",
    subtitle: "Innovative Europe",
    desc: "Impulsa innovaciones disruptivas y apoya el crecimiento de empresas innovadoras a través del European Innovation Council, que financia tecnologías emergentes y startups con alto potencial.",
    icon: Lightbulb,
    color: "from-orange-500 to-amber-500",
  },
];

export default function ProgramHorizonClient({ projects }: { projects: ProgramProject[] }) {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">Programa Europeo</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Horizon <span className="text-gradient">Europe</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">
              El principal programa marco de la UE para la financiación de la investigación y la innovación durante el periodo 2021-2027.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Qué es Horizon */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-4xl mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">¿Qué es Horizon Europe?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Horizon Europe es el principal programa marco de la Unión Europea para la financiación de la investigación y la innovación durante el periodo 2021-2027. Su finalidad es reforzar la base científica y tecnológica de Europa, mejorar la capacidad de innovación, impulsar la competitividad de la industria europea y contribuir a abordar los principales retos sociales, económicos y medioambientales.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              El programa cuenta con un presupuesto aproximado de{" "}
              <span className="font-semibold text-foreground">95.500 millones de euros</span>, convirtiéndose en uno de los mayores instrumentos de financiación pública para investigación e innovación a nivel mundial.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { value: "95.500 M€", label: "Presupuesto total 2021-2027" },
              { value: "3 pilares", label: "Estructura del programa" },
              { value: "Consorcio", label: "Forma de participación" },
              { value: "Excelencia", label: "Criterio principal de evaluación" },
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 text-center shadow-card">
                <div className="text-2xl font-extrabold text-accent mb-2">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Objectives */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-2xl p-8 mb-16 shadow-card">
            <h3 className="text-xl font-bold text-foreground mb-6">Objetivos estratégicos</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Fortalecer la excelencia científica y el liderazgo europeo en investigación",
                "Fomentar la innovación y la competitividad industrial",
                "Impulsar soluciones a desafíos globales: cambio climático, salud, transición energética y digitalización",
                "Promover la cooperación entre centros de investigación, universidades, empresas y administraciones públicas",
                "Apoyar las prioridades políticas de la UE: Pacto Verde Europeo y transición digital",
              ].map((obj, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                  <p className="text-sm text-muted-foreground">{obj}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pilares */}
      <section className="py-20 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Los tres pilares de Horizon Europe</h2>
            <p className="text-primary-foreground/60 max-w-2xl mx-auto">
              El programa se organiza en tres pilares principales que estructuran los diferentes tipos de proyectos financiables.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {pilares.map((pilar, i) => (
              <motion.div
                key={pilar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${pilar.color} p-6`}>
                  <div className="text-5xl font-black text-white/20 mb-2">{pilar.number}</div>
                  <h3 className="text-lg font-bold text-white leading-tight">{pilar.title}</h3>
                  <p className="text-white/60 text-xs mt-1">{pilar.subtitle}</p>
                </div>
                <div className="p-6">
                  <p className="text-primary-foreground/70 text-sm leading-relaxed">{pilar.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          {/* Evaluación */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-10 bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl p-6">
            <h3 className="text-primary-foreground font-semibold mb-3">Criterios de evaluación</h3>
            <div className="flex flex-wrap gap-4">
              {["Excelencia científica", "Impacto potencial", "Calidad de la implementación"].map((c) => (
                <div key={c} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-primary-foreground/70 text-sm">{c}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Proyectos Finnova */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">Nuestra participación</span>
              <div className="h-px w-12 bg-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Proyectos Horizon Europe de Finnova</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              La Fundación Finnova participa en proyectos de investigación e innovación financiados por Horizon Europe.
            </p>
          </motion.div>
          <div className="space-y-8">
            {projects.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all"
              >
                <div className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 border border-blue-200 flex items-center justify-center shrink-0">
                      {p.logoWide || p.logo ? (
                        <img
                          src={p.logoWide ?? p.logo}
                          alt={`Logo ${p.title}`}
                          className="max-h-12 max-w-full object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <Zap className="w-10 h-10 text-blue-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h3 className="text-xl font-bold text-foreground">{p.title}</h3>
                        <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full">🇪🇺 {p.programa}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {p.periodo && <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">📅 {p.periodo}</span>}
                        {p.codigo && <span className="text-xs font-mono bg-muted/80 text-muted-foreground font-semibold px-3 py-1 rounded-full border border-border/50">ID: {p.codigo}</span>}
                        {p.presupuesto && <span className="text-xs bg-accent/10 text-accent font-semibold px-3 py-1 rounded-full">💰 {p.presupuesto}</span>}
                        {p.coordinador && <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">🏛️ {p.coordinador}</span>}
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-3">{p.descripcion}</p>
                      <p className="text-muted-foreground leading-relaxed text-sm">{p.detalle}</p>
                      {p.tags && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {p.tags.map((tag) => (
                            <span key={tag} className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-md font-medium">{tag}</span>
                          ))}
                        </div>
                      )}
                      {p.socios && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Consorcio</p>
                          <p className="text-sm text-muted-foreground">{p.socios.join(" · ")}</p>
                        </div>
                      )}
                      {p.web && (
                        <a href={p.web} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 text-sm text-accent hover:underline font-medium">
                          Visitar web del proyecto <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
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
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              ¿Quieres participar en un proyecto Horizon Europe?
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
              Nuestro equipo de expertos puede ayudarte a diseñar una propuesta ganadora y a encontrar los socios adecuados para tu consorcio.
            </p>
            <a href="/#contacto" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl">
              Contactar con nuestro equipo
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
