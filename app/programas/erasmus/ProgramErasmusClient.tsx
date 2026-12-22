"use client";


import { motion } from "framer-motion";
import { ExternalLink, GraduationCap, Globe2, Wifi, Leaf, Users2 } from "lucide-react";

export interface ProgramProject {
  id: string;
  title: string;
  codigo?: string;
  presupuesto?: string;
  duracion?: string;
  descripcion?: string;
  detalle?: string;
  coordinador?: string;
  socios?: string[];
  tags?: string[];
  web?: string;
  logo?: string;
  logoWide?: string;
}


const accionesClave = [
  {
    key: "KA1",
    title: "Movilidad de las personas",
    desc: "Apoya oportunidades de movilidad para estudiantes, alumnado en formación profesional, personal educativo, jóvenes y profesionales. Permite estudiar, formarse o adquirir experiencia laboral en otro país.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    key: "KA2",
    title: "Cooperación entre organizaciones e instituciones",
    desc: "Financia proyectos de cooperación entre universidades, centros educativos, empresas, administraciones públicas y organizaciones sociales. Incluye Cooperation Partnerships, Small-scale Partnerships, Alliances for Innovation y Capacity Building projects.",
    color: "from-purple-500 to-indigo-500",
  },
  {
    key: "KA3",
    title: "Apoyo al desarrollo de políticas",
    desc: "Apoya iniciativas destinadas a mejorar el diseño y la implementación de políticas públicas en educación, formación, juventud y deporte, fomentando el diálogo entre responsables políticos, investigadores y actores del sector.",
    color: "from-orange-500 to-amber-500",
  },
];

const prioridades = [
  {
    icon: Users2,
    title: "Inclusión y diversidad",
    desc: "Promueve la participación de personas con menos oportunidades: jóvenes de entornos desfavorecidos, personas con discapacidad, residentes en zonas rurales o con acceso limitado a recursos educativos.",
  },
  {
    icon: Wifi,
    title: "Transformación digital",
    desc: "Apoya el desarrollo de competencias digitales y el uso de tecnologías innovadoras en la educación y la formación.",
  },
  {
    icon: Leaf,
    title: "Transición ecológica",
    desc: "Impulsa proyectos que contribuyen a la sostenibilidad ambiental y a la lucha contra el cambio climático, integrando la sostenibilidad en los sistemas educativos.",
  },
  {
    icon: Globe2,
    title: "Participación en la vida democrática",
    desc: "Promueve la participación activa de las personas jóvenes en la sociedad, fomentando el pensamiento crítico, el compromiso cívico y los valores europeos.",
  },
];

export default function ProgramErasmusClient({ projects }: { projects: ProgramProject[] }) {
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
              Erasmus<span className="text-gradient">+</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">
              El programa de la Unión Europea dedicado a apoyar la educación, la formación, la juventud y el deporte en Europa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Qué es Erasmus+ */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-4xl mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">¿Qué es el Programa Erasmus+?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Erasmus+ es el programa de la Unión Europea dedicado a apoyar la <strong>educación</strong>, la <strong>formación</strong>, la <strong>juventud</strong> y el <strong>deporte</strong> en Europa. A lo largo de su historia, ha mejorado la vida de millones de personas mediante experiencias de movilidad, proyectos internacionales y cooperación entre instituciones educativas y organizaciones sociales.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Durante el periodo 2021-2027, Erasmus+ cuenta con un presupuesto estimado de{" "}
              <span className="font-semibold text-foreground">26.200 millones de euros</span> y pone énfasis especial en la inclusión social, en la doble transición ecológica y digital, y en promover que las personas jóvenes participen activamente en la vida democrática.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              El programa también respalda las prioridades del Espacio Europeo de Educación, el Plan de Acción de Educación Digital, la Agenda Europea de Capacidades, el Pilar Europeo de Derechos Sociales, la Estrategia de la UE para la Juventud 2019-2027 y la dimensión europea del deporte.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "26.200 M€", label: "Presupuesto 2021-2027" },
              { value: "2021–2027", label: "Periodo de aplicación" },
              { value: "3 KA", label: "Acciones Clave" },
              { value: "4", label: "Prioridades horizontales" },
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 text-center shadow-card">
                <div className="text-2xl font-extrabold text-accent mb-2">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Acciones Clave */}
      <section className="py-20 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Acciones Clave (Key Actions)</h2>
            <p className="text-primary-foreground/60 max-w-2xl mx-auto">
              El programa Erasmus+ se organiza en tres Acciones Clave que financian distintos tipos de proyectos y actividades.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {accionesClave.map((ac, i) => (
              <motion.div
                key={ac.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${ac.color} p-6`}>
                  <div className="text-4xl font-black text-white/20 mb-2">{ac.key}</div>
                  <h3 className="text-lg font-bold text-white leading-tight">{ac.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-primary-foreground/70 text-sm leading-relaxed">{ac.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Prioridades */}
      <section className="py-20 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Prioridades horizontales</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cuatro prioridades transversales orientan todas las acciones financiadas por Erasmus+.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {prioridades.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 shadow-card flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <p.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Finnova en Erasmus+ */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Finnova y Erasmus+</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              La Fundación Finnova participa activamente en proyectos financiados por el programa Erasmus+, impulsando iniciativas de formación, emprendimiento, innovación y desarrollo de capacidades en colaboración con socios de toda Europa y de otras regiones del mundo. A través de estos proyectos, Finnova contribuye a fortalecer la cooperación internacional, promover nuevas oportunidades para jóvenes y profesionales, y fomentar soluciones innovadoras que respondan a los retos sociales, económicos y ambientales actuales.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Proyectos */}
      <section className="py-4 pb-24 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">Nuestra participación</span>
              <div className="h-px w-12 bg-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Proyectos Erasmus+ de Finnova</h2>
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
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-yellow-100 to-orange-100 border border-yellow-200 flex items-center justify-center shrink-0">
                      {p.logoWide || p.logo ? (
                        <img
                          src={p.logoWide ?? p.logo}
                          alt={`Logo ${p.title}`}
                          className="max-h-10 max-w-full object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <GraduationCap className="w-9 h-9 text-orange-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-3">{p.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {p.codigo && <span className="text-xs font-mono bg-muted/80 text-muted-foreground font-semibold px-3 py-1 rounded-full border border-border/50">ID: {p.codigo}</span>}
                        {p.presupuesto && <span className="text-xs bg-accent/10 text-accent font-semibold px-3 py-1 rounded-full">💰 {p.presupuesto}</span>}
                        {p.duracion && <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">⏱ {p.duracion}</span>}
                        {p.coordinador && <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">🏛️ {p.coordinador}</span>}
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-3">{p.descripcion}</p>
                      {p.detalle && <p className="text-muted-foreground leading-relaxed text-sm">{p.detalle}</p>}
                      {p.tags && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {p.tags.map((tag) => (
                            <span key={tag} className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-md font-medium">{tag}</span>
                          ))}
                        </div>
                      )}
                      {p.socios && (
                        <div className="mt-5 pt-4 border-t border-border">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Consorcio</p>
                          <p className="text-sm text-muted-foreground">{p.socios.join(" · ")}</p>
                        </div>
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
              ¿Quieres desarrollar un proyecto Erasmus+?
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
              Finnova cuenta con experiencia en las tres Acciones Clave de Erasmus+ y en la gestión de proyectos de formación, innovación y cooperación internacional.
            </p>
            <a href="/#contacto" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl">
              Hablar con nuestro equipo
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
