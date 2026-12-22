export const dynamic = "force-dynamic";
import { getProjectsByTag } from "@/lib/cms";
import ProgramLifeBilingual from "./ProgramLifeBilingual";
import type { ProjectTag } from "@/types";

function mapProject(p: any) {
  return {
    id: String(p.id ?? p.name ?? ""),
    title: p.title ?? p.name ?? p.nombre ?? "Proyecto",
    codigo: p.codigo,
    presupuesto: p.presupuesto ?? p.budget,
    cofinanciacion: p.cofinanciacion ?? p.cofinanced,
    duracion: p.duracion ?? p.duration,
    inicio: p.inicio ?? p.start,
    descripcion: p.descripcion ?? p.description,
    detalle: p.detalle ?? p.details ?? p.area,
    socios: p.socios ?? p.partners,
    nsocios: p.nsocios ?? p.partners_count,
    web: p.web ?? p.website ?? p.url,
    url_2: p.url_2,
    logo: p.logo ?? p.logo_url,
    logoWide: p.logoWide ?? p.logo_wide,
  };
}

export default async function LifePage() {
  const rawProjects = await getProjectsByTag("LIFE" as ProjectTag);
  const projects = rawProjects.map(mapProject);
  return <ProgramLifeBilingual projects={projects} />;
}
