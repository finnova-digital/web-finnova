"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import type { Project, ProjectTag } from "@/types";
import { getDict, type Lang } from "@/lib/i18n";

const ALL_TAGS = ["Todos", "LIFE", "INTERREG", "HORIZON", "COSME", "ERASMUS+"] as const;

const TAG_COLORS: Record<ProjectTag, string> = {
  LIFE: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  INTERREG: "bg-sky-500/10 text-sky-600 border-sky-500/20",
  HORIZON: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  COSME: "bg-rose-500/10 text-rose-600 border-rose-500/20",
  "ERASMUS+": "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
};

const INITIAL_VISIBLE = 6;

const VISIT_LABELS: Record<string, string> = {
  es: "Visitar web del proyecto",
  en: "Visit project website",
  fr: "Visiter le site du projet",
  it: "Visita il sito del progetto",
};

interface Props { projects: Project[]; lang?: Lang; }

export default function ProjectsSection({ projects, lang = 'es' }: Props) {
  const t = getDict(lang).projects;
  const [filter, setFilter] = useState<string>(t.all);
  const [showAll, setShowAll] = useState(false);

  const filtered = filter === t.all ? projects : projects.filter((p) => p.tag === filter);
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hiddenCount = filtered.length - INITIAL_VISIBLE;

  const activeTags = ALL_TAGS.filter((tag) => tag === "Todos" || projects.some((p) => p.tag === tag));
  const displayTags = activeTags.map(tag => tag === "Todos" ? t.all : tag);

  const handleFilter = (displayTag: string) => {
    setFilter(displayTag);
    setShowAll(false);
  };

  return (
    <section id="proyectos" className="py-28 bg-section-warm">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.badge}</span>
            <div className="h-px w-12 bg-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t.title}{" "}<span className="text-gradient">{t.titleGradient}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.subtitle}</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {displayTags.map((tag) => (
            <button key={tag} onClick={() => handleFilter(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === tag ? "bg-accent text-accent-foreground shadow-md" : "bg-card text-muted-foreground hover:text-foreground border border-border/50"
              }`}>
              {tag}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.div key={project.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3, delay: i * 0.04 }}
                className="group bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/50 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${TAG_COLORS[project.tag as ProjectTag] ?? "bg-muted text-muted-foreground"}`}>{project.tag}</span>
                  <span className="text-xs text-muted-foreground">{project.area}</span>
                </div>
                {(project.logoWide || project.logo) && (
                  <div className="mb-4 flex items-center justify-center h-12">
                    <img src={project.logoWide ?? project.logo} alt={`Logo ${project.name}`} className="h-full w-auto max-w-full object-contain" loading="lazy" />
                  </div>
                )}
                <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                  {(project.url || project.web) ? (
                    <a href={(project.url || project.web)!} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                {project.codigo && (
                  <div className="mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono bg-muted/70 text-muted-foreground px-2 py-0.5 rounded border border-border/50">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70">ID:</span>
                      <span>{project.codigo}</span>
                    </span>
                  </div>
                )}
                <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                {(project.url || project.web) && (
                  <div className="mt-4 pt-3 border-t border-border/40">
                    <a
                      href={(project.url || project.web)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                    >
                      <span>{VISIT_LABELS[lang] ?? VISIT_LABELS.en}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && <p className="text-center text-muted-foreground mt-8">{t.empty}</p>}

        {filtered.length > INITIAL_VISIBLE && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center mt-10">
            <button onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-accent text-accent font-semibold text-sm hover:bg-accent hover:text-accent-foreground transition-all duration-200 shadow-sm">
              {showAll ? (
                <><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>{t.showLess}</>
              ) : (
                <><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>{t.showMore} ({hiddenCount} más)</>
              )}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
