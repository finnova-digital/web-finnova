export const dynamic = "force-dynamic";
import { getProjectsByTag } from "@/lib/cms";
import ProgramHorizonBilingual from "./ProgramHorizonBilingual";
import type { ProjectTag } from "@/types";

function mapProject(p: any) {
  return {
    id: String(p.id ?? p.name ?? ""), title: p.title ?? p.name ?? "Proyecto",
    codigo: p.codigo,
    programa: p.programa ?? "Horizon Europe", periodo: p.periodo ?? p.period ?? p.duracion,
    presupuesto: p.presupuesto ?? p.budget, cofinanciacion: p.cofinanciacion ?? p.cofinanced,
    coordinador: p.coordinador ?? p.coordinator, descripcion: p.descripcion ?? p.description,
    detalle: p.detalle ?? p.details ?? p.area, tags: p.tags ?? p.keywords,
    socios: p.socios ?? p.partners, nsocios: p.nsocios ?? p.partners_count,
    web: p.web ?? p.website ?? p.url,
    url_2: p.url_2, logo: p.logo ?? p.logo_url, logoWide: p.logoWide ?? p.logo_wide,
  };
}

export default async function HorizonPage() {
  const rawProjects = await getProjectsByTag("HORIZON" as ProjectTag);
  const projects = rawProjects.map(mapProject);
  return <ProgramHorizonBilingual projects={projects} />;
}
