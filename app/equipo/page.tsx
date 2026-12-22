import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamSection from "@/components/TeamSection";
import { getTeam } from "@/lib/cms";
import type { Metadata } from "next";
import { Users, Globe2, Target, Award, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Nuestro Equipo | Finnova Foundation",
  description:
    "Conoce al equipo internacional de Finnova: profesionales especializados en fondos europeos, innovación, tecnología y comunicación con presencia en Europa, América y más.",
};

const STATS = [
  { value: "15+", label: "Años de experiencia" },
  { value: "200+", label: "Proyectos europeos" },
  { value: "12", label: "Países activos" },
  { value: "50M€+", label: "Financiación gestionada" },
];

const PILLARS = [
  {
    icon: Target,
    title: "Misión",
    text: "Facilitamos el acceso a la financiación europea para organizaciones públicas y privadas, impulsando la innovación, la formación y el desarrollo territorial en toda Europa.",
  },
  {
    icon: Globe2,
    title: "Alcance internacional",
    text: "Operamos con sede en Bruselas y delegaciones en Andalucía, Asturias, Canarias, Cataluña, Comunidad de Madrid, Comunitat Valenciana, Extremadura y Galicia, junto a una red de partners estratégicos en toda Europa, cubriendo proyectos HORIZON, INTERREG, ERASMUS+, LIFE y COSME.",
  },
  {
    icon: Award,
    title: "Excelencia y resultados",
    text: "Nuestro track record avala más de 200 proyectos aprobados y 50 millones de euros gestionados. Trabajamos con rigor técnico, transparencia y un fuerte compromiso con el impacto real.",
  },
];

const VALUES = [
  "Innovación aplicada a la gestión de fondos",
  "Transparencia y rigor en cada proyecto",
  "Compromiso con el desarrollo territorial",
  "Colaboración público-privada estratégica",
  "Formación continua de becarios y profesionales",
  "Red internacional de alianzas estratégicas",
];

export default async function EquipoPage() {
  const team = await getTeam();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>

        {/* ── Hero ── */}
        <section className="pt-32 pb-16 bg-section-gradient relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 right-1/4 w-80 h-80 bg-accent/6 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-finnova-mid/5 rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-4 text-center relative">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                Sobre Nosotros
              </span>
              <div className="h-px w-12 bg-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Equipo de profesionales{" "}
              <span className="text-gradient">internacional</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Somos una fundación especializada en la gestión y consultoría de fondos europeos,
              con más de 15 años impulsando proyectos de innovación, formación y desarrollo
              en toda Europa.
            </p>
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="py-12 border-y border-border/30 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {STATS.map((s) => (
                <div key={s.label} className="space-y-1">
                  <p className="text-3xl md:text-4xl font-bold text-accent">{s.value}</p>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Pillars ── */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Quiénes somos
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Finnova Foundation nació con el propósito de acercar la financiación europea
                a quienes más la necesitan, combinando experiencia técnica con visión estratégica.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {PILLARS.map((p) => (
                <div
                  key={p.title}
                  className="bg-card border border-border/40 rounded-2xl p-7 hover:shadow-card-hover transition-shadow duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <p.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-bold text-foreground text-lg mb-2">{p.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="py-16 bg-section-gradient">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-px w-8 bg-accent" />
                  <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                    Nuestros valores
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Lo que nos guía cada día
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  En Finnova, la gestión de proyectos europeos va más allá de los formularios:
                  es un compromiso con el impacto real en las comunidades y las organizaciones
                  que acompañamos.
                </p>
              </div>
              <ul className="grid sm:grid-cols-2 gap-3">
                {VALUES.map((v) => (
                  <li key={v} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground/80">{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Team ── */}
        <TeamSection members={team} />

      </main>
      <Footer />
    </div>
  );
}
