export const dynamic = "force-dynamic";

import { getProjectsByTag } from "@/lib/cms";
import ProgramLifeClient, { type ProgramProject } from "./ProgramLifeClient";
import type { ProjectTag } from "@/types";

const PROGRAM_TAG: ProjectTag = "LIFE";
const PROGRAM_LABEL = "LIFE";

function mapProject(p: any): ProgramProject {
  const title = p.title ?? p.name ?? p.nombre ?? "Proyecto";
  return {
    id: String(p.id ?? title),
    codigo: p.codigo,
    title,
    presupuesto: p.presupuesto ?? p.budget,
    cofinanciacion: p.cofinanciacion ?? p.cofinanced,
    duracion: p.duracion ?? p.duration,
    inicio: p.inicio ?? p.start,
    descripcion: p.descripcion ?? p.description,
    detalle: p.detalle ?? p.details ?? p.area,
    socios: p.socios ?? p.partners,
    nsocios: p.nsocios ?? p.partners_count ?? p.partnersCount,
    web: p.web ?? p.website ?? p.url,
    logo: p.logo ?? p.logo_url ?? p.logoUrl ?? p.logo?.url,
    logoWide: p.logoWide ?? p.logo_wide ?? p.logoWideUrl ?? p.logo_wide_url ?? p.logo_wide?.url,
  };
}

export default async function LifePage() {
  const rawProjects = await getProjectsByTag(PROGRAM_TAG);
  const projects = rawProjects.map(mapProject);
  return <ProgramLifeClient projects={projects} />;
}
