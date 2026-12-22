import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

const REVALIDATE_SECRET = process.env.REVALIDATE_SECRET ?? "";

/**
 * POST /api/revalidate
 * Llamado por el CMS cuando se crea, edita o borra una noticia.
 *
 * Headers: x-revalidate-secret: <secret>
 * Body: { site_key, entity, action, slug?, id?, locale?, ts }
 */
export async function POST(req: NextRequest) {
  try {
    // El CMS envía el secret en el header x-revalidate-secret
    const headerSecret = req.headers.get("x-revalidate-secret") ?? "";
    // También soportamos secret en body (compatibilidad)
    const body = await req.json().catch(() => ({}));
    const bodySecret = body?.secret ?? "";

    if (!REVALIDATE_SECRET || (headerSecret !== REVALIDATE_SECRET && bodySecret !== REVALIDATE_SECRET)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { entity, action, slug } = body;

    // Revalidar siempre el listado de noticias
    revalidatePath("/noticias");

    // Si viene slug, revalidar también la página concreta
    if (slug) {
      revalidatePath(`/noticias/${slug}`);
    }

    console.log(`[revalidate] ${action} ${entity} slug="${slug}" → cache limpiado`);

    return NextResponse.json({
      revalidated: true,
      entity,
      action,
      slug: slug ?? null,
      ts: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
