export const dynamic = "force-dynamic";

import { getProjectsByTag } from "@/lib/cms";
import ProgramInterregClient, { type ProgramProject } from "./ProgramInterregClient";
import type { ProjectTag } from "@/types";

const PROGRAM_TAG: ProjectTag = "INTERREG";
const PROGRAM_LABEL = "Interreg";

function mapProject(p: any): ProgramProject {
  const title = p.title ?? p.name ?? p.nombre ?? "Proyecto";
  return {
    id: String(p.id ?? title),
    codigo: p.codigo,
    title,
    programa: p.programa ?? PROGRAM_LABEL,
    subtitulo: p.subtitulo ?? p.subtitle,
    ayuda: p.ayuda ?? p.aid,
    coste: p.coste ?? p.cost,
    presupuesto: p.presupuesto ?? p.budget,
    cofinanciacion: p.cofinanciacion ?? p.cofinanced,
    inicio: p.inicio ?? p.start,
    fin: p.fin ?? p.end,
    duracion: p.duracion ?? p.duration,
    paises: p.paises ?? p.countries,
    descripcion: p.descripcion ?? p.description,
    detalle: p.detalle ?? p.details ?? p.area,
    tags: p.tags ?? p.keywords,
    lider: p.lider ?? p.lead,
    coordinador: p.coordinador ?? p.coordinator,
    socios: p.socios ?? p.partners,
    nsocios: p.nsocios ?? p.partners_count ?? p.partnersCount,
    web: p.web ?? p.website ?? p.url,
    logo: p.logo ?? p.logo_url ?? p.logoUrl ?? p.logo?.url,
    logoWide: p.logoWide ?? p.logo_wide ?? p.logoWideUrl ?? p.logo_wide_url ?? p.logo_wide?.url,
  };
}

export default async function InterregPage() {
  const rawProjects = await getProjectsByTag(PROGRAM_TAG);
  const projects = rawProjects.map(mapProject);
  return <ProgramInterregClient projects={projects} />;
}
