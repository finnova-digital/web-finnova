"use client";

import { motion } from "framer-motion";
import { FileText, CheckCircle2, Globe2, Scale, Megaphone, BarChart3, TrendingUp } from "lucide-react";

const areas = [
  {
    icon: FileText,
    title: "Redacción de Propuestas",
    desc: "Co-redacción de propuestas para diferentes programas europeos para el sector público y privado. Formación, apoyo y acompañamiento en la elaboración de proyectos. Gestión de procedimientos administrativos y servicio de alertas informativas sobre nuevas convocatorias, eventos y conferencias.",
  },
  {
    icon: BarChart3,
    title: "Análisis de Mercado y Modelos de Negocio",
    desc: "Apoyo en la creación de nuevos modelos de negocio sostenibles y efectivos basados en investigación de mercado para internacionalización. Análisis y definición del tamaño de mercado, segmentos de clientes, tendencias de crecimiento e impacto ambiental.",
  },
  {
    icon: Scale,
    title: "Asesoría Legal y Regulatoria",
    desc: "Análisis de marcos legales y regulatorios europeos y nacionales. Evaluación de barreras y oportunidades legales, potencial para el desarrollo de mejores prácticas, requisitos de certificación y Contratación Pública Verde (GPP).",
  },
  {
    icon: Megaphone,
    title: "Diseminación y Comunicación",
    desc: "Difusión de contenidos a través de medios impresos y audiovisuales. Estrategias de comunicación para maximizar el impacto social de los proyectos europeos, targeting de grupos clave y generación de participación ciudadana.",
  },
  {
    icon: TrendingUp,
    title: "Actividades de Explotación",
    desc: "Apoyo en la transferencia de resultados de proyectos al mercado. Estrategias de escalado y comercialización de innovaciones financiadas por la UE.",
  },
  {
    icon: Globe2,
    title: "Gestión de Proyectos",
    desc: "Coordinación integral de proyectos europeos: reporting, gestión financiera, relaciones con la Comisión Europea y con los socios del consorcio. Más de 15 años de experiencia en Horizon Europe, LIFE, Interreg, Erasmus+ y CERV.",
  },
];

const programas = [
  "Horizon Europe", "EIC Accelerator", "LIFE", "Interreg", "Erasmus+",
  "CERV", "NextGeneration EU", "Interreg Sudoe", "Interreg Atlantic Area",
];

export default function ConsultoriaPage() {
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
              Consultoría <span className="text-gradient">Europea</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">
              Expertos en programas de financiación europeos: redacción de propuestas, gestión de proyectos y comunicación. Más de 15 años transformando ideas en proyectos financiados por la UE.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-6">Expertos en fondos europeos a tu servicio</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                La Fundación Finnova proporciona expertise en programas de financiación europeos, con particular experiencia en Horizon Europe, EIC Accelerator, LIFE, Interreg, CERV y Erasmus+. Desarrollamos campañas de comunicación y diseminación, promovemos proyectos y llegamos a grupos clave para generar participación entre el público europeo.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Desde la dimensión regulatoria, nos especializamos en lobbying y advocacy, defendiendo y representando los intereses de nuestros clientes en las instituciones europeas.
              </p>
              <div className="flex flex-wrap gap-2">
                {programas.map((p) => (
                  <span key={p} className="text-xs bg-accent/10 text-accent font-semibold px-3 py-1.5 rounded-full">{p}</span>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "15+", label: "Años de experiencia" },
                  { value: "200+", label: "Propuestas redactadas" },
                  { value: "9", label: "Sellos de Excelencia CE" },
                  { value: "3", label: "Instrumentos PYME aprobados" },
                ].map((s) => (
                  <div key={s.label} className="bg-card border border-border rounded-xl p-6 text-center shadow-card">
                    <div className="text-3xl font-extrabold text-accent mb-1">{s.value}</div>
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Áreas de servicio */}
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Áreas de servicio</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Una oferta integral para acompañarte en todo el ciclo de vida de tus proyectos europeos.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <a.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{a.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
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
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">¿Tienes un proyecto europeo en mente?</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">Nuestro equipo de consultores te acompaña desde la idea inicial hasta la aprobación y ejecución del proyecto.</p>
            <a href="/#contacto" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">
              Solicitar consulta gratuita
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
