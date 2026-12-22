export const dynamic = "force-dynamic";
import { getProjectsByTag } from "@/lib/cms";
import ProgramBilingual from "./ProgramBilingual";
import type { ProjectTag } from "@/types";

function mapProject(p: any) {
  return {
    id: String(p.id ?? p.name ?? ""), title: p.title ?? p.name ?? "Proyecto",
    codigo: p.codigo,
    presupuesto: p.presupuesto ?? p.budget, duracion: p.duracion ?? p.duration,
    descripcion: p.descripcion ?? p.description, detalle: p.detalle ?? p.details ?? p.area,
    socios: p.socios ?? p.partners, web: p.web ?? p.website ?? p.url, url_2: p.url_2,
    logo: p.logo ?? p.logo_url, logoWide: p.logoWide ?? p.logo_wide,
    subtitulo: p.subtitulo ?? p.subtitle, ayuda: p.ayuda ?? p.aid,
    paises: p.paises ?? p.countries, coordinador: p.coordinador ?? p.coordinator,
    tags: p.tags ?? p.keywords,
  };
}

export default async function InterregPage() {
  const rawProjects = await getProjectsByTag("INTERREG" as ProjectTag);
  const projects = rawProjects.map(mapProject);
  return <ProgramBilingual programme="Interreg" programmeEn="Interreg" projects={projects} />;
}
