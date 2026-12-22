import { NextRequest, NextResponse } from "next/server";

// URL interna del CMS (no expuesta al cliente)
const CMS_INTERNAL_URL =
  process.env.CMS_NEWS_BASE_URL ??
  process.env.CMS_BASE_URL ??
  "http://127.0.0.1:5001";

const CMS_SITE_KEY = process.env.CMS_SITE_KEY ?? process.env.X_SITE_KEY ?? "finnova";

/**
 * GET público: devuelve adhesiones aprobadas (las que se ven en el carrusel).
 * Proxy a GET /api/adhesiones del backend del CMS.
 */
export async function GET() {
  try {
    const res = await fetch(`${CMS_INTERNAL_URL.replace(/\/$/, "")}/api/adhesiones`, {
      headers: { "x-site-key": CMS_SITE_KEY },
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      return NextResponse.json([], { status: 200 });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("GET /api/adhesion proxy error:", err);
    return NextResponse.json([], { status: 200 });
  }
}

/**
 * POST público: el formulario de "Únete a la iniciativa" envía aquí.
 * Recibe FormData y la reenvía tal cual al backend del CMS.
 */
export async function POST(req: NextRequest) {
  try {
    const fd = await req.formData();
    const res = await fetch(`${CMS_INTERNAL_URL.replace(/\/$/, "")}/api/adhesiones`, {
      method: "POST",
      headers: { "x-site-key": CMS_SITE_KEY },
      body: fd,
    });

    const text = await res.text();
    let body: any;
    try { body = JSON.parse(text); } catch { body = { raw: text }; }

    if (!res.ok) {
      return NextResponse.json(
        { error: body?.message ?? "Server error" },
        { status: res.status }
      );
    }
    // Misma forma de respuesta que antes para no romper el frontend
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("POST /api/adhesion proxy error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
