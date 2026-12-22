// ─── Proyecto ────────────────────────────────────────────────────────────────
export type ProjectTag = "LIFE" | "INTERREG" | "HORIZON" | "COSME" | "ERASMUS+";

export interface Project {
  id: string;
  codigo?: string;
  name: string;
  tag: ProjectTag;
  area: string;
  description: string;
  logo?: string;
  logoWide?: string;
  url?: string;
  web?: string;
}

// ─── Noticia ─────────────────────────────────────────────────────────────────
export interface NewsItem {
  id: string;
  slug: string;
  date: string;       // ISO string: "2026-02-27"
  title: string;
  excerpt: string;
  image: string;      // URL absoluta
  link: string;       // URL absoluta al artículo original
  content?: string;
  category?: string;
  author?: string;
  locale?: string;
}

// ─── Contractor Profile ─────────────────────────────────────────────────────
export interface ContractorProfile {
  id: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  expertise: string[];
  image: string;       // URL absoluta o relativa
  email?: string;
  linkedin?: string;
}

// ─── Respuesta paginada genérica (por si tu CMS la usa) ──────────────────────
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

// ─── Team Member ─────────────────────────────────────────────────────────────
export type TeamGroup = 'equipo' | 'internacional';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: TeamGroup;
  photo?: string;      // URL o ruta relativa /assets/team/xxx.jpg
  linkedin?: string;
  email?: string;
  location?: string;
}
