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

export async function GET() {
  const data = await readProfiles();
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<ContractorProfile>;

  if (!payload.name || !payload.role || !payload.location || !payload.bio) {
    return NextResponse.json(
      { error: "Campos obligatorios: name, role, location, bio" },
      { status: 400 }
    );
  }

  const data = await readProfiles();
  const newItem: ContractorProfile = {
    id: crypto.randomUUID(),
    name: payload.name,
    role: payload.role,
    location: payload.location,
    bio: payload.bio,
    expertise: payload.expertise ?? [],
    image: payload.image ?? "/assets/about-team.png",
    email: payload.email,
    linkedin: payload.linkedin,
  };

  data.push(newItem);
  await writeProfiles(data);

  return NextResponse.json(newItem, { status: 201 });
}
