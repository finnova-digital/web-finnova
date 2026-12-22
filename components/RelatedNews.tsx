import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import type { NewsItem } from "@/types";
import type { Lang } from "@/lib/i18n";

interface RelatedNewsProps {
  items: NewsItem[];
  lang: Lang;
  title: string;
  subtitle: string;
  readMore: string;
}

function formatDate(iso: string, lang: Lang): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString(lang === "en" ? "en-GB" : "es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function RelatedNews({ items, lang, title, subtitle, readMore }: RelatedNewsProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="mt-16 pt-12 border-t border-border">
      <div className="mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item) => {
          const itemUrl = `/${lang}/noticias/${item.slug}`;
          const formattedDate = formatDate(item.date, lang);

          return (
            <article
              key={item.id}
              className="group flex flex-col bg-card rounded-xl border border-border/70 overflow-hidden hover:border-accent/40 hover:shadow-md transition-all duration-200"
            >
              {item.image && (
                <Link href={itemUrl} className="relative aspect-[16/10] overflow-hidden bg-muted block">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    unoptimized={item.image.startsWith("/uploads/") || item.image.startsWith("/api/uploads/")}
                  />
                </Link>
              )}

              <div className="p-5 flex flex-col flex-1">
                {formattedDate && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2.5">
                    <Calendar className="w-3.5 h-3.5 text-accent" />
                    <span>{formattedDate}</span>
                  </div>
                )}

                <h4 className="font-bold text-foreground text-base leading-snug mb-2 group-hover:text-accent transition-colors line-clamp-2">
                  <Link href={itemUrl}>{item.title}</Link>
                </h4>

                {item.excerpt && (
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-4 flex-1">
                    {item.excerpt}
                  </p>
                )}

                <Link
                  href={itemUrl}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:gap-1.5 transition-all mt-auto pt-2"
                >
                  <span>{readMore}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
