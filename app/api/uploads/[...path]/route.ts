import { NextResponse } from "next/server";

// URL interna del CMS (sin acceso público)
const CMS_INTERNAL_URL = process.env.CMS_NEWS_BASE_URL ?? process.env.CMS_BASE_URL ?? "http://127.0.0.1:5001";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;
    const filePath = path.join("/");
    const upstream = `${CMS_INTERNAL_URL.replace(/\/$/, "")}/uploads/${filePath}`;

    const res = await fetch(upstream, { cache: "force-cache" });

    if (!res.ok) {
      return new NextResponse(null, { status: 404 });
    }

    const contentType = res.headers.get("content-type") ?? "application/octet-stream";
    const buffer = await res.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    });
  } catch {
    return new NextResponse(null, { status: 502 });
  }
}
