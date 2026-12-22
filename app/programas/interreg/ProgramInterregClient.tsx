"use client";


import { motion } from "framer-motion";
import { ExternalLink, MapPin, Users, Waves } from "lucide-react";

export interface ProgramProject {
  id: string;
  title: string;
  codigo?: string;
  programa?: string;
  subtitulo?: string;
  ayuda?: string;
  coste?: string;
  presupuesto?: string;
  cofinanciacion?: string;
  inicio?: string;
  fin?: string;
  duracion?: string;
  paises?: string;
  descripcion?: string;
  detalle?: string;
  tags?: string[];
  lider?: string;
  coordinador?: string;
  socios?: string[];
  nsocios?: string;
  web?: string;
  logo?: string;
  logoWide?: string;
}


export default function ProgramInterregClient({ projects }: { projects: ProgramProject[] }) {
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
              <span className="text-gradient">Interreg</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">
              Programas de cooperación territorial europea para impulsar el desarrollo regional y fortalecer la cohesión entre territorios.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Qué es Interreg */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Interreg Sudoe</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                El programa <strong>Interreg Sudoe</strong> es una iniciativa de financiación de la Unión Europea destinada a impulsar el desarrollo regional y fortalecer la cohesión en las regiones del suroeste europeo.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Con el objetivo de afrontar los desafíos compartidos por estos territorios —como la adaptación al cambio climático, la mejora de la cohesión social y el equilibrio territorial— el programa respalda proyectos de cooperación entre organizaciones e instituciones de Portugal, España y Francia.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Interreg Atlantic Area</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                El programa <strong>Interreg Atlantic Area</strong> financia proyectos de cooperación transnacional entre regiones de la fachada atlántica europea, incluyendo Portugal, España, Francia, Irlanda y el Reino Unido.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                El programa promueve la innovación, la sostenibilidad y el desarrollo inteligente en las regiones atlánticas, aprovechando sus recursos naturales y capacidades compartidas.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section className="py-8 pb-24 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">Nuestra participación</span>
              <div className="h-px w-12 bg-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Proyectos Interreg de Finnova</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Finnova participa en proyectos de cooperación territorial financiados por los programas Interreg Sudoe y Atlantic Area.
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
                  {/* Programme badge */}
                  <span className="inline-block text-xs bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full mb-4">
                    🇪🇺 {p.programa}
                  </span>
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-blue-100 to-teal-100 border border-blue-200 flex items-center justify-center shrink-0">
                      {p.logoWide || p.logo ? (
                        <img
                          src={p.logoWide ?? p.logo}
                          alt={`Logo ${p.title}`}
                          className="max-h-10 max-w-full object-contain"
                          loading="lazy"
                        />
                      ) : p.id === "smaccplus" ? (
                        <Waves className="w-9 h-9 text-teal-600" />
                      ) : (
                        <MapPin className="w-9 h-9 text-blue-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-1">{p.title}</h3>
                      {p.subtitulo && <p className="text-muted-foreground text-sm italic mb-3">{p.subtitulo}</p>}

                      {/* Meta */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {p.ayuda && <span className="text-xs bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full">💰 Ayuda FEDER: {p.ayuda}</span>}
                        {p.coste && <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">Coste subvencionable: {p.coste}</span>}
                        {p.codigo && <span className="text-xs font-mono bg-muted/80 text-muted-foreground font-semibold px-3 py-1 rounded-full border border-border/50">ID: {p.codigo}</span>}
                        {p.presupuesto && <span className="text-xs bg-accent/10 text-accent font-semibold px-3 py-1 rounded-full">💰 {p.presupuesto}</span>}
                        {p.cofinanciacion && <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{p.cofinanciacion}</span>}
                        {p.inicio && <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">📅 {p.inicio} – {p.fin}</span>}
                        {p.duracion && <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">⏱ {p.duracion}</span>}
                        {p.paises && <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">🌍 {p.paises}</span>}
                      </div>

                      <p className="text-muted-foreground leading-relaxed mb-3">{p.descripcion}</p>
                      {p.detalle && <p className="text-muted-foreground leading-relaxed text-sm">{p.detalle}</p>}

                      {p.tags && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {p.tags.map((tag) => (
                            <span key={tag} className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-md font-medium">{tag}</span>
                          ))}
                        </div>
                      )}

                      {(p.lider || p.socios || p.coordinador) && (
                        <div className="mt-5 pt-4 border-t border-border">
                          {p.lider && (
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Beneficiario Principal</p>
                          )}
                          {p.lider && <p className="text-sm text-foreground mb-3">{p.lider}</p>}
                          {p.coordinador && (
                            <>
                              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Coordinador</p>
                              <p className="text-sm text-foreground mb-3">{p.coordinador}</p>
                            </>
                          )}
                          {p.socios && (
                            <>
                              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                                Socios {p.nsocios ? `(${p.nsocios})` : ""}
                              </p>
                              <p className="text-sm text-muted-foreground">{p.socios.join(" · ")}</p>
                            </>
                          )}
                        </div>
                      )}

                      {p.web && (
                        <a href={p.web} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 text-sm text-accent hover:underline font-medium">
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
              ¿Tienes un proyecto de cooperación territorial?
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
              Contamos con experiencia en los programas Interreg Sudoe y Atlantic Area. Podemos ayudarte a construir tu consorcio y preparar tu propuesta.
            </p>
            <a href="/#contacto" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl">
              Solicitar asesoramiento
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
