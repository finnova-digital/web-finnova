"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { NewsItem } from "@/types";
import { slugify } from "@/lib/news";
import { getDict, type Lang } from "@/lib/i18n";

function formatDate(iso: string, lang: Lang): string {
  const d = new Date(iso);
  return d.toLocaleDateString(lang === 'en' ? "en-GB" : "es-ES", { day: "2-digit", month: "short", year: "numeric" });
}

interface Props { news: NewsItem[]; lang?: Lang; }

export default function NewsSection({ news, lang = 'es' }: Props) {
  const t = getDict(lang).news;

  return (
    <section id="noticias" className="py-28">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.badge}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t.title}{" "}<span className="text-gradient">{t.titleGradient}</span>
            </h2>
          </div>
          <Link href={`/${lang}/noticias`} className="text-accent font-semibold text-sm hover:underline flex items-center gap-1 mt-4 md:mt-0">
            {t.viewAll} <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {news.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">{t.empty}</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {news.map((item, i) => {
              const safeSlug = item.slug || slugify(item.title) || slugify(item.id);
              return (
                <motion.div key={item.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="group">
                  <Link href={`/${lang}/noticias/${safeSlug}`}
                    className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/50 hover:-translate-y-1 flex flex-col h-full">
                    <div className="aspect-[16/10] overflow-hidden relative bg-white">
                      <Image src={item.image} alt={item.title} fill className="object-contain group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 25vw" unoptimized />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <Calendar className="w-3 h-3" />
                        {formatDate(item.date, lang)}
                      </div>
                      <h3 className="text-sm font-bold text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2 flex-1">{item.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{item.excerpt}</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
