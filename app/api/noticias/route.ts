import { NextResponse } from "next/server";
import { slugify } from "@/lib/news";

const CMS_NEWS_BASE_URL =
  process.env.CMS_NEWS_BASE_URL ??
  process.env.CMS_BASE_URL ??
  "http://127.0.0.1:5001";

const CMS_SITE_KEY = process.env.CMS_SITE_KEY ?? process.env.X_SITE_KEY ?? "";
const CMS_API_KEY = process.env.CMS_API_KEY ?? "";

const PUBLISHED_STATUSES = new Set([
  "published", "publish", "publicado", "publicada",
  "active", "activo", "activa", "live",
]);

function isPublished(status: unknown): boolean {
  if (status == null || status === "") return true;
  const normalized = String(status).trim().toLowerCase();
  return PUBLISHED_STATUSES.has(normalized);
}

/**
 * Convierte la imagen del CMS a una URL local del proxy /api/uploads/...
 * Así evitamos depender de que ff-1.finnova.eu sea accesible públicamente.
 */
function resolveImage(raw: unknown): string {
  const fallback = "/assets/about-team.png";
  if (!raw) return fallback;
  const value = String(raw).trim();
  if (!value) return fallback;

  // Ya es ruta de uploads → usar proxy interno
  if (value.startsWith("/uploads/")) {
    return `/api${value}`;
  }

  // URL completa apuntando al CMS → extraer solo el path /uploads/...
  try {
    const parsed = new URL(value);
    if (parsed.pathname.startsWith("/uploads/")) {
      return `/api${parsed.pathname}`;
    }
    // Otra URL absoluta → dejarla tal cual (imagen externa legítima)
    return value;
  } catch {
    // No es URL válida
    return value.startsWith("/") ? value : fallback;
  }
}

function normalizeNewsItem(item: any) {
  const id = item.id ?? item._id ?? item.slug ?? item.uuid;
  const title = item.title ?? item.titulo ?? item.name;
  const excerpt = item.excerpt ?? item.resumen ?? item.description ?? "";
  const content = item.contenido ?? item.content ?? item.body ?? "";
  const date =
    item.date ??
    item.fecha_publicacion ??
    item.fecha ??
    item.publishedAt ??
    item.createdAt ??
    item.created_at ??
    item.updatedAt ??
    "";
  const rawImage =
    item.imagen ?? item.image ?? item.thumbnail ?? item.cover ?? item.featuredImage ?? "";

  if (!id || !title) return null;

  const slugSource = item.slug ?? title;
  const computedSlug = slugify(String(slugSource)) || slugify(String(id));

  return {
    id: String(id),
    slug: computedSlug,
    title: String(title),
    excerpt: String(excerpt),
    content: String(content),
    date: String(date),
    image: resolveImage(rawImage),
    link: String(item.link ?? item.url ?? item.href ?? "#"),
  };
}

function extractNewsArray(payload: any): any[] {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.results)) return payload.results;
  return [];
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get("limit");
    const scope = searchParams.get("scope");

    const url = new URL("/api/noticias", CMS_NEWS_BASE_URL);
    // Siempre scope=global para mostrar todas las noticias públicas
    url.searchParams.set("scope", "site");
    // Filtrar por locale (default: es)
    const locale = searchParams.get("locale") || "es";
    url.searchParams.set("locale", locale);
    // Pedir suficientes resultados (el CMS pagina a 10 por defecto)
    url.searchParams.set("limit", limit ?? "100");

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (CMS_SITE_KEY) headers["x-site-key"] = CMS_SITE_KEY;
    if (CMS_API_KEY) headers.Authorization = `Bearer ${CMS_API_KEY}`;

    const res = await fetch(url.toString(), { headers, cache: "no-store" });

    if (!res.ok) {
      const { FALLBACK_NEWS } = await import("@/lib/fallback-data");
      const fallback = limit ? FALLBACK_NEWS.slice(0, Number(limit)) : FALLBACK_NEWS;
      return NextResponse.json(fallback);
    }

    const rawData = await res.json();
    const rawItems = extractNewsArray(rawData);

    const normalized = rawItems
      .filter((item) => isPublished(item?.estado ?? item?.status ?? item?.state))
      .map(normalizeNewsItem)
      .filter(Boolean)
      .sort((a, b) => (a!.date < b!.date ? 1 : -1));

    const finalData = limit ? normalized.slice(0, Number(limit)) : normalized;

    return NextResponse.json(finalData);
  } catch {
    const { FALLBACK_NEWS } = await import("@/lib/fallback-data");
    const fallback = request.url.includes("limit=")
      ? FALLBACK_NEWS.slice(0, Number(new URL(request.url).searchParams.get("limit") ?? FALLBACK_NEWS.length))
      : FALLBACK_NEWS;
    return NextResponse.json(fallback);
  }
}
