import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { NewsItem } from "@/types";
import { getAllNews } from "@/lib/cms";
import { slugify } from "@/lib/news";
import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";

// Siempre renderizar en el servidor con datos frescos (sin caché estática)
export const dynamic = "force-dynamic";

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
}

export default async function NoticiasPage() {
  const news: NewsItem[] = await getAllNews();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                Actualidad
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Todas las <span className="text-gradient">noticias</span>
            </h1>
          </div>

          {news.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">
              No hay noticias disponibles en este momento.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.map((item) => {
                const safeSlug = item.slug || slugify(item.title) || slugify(item.id);
                const formattedDate = formatDate(item.date);
                return (
                  <Link
                    key={item.id}
                    href={`/noticias/${safeSlug}`}
                    className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/50 hover:-translate-y-1 flex flex-col"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative bg-white">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-contain transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        unoptimized={item.image.startsWith("/api/uploads/") || item.image.startsWith("/uploads/")}
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      {formattedDate && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                          <Calendar className="w-3 h-3" />
                          {formattedDate}
                        </div>
                      )}
                      <h3 className="text-sm font-bold text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2 flex-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
