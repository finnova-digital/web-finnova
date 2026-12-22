export const dynamic = "force-dynamic";

import { getProjectsByTag } from "@/lib/cms";
import ProgramHorizonClient, { type ProgramProject } from "./ProgramHorizonClient";
import type { ProjectTag } from "@/types";

const PROGRAM_TAG: ProjectTag = "HORIZON";
const PROGRAM_LABEL = "Horizon Europe";

function mapProject(p: any): ProgramProject {
  const title = p.title ?? p.name ?? p.nombre ?? "Proyecto";
  return {
    id: String(p.id ?? title),
    codigo: p.codigo,
    title,
    programa: p.programa ?? PROGRAM_LABEL,
    periodo: p.periodo ?? p.period ?? p.duracion ?? p.duration,
    presupuesto: p.presupuesto ?? p.budget,
    cofinanciacion: p.cofinanciacion ?? p.cofinanced,
    coordinador: p.coordinador ?? p.coordinator,
    descripcion: p.descripcion ?? p.description,
    detalle: p.detalle ?? p.details ?? p.area,
    tags: p.tags ?? p.keywords,
    socios: p.socios ?? p.partners,
    nsocios: p.nsocios ?? p.partners_count ?? p.partnersCount,
    web: p.web ?? p.website ?? p.url,
    logo: p.logo ?? p.logo_url ?? p.logoUrl ?? p.logo?.url,
    logoWide: p.logoWide ?? p.logo_wide ?? p.logoWideUrl ?? p.logo_wide_url ?? p.logo_wide?.url,
  };
}

export default async function HorizonPage() {
  const rawProjects = await getProjectsByTag(PROGRAM_TAG);
  const projects = rawProjects.map(mapProject);
  return <ProgramHorizonClient projects={projects} />;
}
