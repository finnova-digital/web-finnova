"use client";

import { motion } from "framer-motion";
import { Bell, Filter, Mail, Clock, Globe2, Shield } from "lucide-react";

const sectores = [
  "Turismo", "Economía circular", "Blockchain y tecnología", "Salud e investigación",
  "Textil y moda", "Energía y renovables", "Arte y cultura", "Agricultura y alimentación",
  "Residuos y medioambiente", "Transporte y logística", "Comunicaciones", "Digitalización",
];

const beneficios = [
  {
    icon: Bell,
    title: "Alertas en tiempo real",
    desc: "Recibe notificaciones directamente desde el marco de la UE sobre nuevas convocatorias, plazos y oportunidades de financiación.",
  },
  {
    icon: Filter,
    title: "Personalizado por sector",
    desc: "Configura tu perfil de alertas según tu sector, área de interés y tipo de organización para recibir solo la información relevante.",
  },
  {
    icon: Mail,
    title: "Boletín semanal",
    desc: "Un resumen estructurado de las convocatorias más importantes de la semana, directo a tu correo sin ruido ni información irrelevante.",
  },
  {
    icon: Clock,
    title: "Nunca te pierdas un plazo",
    desc: "Recordatorios automáticos con suficiente antelación para que puedas preparar tu propuesta antes del cierre de la convocatoria.",
  },
  {
    icon: Globe2,
    title: "Cobertura europea completa",
    desc: "Monitorizamos Horizon Europe, LIFE, Interreg, Erasmus+, NextGeneration EU, COSME, EIC y muchos más programas.",
  },
  {
    icon: Shield,
    title: "Totalmente gratuito",
    desc: "El sistema de alertas es un servicio gratuito que la Fundación Finnova ofrece a empresas, organizaciones y administraciones públicas.",
  },
];

export default function AlertasMailingPage() {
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
              Sistema de Alertas <span className="text-gradient">Europeas</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed max-w-2xl">
              Mantente informado de las últimas convocatorias de fondos europeos con nuestro sistema de alertas gratuito, personalizado por sector y área de interés.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Por qué */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-foreground mb-6">Información europea directa y personalizada</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                La Fundación Finnova busca proporcionarte información específica y de primera mano a través de alertas europeas. Como parte del mecanismo de engranaje para obtener fondos europeos, nos sentimos directamente responsables de la difusión de este conocimiento.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Existe actualmente una falta de información y muchas empresas españolas y organizaciones públicas están perdiendo la oportunidad de obtener estos fondos, bien por desconocimiento o porque no saben cómo solicitarlos.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Por eso hemos desarrollado un sistema de alertas procedentes directamente del marco de la Unión Europea sobre diferentes materias, para guiar a los interesados hacia las últimas novedades y asegurar la financiación europea en el ámbito de la innovación.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-3">¿Qué incluye el servicio?</h2>
            <p className="text-muted-foreground">Un servicio gratuito diseñado para que no te pierdas ninguna oportunidad europea</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {beneficios.map((b, i) => (
              <motion.div key={b.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="bg-card border border-border rounded-xl p-6 shadow-card">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <b.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectores cubiertos */}
      <section className="py-14 bg-dark-section">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
            <h2 className="text-2xl font-bold text-primary-foreground mb-3">Sectores y áreas que monitorizamos</h2>
            <p className="text-primary-foreground/60">Alertas específicas para cada sector del ecosistema europeo</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {sectores.map((s) => (
              <span key={s} className="bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground/80 text-sm font-medium px-4 py-2 rounded-full">{s}</span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA / Subscribe */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-6">
              <Bell className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">Activa tus alertas europeas gratuitas</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">Regístrate en nuestro sistema de alertas y sé el primero en conocer las convocatorias europeas relevantes para tu sector. Totalmente gratuito.</p>
            <a href="/#contacto" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-xl hover:bg-accent/90 transition-all shadow-lg">
              Suscribirme a las alertas
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
