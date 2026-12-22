"use client";


import { motion } from "framer-motion";
import { ExternalLink, Leaf, Droplets, Wind, Recycle } from "lucide-react";

export interface ProgramProject {
  id: string;
  title: string;
  codigo?: string;
  presupuesto?: string;
  cofinanciacion?: string;
  duracion?: string;
  inicio?: string;
  descripcion?: string;
  detalle?: string;
  socios?: string[];
  nsocios?: string;
  web?: string;
  logo?: string;
  logoWide?: string;
}


const subprogramas = [
  {
    title: "Medio Ambiente",
    presupuesto: "3.488 millones €",
    porcentaje: "60% costes subvencionables (75% para proyectos de Naturaleza y Biodiversidad prioritarios)",
    beneficiarios:
      "Consorcios formados por universidades, centros tecnológicos, entidades públicas o mixtas, pymes, cooperativas, ONGs, startups y emprendedores",
    subprogramas: [
      {
        name: "Naturaleza y Biodiversidad",
        presupuesto: "2.143 M€",
        desc: "Protección y restauración de la naturaleza de Europa, detener y revertir la pérdida de biodiversidad.",
      },
      {
        name: "Economía Circular y Calidad de Vida",
        presupuesto: "1.345 M€",
        desc: "Facilitar la transición hacia una economía sostenible, circular, libre de tóxicos, eficiente en energía y resistente al clima.",
      },
      {
        name: "Medio Ambiente y Eficiencia de Recursos",
        presupuesto: "",
        desc: "Proyectos que desarrollen enfoques de gestión, mejores prácticas y soluciones para retos medioambientales.",
        cierre: "Cierre de plazo: 14 de julio",
      },
    ],
    color: "from-green-600 to-teal-600",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  {
    title: "Acción por el Clima",
    presupuesto: "1.944 millones €",
    porcentaje: "60% costes subvencionables (hasta 95% para acciones de coordinación y apoyo)",
    beneficiarios:
      "Universidades, centros de investigación, pymes, startups, entidades sociales, cooperativas energéticas y organismos públicos",
    subprogramas: [
      {
        name: "Mitigación del Cambio Climático y Adaptación",
        presupuesto: "947 M€",
        desc: "Apoya la aplicación del marco de política climática de la UE para 2030 y el objetivo de neutralidad climática para 2050.",
      },
      {
        name: "Transición hacia las Energías Limpias",
        presupuesto: "997 M€",
        desc: "Estimular inversiones y acelerar el despliegue tecnológico, digitalización y nuevos modelos de negocio para energías renovables.",
      },
    ],
    color: "from-blue-600 to-cyan-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
];

export default function ProgramLifeClient({ projects }: { projects: ProgramProject[] }) {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                Programa Europeo
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Programa <span className="text-gradient">LIFE</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">
              El único instrumento financiero de la UE dedicado exclusivamente al medio ambiente y la acción por el clima para el período 2021-2027.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Qué es LIFE */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              ¿Qué es el Programa LIFE?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              El Programa LIFE es el único instrumento financiero de la Unión Europea dedicado, de forma exclusiva, al medio ambiente y a la acción por el clima para el periodo 2021-2027. A lo largo de su historia, ha impulsado un cambio fundamental en el medio ambiente y en la vida de las personas con más de 6.000 proyectos a nivel local.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Su objetivo general es ser uno de los principales contribuyentes al Pacto Verde Europeo, buscando transformar a la UE en una sociedad justa, próspera y con una economía climáticamente neutra en 2050. Para este periodo, el programa cuenta con una dotación financiera total de{" "}
              <span className="font-semibold text-foreground">5.432 millones de euros</span>.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Este programa está dividido en dos subprogramas: uno orientado al{" "}
              <span className="font-semibold text-foreground">medioambiente</span> (75% de la financiación) y otro destinado a la{" "}
              <span className="font-semibold text-foreground">acción por el clima</span> (25% del presupuesto).
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
          >
            {[
              { value: "5.432 M€", label: "Presupuesto total 2021-2027" },
              { value: "+6.000", label: "Proyectos financiados históricamente" },
              { value: "2021–2027", label: "Periodo de aplicación" },
              { value: "60%", label: "Cofinanciación típica" },
            ].map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 text-center shadow-card">
                <div className="text-2xl font-extrabold text-accent mb-2">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Subprogramas */}
      <section className="py-20 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Subprogramas</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              El Programa LIFE se estructura en dos grandes subprogramas con áreas prioritarias diferenciadas.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {subprogramas.map((sub, i) => (
              <motion.div
                key={sub.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`bg-card border ${sub.border} rounded-2xl overflow-hidden shadow-card`}
              >
                <div className={`bg-gradient-to-r ${sub.color} p-6 text-white`}>
                  <h3 className="text-xl font-bold mb-1">{sub.title}</h3>
                  <p className="text-white/80 text-sm">Presupuesto: <strong>{sub.presupuesto}</strong></p>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Cofinanciación</p>
                    <p className="text-sm text-foreground">{sub.porcentaje}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Beneficiarios</p>
                    <p className="text-sm text-muted-foreground">{sub.beneficiarios}</p>
                  </div>
                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Áreas prioritarias</p>
                    {sub.subprogramas.map((area) => (
                      <div key={area.name} className="rounded-lg bg-muted/50 p-3">
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <p className="text-sm font-semibold text-foreground">{area.name}</p>
                          {area.presupuesto && (
                            <span className="text-xs bg-accent/10 text-accent font-semibold px-2 py-0.5 rounded-full whitespace-nowrap">{area.presupuesto}</span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{area.desc}</p>
                        {area.cierre && (
                          <p className="text-xs text-accent font-medium mt-1">📅 {area.cierre}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Próxima convocatoria */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 bg-accent/10 border border-accent/20 rounded-xl p-6 text-center"
          >
            <p className="text-foreground font-semibold text-lg">
              📅 Próxima convocatoria: <span className="text-accent">septiembre – octubre de 2026</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Recursos / Videos */}
      <section className="py-16 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl font-bold text-primary-foreground mb-2">Recursos y formación</h2>
            <p className="text-primary-foreground/60">Vídeos informativos del Programa LIFE</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <a
              href="https://www.youtube.com/watch?v=TcjcY40YVio"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-xl p-5 hover:bg-primary-foreground/20 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <div>
                <p className="text-primary-foreground font-semibold text-sm group-hover:text-accent transition-colors">EU Life Info Days 2026</p>
                <p className="text-primary-foreground/50 text-xs flex items-center gap-1 mt-0.5">Ver en YouTube <ExternalLink className="w-3 h-3" /></p>
              </div>
            </a>
            <a
              href="https://www.youtube.com/watch?v=CuovwpwuOzM"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-xl p-5 hover:bg-primary-foreground/20 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <div>
                <p className="text-primary-foreground font-semibold text-sm group-hover:text-accent transition-colors">LIFE Programme – protecting the environment and climate</p>
                <p className="text-primary-foreground/50 text-xs flex items-center gap-1 mt-0.5">Ver en YouTube <ExternalLink className="w-3 h-3" /></p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Proyectos Finnova en LIFE */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">Nuestra participación</span>
              <div className="h-px w-12 bg-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Proyectos LIFE de Finnova
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              La Fundación Finnova participa activamente en proyectos financiados por el programa LIFE en áreas de medioambiente, biodiversidad y energía.
            </p>
          </motion.div>

          <div className="space-y-8">
            {projects.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all"
              >
                <div className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Logo placeholder */}
                    <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-green-100 to-teal-100 border border-green-200 flex items-center justify-center shrink-0">
                      {p.logoWide || p.logo ? (
                        <img
                          src={p.logoWide ?? p.logo}
                          alt={`Logo ${p.title}`}
                          className="max-h-12 max-w-full object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <Leaf className="w-10 h-10 text-green-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-3">{p.title}</h3>
                      {/* Meta tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {p.presupuesto && (
                          <span className="text-xs bg-accent/10 text-accent font-semibold px-3 py-1 rounded-full">
                            💰 {p.presupuesto}
                          </span>
                        )}
                        {p.cofinanciacion && (
                          <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full">
                            🇪🇺 {p.cofinanciacion}
                          </span>
                        )}
                        {p.duracion && (
                          <span className="text-xs bg-muted text-muted-foreground font-medium px-3 py-1 rounded-full">
                            ⏱ {p.duracion}
                          </span>
                        )}
                        {p.inicio && (
                          <span className="text-xs bg-muted text-muted-foreground font-medium px-3 py-1 rounded-full">
                            📅 Inicio: {p.inicio}
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-4">{p.descripcion}</p>
                      <p className="text-muted-foreground leading-relaxed text-sm">{p.detalle}</p>
                      {p.socios && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                            Consorcio {p.nsocios ? `(${p.nsocios})` : ""}
                          </p>
                          <p className="text-sm text-muted-foreground">{p.socios.join(" · ")}</p>
                        </div>
                      )}
                      {p.web && (
                        <a
                          href={p.web}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 mt-4 text-sm text-accent hover:underline font-medium"
                        >
                          Más información <ExternalLink className="w-3.5 h-3.5" />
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
              ¿Tienes un proyecto para el Programa LIFE?
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
              Nuestro equipo de expertos en fondos europeos puede ayudarte a diseñar, desarrollar y gestionar tu propuesta.
            </p>
            <a
              href="/#contacto"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl"
            >
              Solicitar asesoramiento
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
