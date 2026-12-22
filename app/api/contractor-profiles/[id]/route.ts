import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";
import type { ContractorProfile } from "@/types";

const dataFile = path.join(process.cwd(), "data", "contractor-profiles.json");

async function readProfiles(): Promise<ContractorProfile[]> {
  try {
    const raw = await fs.readFile(dataFile, "utf-8");
    return JSON.parse(raw) as ContractorProfile[];
  } catch (err: any) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function writeProfiles(data: ContractorProfile[]) {
  await fs.mkdir(path.dirname(dataFile), { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(data, null, 2));
}

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await readProfiles();
  const item = data.find((profile) => profile.id === id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const payload = (await request.json()) as Partial<ContractorProfile>;
  const data = await readProfiles();
  const index = data.findIndex((profile) => profile.id === id);
  if (index === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  data[index] = {
    ...data[index],
    ...payload,
    id: data[index].id,
  };

  await writeProfiles(data);
  return NextResponse.json(data[index]);
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await readProfiles();
  const next = data.filter((profile) => profile.id !== id);
  if (next.length === data.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  await writeProfiles(next);
  return NextResponse.json({ ok: true });
}
