/**
 * lib/cms.ts
 *
 * Capa de abstracción del CMS.
 * Hoy devuelve datos de fallback locales.
 * Cuando tu CMS esté listo, sólo hay que cambiar las funciones aquí
 * — el resto de la app no cambia nada.
 *
 * Patrón:
 *   1. Intenta fetch al CMS
 *   2. Si falla (CMS no disponible, dev sin conexión), usa fallback local
 *   3. Lanza el error en producción para que lo veas en los logs
 */

import type { Project, ProjectTag, NewsItem, ContractorProfile } from "@/types";
import { normalizeImageUrl, slugify } from "@/lib/news";

// ─── Configuración ────────────────────────────────────────────────────────────

const CMS_BASE_URL = process.env.CMS_BASE_URL ?? "";
const CMS_API_KEY  = process.env.CMS_API_KEY  ?? "";
const CMS_SITE_KEY = process.env.CMS_SITE_KEY ?? "";

/**
 * Helper interno para hacer fetch al CMS con cabeceras comunes.
 * next: { revalidate } controla el ISR (cuántos segundos cachea Next.js).
 */
async function cmsFetch<T>(
  endpoint: string,
  revalidate = 60
): Promise<T> {
  if (!CMS_BASE_URL) {
    throw new Error("CMS_BASE_URL no está definida en las variables de entorno.");
  }

  const res = await fetch(`${CMS_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(CMS_API_KEY ? { Authorization: `Bearer ${CMS_API_KEY}` } : {}),
      ...(CMS_SITE_KEY ? { ["X-Site-Key"]: CMS_SITE_KEY } : {}),
    },
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`CMS error ${res.status} en ${endpoint}`);
  }

  return res.json() as Promise<T>;
}

function resolveImageField(raw: any): string | undefined {
  if (!raw) return undefined;

  if (typeof raw === "string") {
    const normalized = normalizeImageUrl(raw, "");
    return normalized || undefined;
  }

  if (typeof raw === "object") {
    const candidates = [
      raw.url,
      raw.src,
      raw.path,
      raw?.data?.attributes?.url,
      raw?.attributes?.url,
    ];

    for (const candidate of candidates) {
      if (!candidate) continue;
      const normalized = normalizeImageUrl(candidate, "");
      if (normalized) return normalized;
    }
  }

  return undefined;
}

function normalizeProject(raw: any): Project {
  const logo = resolveImageField(
    raw.logo ?? raw.logo_url ?? raw.logoUrl ?? raw.logo?.url
  );
  const logoWide = resolveImageField(
    raw.logoWide ?? raw.logo_wide ?? raw.logoWideUrl ?? raw.logo_wide_url ?? raw.logo_wide?.url
  );

  const cleanUrl = typeof (raw.url ?? raw.web ?? raw.website) === "string"
    ? (raw.url ?? raw.web ?? raw.website).trim() || undefined
    : undefined;

  return {
    ...raw,
    logo,
    logoWide,
    url: cleanUrl,
    web: cleanUrl,
  } as Project;
}

// ─── Proyectos ────────────────────────────────────────────────────────────────

export async function getProjects(): Promise<Project[]> {
  try {
    // Ajusta el endpoint a tu API: /api/projects, /projects, etc.
    const data = await cmsFetch<Project[]>("/api/projects", 0);
    return data.map(normalizeProject);
  } catch (err) {
    if (process.env.NODE_ENV === "production") {
      console.error("[CMS] Error cargando proyectos:", err);
    }
    // Fallback: datos locales para dev o si el CMS no responde
    const { FALLBACK_PROJECTS } = await import("@/lib/fallback-data");
    return FALLBACK_PROJECTS.map(normalizeProject);
  }
}

export async function getProjectsByTag(tag: ProjectTag): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((project) => project.tag === tag);
}

// ─── Noticias ─────────────────────────────────────────────────────────────────

function normalizeNews(items: NewsItem[]): NewsItem[] {
  return items.map((item) => {
    const slug = slugify((item as any).slug ?? item.title ?? item.id) || slugify(item.id);
    return {
      ...item,
      slug,
      image: normalizeImageUrl(item.image),
    };
  });
}

export async function getNews(limit = 4, locale = "es"): Promise<NewsItem[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const params = new URLSearchParams({
      limit: String(limit),
      locale,
    });
    const res = await fetch(`${baseUrl}/api/noticias?${params.toString()}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`News API error ${res.status}`);
    const data = (await res.json()) as NewsItem[];
    return normalizeNews(data);
  } catch (err) {
    if (process.env.NODE_ENV === "production") {
      console.error("[CMS] Error cargando noticias:", err);
    }
    const { FALLBACK_NEWS } = await import("@/lib/fallback-data");
    return normalizeNews(FALLBACK_NEWS).slice(0, limit);
  }
}

export async function getAllNews(locale = "es"): Promise<NewsItem[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const params = new URLSearchParams({
      locale,
      limit: "500",
    });
    const res = await fetch(`${baseUrl}/api/noticias?${params.toString()}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`News API error ${res.status}`);
    const data = (await res.json()) as NewsItem[];
    return normalizeNews(data);
  } catch (err) {
    if (process.env.NODE_ENV === "production") {
      console.error("[CMS] Error cargando noticias (todas):", err);
    }
    const { FALLBACK_NEWS } = await import("@/lib/fallback-data");
    return normalizeNews(FALLBACK_NEWS);
  }
}

// ─── Contractor Profiles ─────────────────────────────────────────────────────

export async function getContractorProfiles(): Promise<ContractorProfile[]> {
  try {
    const data = await cmsFetch<ContractorProfile[]>("/api/contractor-profiles");
    return data;
  } catch (err) {
    if (process.env.NODE_ENV === "production") {
      console.error("[CMS] Error cargando contractor profiles:", err);
    }
    const { FALLBACK_CONTRACTOR_PROFILES } = await import("@/lib/fallback-data");
    return FALLBACK_CONTRACTOR_PROFILES;
  }
}

// ─── Team ──────────────────────────────────────────────────────────────────
import type { TeamMember } from '@/types';

export async function getTeam(): Promise<TeamMember[]> {
  try {
    const data = await cmsFetch<TeamMember[]>('/api/team');
    return data;
  } catch (err) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[CMS] Error cargando equipo:', err);
    }
    const { FALLBACK_TEAM } = await import('@/lib/fallback-data');
    return FALLBACK_TEAM;
  }
}

// ─── Noticia por slug ─────────────────────────────────────────────────────────

export async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  try {
    const data = await cmsFetch<{ success: boolean; data: any }>(`/api/noticias/slug/${encodeURIComponent(slug)}?locale=all`, 0);
    if (!data?.data) return null;
    const n = data.data;
    return {
      id:      String(n.id),
      slug:    n.slug,
      date:    n.fecha_publicacion ? n.fecha_publicacion.split('T')[0] : '',
      title:   n.titulo,
      excerpt: n.resumen ?? '',
      image:   normalizeImageUrl(n.imagen ?? '', '/assets/about-team.png'),
      link:    `/noticias/${n.slug}`,
      content: n.contenido ?? '',
      category: n.categoria ?? '',
      author:   n.autor ?? '',
      locale:   n.locale ?? '',
    } as NewsItem;
  } catch {
    return null;
  }
}


function extractNewsTokens(text: string): Set<string> {
  const clean = (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ');
  const stop = new Set(['finnova', 'european', 'europea', 'proyecto', 'project', 'sobre', 'about', 'para', 'with', 'from', 'that', 'this', 'los', 'las', 'del', 'the', 'and', 'for']);
  const tokens = new Set<string>();
  for (const w of clean.split(/\s+/)) {
    if (w.length >= 4 && !stop.has(w)) tokens.add(w);
  }
  return tokens;
}

export async function findTranslatedNewsSlug(item: NewsItem, targetLocale: string): Promise<string | null> {
  try {
    const candidates = await getAllNews(targetLocale);
    if (!candidates || candidates.length === 0) return null;

    const srcTokens = extractNewsTokens(`${item.title} ${item.excerpt}`);
    let bestSlug: string | null = null;
    let bestScore = -1;

    for (const c of candidates) {
      if (c.slug === item.slug) continue;
      let score = 0;
      if (item.date && c.date && item.date === c.date) {
        score += 10;
      }
      const cTokens = extractNewsTokens(`${c.title} ${c.excerpt}`);
      for (const t of srcTokens) {
        if (cTokens.has(t)) score += 3;
      }
      if (score > bestScore) {
        bestScore = score;
        bestSlug = c.slug;
      }
    }

    // Require at least date match + 1 shared token, or >= 3 shared tokens
    if (bestScore >= 13 || (bestScore >= 9 && !item.date)) {
      return bestSlug;
    }
    return null;
  } catch {
    return null;
  }
}
