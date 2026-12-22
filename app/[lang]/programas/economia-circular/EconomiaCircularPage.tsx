
"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, ChevronDown, Leaf, Globe, Zap, Shirt, Cpu, Users, CheckCircle, X, Upload, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import type { Lang } from "@/lib/i18n";

interface Adhesion { id: number; nombre: string; cargo: string; organizacion: string; pais: string; logo_path?: string; }

const SECTIONS = [
  { id: "intro",      label: { es: "Introducción",      en: "Introduction" } },
  { id: "manifiesto", label: { es: "Manifiesto",         en: "Manifesto" } },
  { id: "cumbre",     label: { es: "Cumbre Glocal",      en: "Glocal Summit" } },
  { id: "retos",      label: { es: "Retos de Innovación",en: "Innovation Challenges" } },
  { id: "proyectos",  label: { es: "Proyectos",          en: "Projects" } },
];

const RETOS = [
  { icon: Cpu,   color: "from-blue-500 to-blue-600",
    es: { title: "Residuos Electrónicos (E-Waste)", desc: "Soluciones para la recogida, reutilización, reparación, reciclaje y valorización de residuos de aparatos eléctricos y electrónicos." },
    en: { title: "Electronic Waste (E-Waste)", desc: "Solutions for collection, reuse, repair, recycling and recovery of electrical and electronic equipment waste." }
  },
  { icon: Zap,   color: "from-orange-500 to-orange-600",
    es: { title: "Waste-to-Energy", desc: "Tecnologías y modelos innovadores para la transformación de residuos en energía, promoviendo la eficiencia energética y la reducción de vertederos." },
    en: { title: "Waste-to-Energy", desc: "Innovative technologies and models for transforming waste into energy, promoting energy efficiency and landfill reduction." }
  },
  { icon: Globe, color: "from-emerald-500 to-teal-600",
    es: { title: "Turismo Sostenible", desc: "Proyectos que impulsen la transición ecológica y digital del sector turístico mediante modelos de gestión sostenible y economía circular." },
    en: { title: "Sustainable Tourism", desc: "Projects driving the ecological and digital transition of tourism through sustainable management models and circular economy." }
  },
  { icon: Shirt, color: "from-purple-500 to-purple-600",
    es: { title: "Moda Sostenible", desc: "Soluciones innovadoras para una industria textil más circular: ecodiseño, reutilización de materiales, reciclaje textil y nuevos modelos de negocio." },
    en: { title: "Sustainable Fashion", desc: "Innovative solutions for a more circular textile industry: eco-design, material reuse, textile recycling and new business models." }
  },
];

const PROYECTOS = [
  { nombre: "ECOFFEE",     slug: "ecoffee",     tag: "ECOFFEE" },
  { nombre: "RAICES",      slug: "raices",      tag: "RAICES" },
  { nombre: "AL INVEST Verde", slug: "al-invest-verde", tag: "AL INVEST Verde" },
  { nombre: "LIFE ECOdigestion 2.0", slug: "life-ecodigestion", tag: "LIFE-ECODIGESTION 2.0" },
  { nombre: "Café Sostenible", slug: "cafe-sostenible", tag: "AL INVEST Verde Café Circular Perú" },
  { nombre: "Fruta Sostenible", slug: "fruta-sostenible", tag: "Fruta Sostenible" },
];

export default function EconomiaCircularPage({ lang, adhesiones }: { lang: Lang; adhesiones: Adhesion[] }) {
  const l = (lang === 'es' ? 'es' : 'en') as 'es' | 'en';
  const [activeSection, setActiveSection] = useState("intro");
  const [showForm, setShowForm] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);
  const [form, setForm] = useState({ nombre: "", cargo: "", organizacion: "", pais: "", email: "" });
  const [logo, setLogo] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const es = l !== "en";

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogo(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nombre || !form.organizacion || !form.email) return;
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (logo) fd.append("logo", logo);
      const res = await fetch("/api/adhesion", { method: "POST", body: fd });
      if (res.ok) { setSubmitted(true); setTimeout(() => { setShowForm(false); setSubmitted(false); }, 3000); }
    } catch {}
    finally { setSubmitting(false); }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section id="intro" className="relative pt-32 pb-20 overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-emerald-400 blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 rounded-full bg-teal-500 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Leaf className="w-4 h-4" />
              {es ? "Línea Estratégica · Finnova Foundation" : "Strategic Line · Finnova Foundation"}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              {es ? "Economía" : "Circular"} <span className="text-emerald-400">{es ? "Circular" : "Economy"}</span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed max-w-3xl mx-auto mb-10">
              {es
                ? "La economía circular constituye una de las líneas estratégicas de Finnova, en línea con el Pacto Verde Europeo, la transición ecológica y los ODS."
                : "Circular economy is one of Finnova's strategic lines, aligned with the European Green Deal, ecological transition and the SDGs."}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="hero" size="lg" onClick={() => document.getElementById("manifiesto")?.scrollIntoView({ behavior: "smooth" })}>
                {es ? "Ver el Manifiesto" : "View the Manifesto"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" className="bg-white/15 border border-white/40 text-white hover:bg-white/25 backdrop-blur-sm"
                onClick={() => setShowForm(true)}>
                <Users className="w-4 h-4 mr-2" />
                {es ? "Adherirse" : "Join"}
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto">
            {[
              { v: "4.000+", l: es ? "Ciudades adheridas" : "Adhering cities" },
              { v: "II Ed.", l: es ? "Cumbre Glocal 2027" : "Glocal Summit 2027" },
              { v: "3", l: es ? "Continentes" : "Continents" },
              { v: "2026", l: es ? "Manifiesto V2.0" : "Manifesto V2.0" },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
                <div className="text-2xl font-bold text-emerald-400">{s.v}</div>
                <div className="text-sm text-white/60 mt-1">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky nav */}
      <nav className="sticky top-20 z-40 bg-card/95 backdrop-blur-lg border-b border-border/50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-hide">
            {SECTIONS.map(s => (
              <a key={s.id} href={`#${s.id}`}
                onClick={() => setActiveSection(s.id)}
                className={`whitespace-nowrap px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === s.id ? "bg-emerald-600 text-white font-semibold" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}>
                {s.label[l] ?? s.label.es}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Intro text */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none text-foreground/80">
            <p className="text-lg leading-relaxed">
              {es
                ? "Frente a un modelo económico tradicional basado en extraer, producir y desechar, la economía circular propone un enfoque más sostenible y resiliente, centrado en la reducción de residuos, la reutilización de recursos, la innovación y la generación de valor económico y social a largo plazo."
                : "In contrast to a traditional economic model based on extract, produce and discard, the circular economy proposes a more sustainable and resilient approach, focused on waste reduction, resource reuse, innovation and long-term economic and social value creation."}
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              {es
                ? "Desde Finnova promovemos iniciativas de cooperación internacional, innovación abierta, formación, emprendimiento y articulación público-privada orientadas a acelerar esta transición entre Europa y América Latina."
                : "At Finnova we promote international cooperation, open innovation, training, entrepreneurship and public-private articulation initiatives aimed at accelerating this transition between Europe and Latin America."}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { icon: Leaf, title: es ? "Transición ecológica" : "Ecological transition", desc: es ? "Alineados con el Pacto Verde Europeo y los ODS." : "Aligned with the European Green Deal and SDGs." },
              { icon: Globe, title: es ? "Cooperación Europa–LATAM" : "EU–LATAM Cooperation", desc: es ? "Conectando territorios, instituciones e innovadores." : "Connecting territories, institutions and innovators." },
              { icon: Zap,  title: es ? "Innovación abierta" : "Open innovation", desc: es ? "Retos territoriales con soluciones reales." : "Territorial challenges with real solutions." },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-card border-2 border-emerald-100 dark:border-emerald-900/40 rounded-xl p-6 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifiesto */}
      <section id="manifiesto" className="py-20 scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <span className="text-sm font-medium text-emerald-600 uppercase tracking-wider">{es ? "Participa" : "Participate"}</span>
              <h2 className="text-4xl font-bold text-foreground mt-2 mb-4">
                {es ? "Manifiesto Glocal por la Economía Circular" : "Glocal Manifesto for the Circular Economy"}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {es
                  ? "Una iniciativa internacional para conectar territorios e instituciones comprometidos con la transición hacia modelos económicos sostenibles, resilientes e inclusivos."
                  : "An international initiative to connect territories and institutions committed to transitioning towards sustainable, resilient and inclusive economic models."}
              </p>
            </motion.div>

            {/* PDF section */}
            <div className="bg-emerald-700 border border-emerald-600 rounded-2xl p-8 mb-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-24 bg-white dark:bg-card border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center justify-center shadow-md">
                    <FileText className="w-10 h-10 text-emerald-600" />
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {es ? "Manifiesto de Alcaldes/as y Gobernadores/as" : "Mayors and Governors Manifesto"}
                  </h3>
                  <p className="text-sm text-emerald-100 mb-1">
                    {es ? "Versión 2.0 · Junio 2026 · Cumbre Glocal de Economía Circular" : "Version 2.0 · June 2026 · Glocal Circular Economy Summit"}
                  </p>
                  <p className="text-sm text-muted-foreground">PDF · 12 {es ? "páginas" : "pages"}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="bg-white text-emerald-700 hover:bg-emerald-50 border-0"
                    onClick={() => setPdfOpen(true)}>
                    <FileText className="w-4 h-4 mr-2" />
                    {es ? "Leer" : "Read"}
                  </Button>
                  <Button variant="hero" asChild>
                    <a href="/manifiesto-economia-circular.pdf" download>
                      <Download className="w-4 h-4 mr-2" />
                      {es ? "Descargar" : "Download"}
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Adhesion CTA + counter */}
            <div className="bg-finnova-light dark:bg-card border-2 border-emerald-200 dark:border-emerald-800 rounded-2xl p-8 text-center">
              <div className="text-5xl font-black text-emerald-700 mb-2">{adhesiones.length > 0 ? `${adhesiones.length}+` : "—"}</div>
              <p className="text-muted-foreground mb-6">
                {es ? "entidades ya se han adherido al manifiesto" : "organisations have already joined the manifesto"}
              </p>

              {/* Carousel — logos en bucle continuo (CSS marquee) */}
              {adhesiones.filter(a => a.logo_path).length > 0 && (
                <div className="relative overflow-hidden mb-8 group" ref={carouselRef}
                     style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
                              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}>
                  <div className="adheridos-track flex gap-10 items-center py-2 w-max">
                    {[...adhesiones.filter(a => a.logo_path),
                      ...adhesiones.filter(a => a.logo_path),
                      ...adhesiones.filter(a => a.logo_path)].map((a, i) => (
                      <div key={i}
                           className="flex-shrink-0 w-36 h-20 flex items-center justify-center"
                           title={a.organizacion}>
                        <img src={a.logo_path!}
                             alt={a.organizacion}
                             className="max-w-full max-h-full object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
                      </div>
                    ))}
                  </div>
                  <style jsx>{`
                    .adheridos-track {
                      animation: adheridos-scroll 40s linear infinite;
                    }
                    .group:hover .adheridos-track {
                      animation-play-state: paused;
                    }
                    @keyframes adheridos-scroll {
                      from { transform: translateX(0); }
                      to   { transform: translateX(-33.3333%); }
                    }
                    @media (prefers-reduced-motion: reduce) {
                      .adheridos-track { animation: none; }
                    }
                  `}</style>
                </div>
              )}

              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => setShowForm(true)}>
                <CheckCircle className="w-5 h-5 mr-2" />
                {es ? "Adherirse al Manifiesto" : "Join the Manifesto"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Cumbre */}
      <section id="cumbre" className="py-20 scroll-mt-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-sm font-medium text-emerald-600 uppercase tracking-wider">{es ? "Evento Internacional" : "International Event"}</span>
            <h2 className="text-4xl font-bold text-foreground mt-2 mb-6 leading-tight">
              {es ? "Cumbre Glocal de Economía Circular" : "Glocal Circular Economy Summit"}
            </h2>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {es
                    ? "La Cumbre Glocal de Economía Circular de Ibagué es un evento internacional que conecta Europa, América Latina y el mundo para impulsar soluciones innovadoras en sostenibilidad, economía circular y cooperación territorial."
                    : "The Glocal Circular Economy Summit in Ibagué is an international event connecting Europe, Latin America and the world to drive innovative solutions in sustainability, circular economy and territorial cooperation."}
                </p>
                <ul className="space-y-3 mb-8">
                  {(es
                    ? ["Conferencias y paneles internacionales","Networking y cooperación institucional","Innovación abierta y startups","Retos territoriales de economía circular","Espacios de diálogo Europa–América Latina"]
                    : ["International conferences and panels","Networking and institutional cooperation","Open innovation and startups","Territorial circular economy challenges","EU–Latin America dialogue spaces"]
                  ).map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="bg-emerald-700 hover:bg-emerald-800 text-white" asChild>
                  <a href="https://cumbreeconomiacircular.com/" target="_blank" rel="noopener noreferrer">
                    {es ? "Conocer más sobre la Cumbre" : "Learn more about the Summit"}
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </div>
              <div className="bg-finnova-light dark:bg-card border-2 border-emerald-200 dark:border-emerald-800 rounded-2xl p-8 text-center">
                <div className="text-sm text-muted-foreground mb-1">{es ? "Próxima edición" : "Next edition"}</div>
                <div className="text-5xl font-black text-finnova-deep dark:text-white mb-2">2027</div>
                <div className="text-emerald-600 font-semibold mb-4">II {es ? "Cumbre Glocal" : "Glocal Summit"}</div>
                <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-xl p-4 text-sm text-muted-foreground">
                  {es
                    ? "La II Cumbre amplía el compromiso como plataforma estable de cooperación internacional y reafirma el liderazgo de los gobiernos subnacionales en la transición hacia la economía circular."
                    : "The II Summit expands the commitment as a stable platform for international cooperation and reaffirms the leadership of subnational governments in the transition to the circular economy."}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Retos */}
      <section id="retos" className="py-20 scroll-mt-24">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-sm font-medium text-emerald-600 uppercase tracking-wider">{es ? "Convocatoria 2027" : "2027 Call"}</span>
            <h2 className="text-4xl font-bold text-foreground mt-2 mb-4">
              {es ? "Retos de Innovación Abierta" : "Open Innovation Challenges"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {es
                ? "Conectamos desafíos territoriales con soluciones innovadoras de startups, emprendedores y centros tecnológicos a través de metodologías de innovación abierta."
                : "We connect territorial challenges with innovative solutions from startups, entrepreneurs and technology centres through open innovation methodologies."}
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {RETOS.map((reto, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${reto.color} flex items-center justify-center mb-4`}>
                  <reto.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-foreground mb-3 leading-snug">{(reto as any)[l]?.title ?? reto.es.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{(reto as any)[l]?.desc ?? reto.es.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-muted-foreground text-sm mb-4">
              {es
                ? "Las iniciativas seleccionadas reciben mentoría especializada, formación en financiación europea, visibilidad internacional y acceso a redes de innovación."
                : "Selected initiatives receive specialised mentoring, European funding training, international visibility and access to innovation networks."}
            </p>
            <Button variant="hero" asChild>
              <a href={`/${lang}/#contacto`}>
                {es ? "Impulsar un reto de innovación" : "Launch an innovation challenge"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section id="proyectos" className="py-20 scroll-mt-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-sm font-medium text-emerald-600 uppercase tracking-wider">{es ? "Portafolio" : "Portfolio"}</span>
            <h2 className="text-4xl font-bold text-foreground mt-2 mb-4">
              {es ? "Proyectos vinculados" : "Linked Projects"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {es
                ? "Finnova participa y coordina diversos proyectos europeos e internacionales vinculados a economía circular, bioeconomía, turismo sostenible y agricultura regenerativa."
                : "Finnova participates in and coordinates various European and international projects linked to circular economy, bioeconomy, sustainable tourism and regenerative agriculture."}
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {PROYECTOS.map((p, i) => (
              <motion.a key={i} href={`/${lang}/#proyectos`}
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-card border-2 border-emerald-100 dark:border-emerald-900/40 rounded-xl p-5 flex items-center justify-center hover:border-emerald-500 hover:shadow-lg transition-all duration-200 group min-h-[80px]">
                <span className="text-sm font-bold text-emerald-800 dark:text-foreground/70 group-hover:text-emerald-600 text-center transition-colors">{p.nombre}</span>
              </motion.a>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">
            <a href={`/${lang}/#proyectos`} className="text-emerald-600 hover:underline inline-flex items-center gap-1">
              {es ? "Ver todos los proyectos" : "View all projects"} <ArrowRight className="w-3 h-3" />
            </a>
          </p>
        </div>
      </section>

      {/* PDF Modal */}
      <AnimatePresence>
        {pdfOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col"
            onClick={(e) => { if (e.target === e.currentTarget) setPdfOpen(false); }}>
            <div className="flex items-center justify-between p-4 bg-card/90 border-b border-border">
              <h3 className="font-semibold text-foreground">{es ? "Manifiesto Glocal por la Economía Circular" : "Glocal Manifesto for the Circular Economy"}</h3>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" asChild>
                  <a href="/manifiesto-economia-circular.pdf" download>
                    <Download className="w-4 h-4 mr-1" /> {es ? "Descargar" : "Download"}
                  </a>
                </Button>
                <button onClick={() => setPdfOpen(false)} className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-hidden">
              <iframe src="/manifiesto-economia-circular.pdf" className="w-full h-full" title="Manifiesto" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Adhesion Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => { if (e.target === e.currentTarget) setShowForm(false); }}>
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}
              className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg overflow-y-auto max-h-[90vh]">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{es ? "Adherirse al Manifiesto" : "Join the Manifesto"}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{es ? "Completa el formulario para unirte a la iniciativa" : "Fill in the form to join the initiative"}</p>
                </div>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>
              {submitted ? (
                <div className="p-8 text-center">
                  <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-foreground mb-2">{es ? "¡Gracias por adherirte!" : "Thank you for joining!"}</h4>
                  <p className="text-muted-foreground">{es ? "Tu adhesión ha sido registrada. Pronto aparecerá tu logo en el mural." : "Your adhesion has been recorded. Your logo will appear in the mural soon."}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-sm font-medium text-foreground mb-1.5 block">{es ? "Nombre completo" : "Full name"} *</label>
                      <input required value={form.nombre} onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))}
                        className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                        placeholder={es ? "Ej: María García López" : "e.g. Maria García López"} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">{es ? "Cargo" : "Position"}</label>
                      <input value={form.cargo} onChange={e => setForm(p => ({ ...p, cargo: e.target.value }))}
                        className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                        placeholder={es ? "Alcaldesa, Diputado..." : "Mayor, Deputy..."} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">{es ? "País" : "Country"}</label>
                      <input value={form.pais} onChange={e => setForm(p => ({ ...p, pais: e.target.value }))}
                        className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                        placeholder="España, Colombia..." />
                    </div>
                    <div className="col-span-2">
                      <label className="text-sm font-medium text-foreground mb-1.5 block">{es ? "Organización" : "Organisation"} *</label>
                      <input required value={form.organizacion} onChange={e => setForm(p => ({ ...p, organizacion: e.target.value }))}
                        className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                        placeholder={es ? "Nombre de tu municipio, institución u organización" : "Your municipality, institution or organisation name"} />
                    </div>
                    <div className="col-span-2">
                      <label className="text-sm font-medium text-foreground mb-1.5 block">{es ? "Correo electrónico" : "Email"} *</label>
                      <input required type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                        className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                        placeholder="contacto@organizacion.com" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-sm font-medium text-foreground mb-1.5 block">{es ? "Logo de la organización" : "Organisation logo"}</label>
                      <label className="flex items-center gap-3 w-full px-4 py-3 bg-muted/50 border border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/80 hover:border-emerald-500/50 transition-colors">
                        {logoPreview ? (
                          <img src={logoPreview} alt="Logo preview" className="h-10 object-contain" />
                        ) : (
                          <>
                            <Upload className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{es ? "PNG, JPG, SVG · Máx. 2MB" : "PNG, JPG, SVG · Max 2MB"}</span>
                          </>
                        )}
                        <input type="file" accept="image/*" className="hidden" onChange={handleLogoChange} />
                      </label>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {es ? "* Campos obligatorios. Al enviar, aceptas que tu organización y logo aparezcan en el mural de entidades adheridas." : "* Required fields. By submitting, you agree that your organisation and logo may appear in the adhering entities mural."}
                  </p>
                  <Button type="submit" disabled={submitting} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                    {submitting ? (es ? "Enviando..." : "Sending...") : (es ? "Enviar adhesión" : "Submit adhesion")}
                  </Button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
