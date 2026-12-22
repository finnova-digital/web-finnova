import Link from "next/link";
import { ArrowRight, Sparkles, Mail, ShieldCheck } from "lucide-react";
import type { Lang } from "@/lib/i18n";

interface ArticleCtaProps {
  lang: Lang;
  labels: {
    badge: string;
    title: string;
    desc: string;
    primary: string;
    secondary: string;
  };
}

export default function ArticleCta({ lang, labels }: ArticleCtaProps) {
  return (
    <section className="relative my-14 overflow-hidden rounded-2xl border border-accent/25 bg-gradient-to-br from-[#003399]/10 via-card to-accent/10 p-8 md:p-10 shadow-sm">
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-accent/15 text-accent mb-3 border border-accent/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{labels.badge}</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 leading-tight">
            {labels.title}
          </h3>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4">
            {labels.desc}
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-medium">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              +15 años de experiencia
            </span>
            <span>•</span>
            <span>+200 proyectos aprobados</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-accent" />
              info@finnova.eu
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
          <Link
            href={`/${lang}#contacto`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-accent hover:bg-accent/90 text-white shadow-md hover:shadow-lg transition-all duration-200"
          >
            <span>{labels.primary}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href={`/${lang}/servicios/consultoria-europea`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium text-xs text-foreground/80 hover:text-foreground bg-muted/60 hover:bg-muted border border-border/70 transition-all duration-200"
          >
            {labels.secondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
