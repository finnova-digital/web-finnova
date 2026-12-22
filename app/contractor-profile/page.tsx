import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FileText, Calendar, Clock } from "lucide-react";

export const dynamic = "force-dynamic";

const CMS_BASE_URL = process.env.CMS_NEWS_BASE_URL ?? process.env.CMS_BASE_URL ?? "http://127.0.0.1:5001";
const CMS_SITE_KEY = process.env.CMS_SITE_KEY ?? "";

/**
 * Uploaded files are stored as /uploads/... paths.
 * This site proxies them via /api/uploads/... (see app/api/uploads/[...path]/route.ts)
 * so we just rewrite /uploads/ → /api/uploads/ to keep everything on the same domain.
 */
function resolveDocHref(href: string): string {
  if (href && href.startsWith("/uploads/")) {
    return "/api" + href;
  }
  return href;
}

interface Documento { label: string; href: string; }

interface Convocatoria {
  id: number;
  titulo: string;
  expediente?: string;
  descripcion?: string;
  documentos?: Documento[];
  fecha_publicacion?: string;
  plazo_ofertas?: string;
  estado: string;
}

async function getConvocatorias(): Promise<Convocatoria[]> {
  try {
    const url = new URL("/api/contractor-profiles", CMS_BASE_URL);
    url.searchParams.set("scope", "global");
    const res = await fetch(url.toString(), {
      headers: { "x-site-key": CMS_SITE_KEY, "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.data ?? [];
  } catch {
    return [];
  }
}

function formatDate(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("es-ES", {
    timeZone: "Europe/Madrid",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

function formatDeadline(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const base = d.toLocaleString("es-ES", {
    timeZone: "Europe/Madrid",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  return base + " h (Madrid)";
}

export default async function ContractorProfilePage() {
  const convocatorias = await getConvocatorias();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                Contratación pública
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Perfil del <span className="text-gradient">Contratante</span>
            </h1>
            <p className="text-muted-foreground">
              Convocatorias y anuncios de contratación publicados por la Fundación Finnova.
            </p>
          </div>

          {convocatorias.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">
              No hay convocatorias publicadas en este momento.
            </p>
          ) : (
            <div className="max-w-4xl space-y-6">
              {convocatorias.map((item) => {
                const docs: Documento[] = Array.isArray(item.documentos) ? item.documentos : [];
                const pubDate = formatDate(item.fecha_publicacion);
                const deadline = formatDeadline(item.plazo_ofertas);
                const isArchived = item.estado === "archivado";
                return (
                  <article
                    key={item.id}
                    className={`border border-border rounded-2xl bg-card p-6 shadow-card-hover ${isArchived ? "opacity-60" : ""}`}
                  >
                    <h2 className="text-base md:text-lg font-semibold text-foreground mb-3 leading-snug">
                      {item.titulo}
                      {item.expediente && (
                        <span className="ml-2 text-sm font-normal text-muted-foreground">
                          ({item.expediente})
                        </span>
                      )}
                    </h2>
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-4">
                      {pubDate && (
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          Publicado: {pubDate}
                        </span>
                      )}
                      {deadline && (
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          Plazo: {deadline}
                        </span>
                      )}
                    </div>
                    {item.descripcion && (
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {item.descripcion}
                      </p>
                    )}
                    {docs.length > 0 && (
                      <div className="flex flex-wrap gap-3">
                        {docs.map((doc, i) => (
                          <a
                            key={i}
                            href={resolveDocHref(doc.href)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-accent/30 bg-accent/5 text-accent text-sm font-medium hover:bg-accent/10 transition-colors"
                          >
                            <FileText className="w-4 h-4" />
                            {doc.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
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
