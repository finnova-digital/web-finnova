export const dynamic = "force-dynamic";

import { getProjectsByTag } from "@/lib/cms";
import ProgramErasmusClient, { type ProgramProject } from "./ProgramErasmusClient";
import type { ProjectTag } from "@/types";

const PROGRAM_TAG: ProjectTag = "ERASMUS+";
const PROGRAM_LABEL = "Erasmus+";

function mapProject(p: any): ProgramProject {
  const title = p.title ?? p.name ?? p.nombre ?? "Proyecto";
  return {
    id: String(p.id ?? title),
    codigo: p.codigo,
    title,
    presupuesto: p.presupuesto ?? p.budget,
    duracion: p.duracion ?? p.duration,
    descripcion: p.descripcion ?? p.description,
    detalle: p.detalle ?? p.details ?? p.area,
    coordinador: p.coordinador ?? p.coordinator,
    socios: p.socios ?? p.partners,
    tags: p.tags ?? p.keywords,
    web: p.web ?? p.website ?? p.url,
    logo: p.logo ?? p.logo_url ?? p.logoUrl ?? p.logo?.url,
    logoWide: p.logoWide ?? p.logo_wide ?? p.logoWideUrl ?? p.logo_wide_url ?? p.logo_wide?.url,
  };
}

export default async function ErasmusPage() {
  const rawProjects = await getProjectsByTag(PROGRAM_TAG);
  const projects = rawProjects.map(mapProject);
  return <ProgramErasmusClient projects={projects} />;
}
