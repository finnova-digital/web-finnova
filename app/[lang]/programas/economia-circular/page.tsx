export const dynamic = "force-dynamic";
import EconomiaCircularPage from "./EconomiaCircularPage";
import type { Lang } from "@/lib/i18n";

const CMS_BASE =
  process.env.CMS_NEWS_BASE_URL ??
  process.env.CMS_BASE_URL ??
  "http://127.0.0.1:5001";
const CMS_PUBLIC_BASE =
  process.env.NEXT_PUBLIC_CMS_BASE_URL ??
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "") ??
  CMS_BASE;
const CMS_SITE_KEY = process.env.CMS_SITE_KEY ?? "finnova";

async function getAdhesiones() {
  try {
    const res = await fetch(
      `${CMS_BASE.replace(/\/$/, "")}/api/adhesiones`,
      {
        headers: { "x-site-key": CMS_SITE_KEY },
        next: { revalidate: 60 },
      }
    );
    if (!res.ok) return [];
    const data = await res.json();
    // Convertir logo_path relativo en URL pública (CDN del CMS)
    return data.map((a: any) => ({
      ...a,
      logo_path: a.logo_path
        ? `${CMS_PUBLIC_BASE.replace(/\/$/, "")}${a.logo_path}`
        : null,
    }));
  } catch {
    return [];
  }
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const adhesiones = await getAdhesiones();
  return <EconomiaCircularPage lang={lang as Lang} adhesiones={adhesiones} />;
}
