export function slugify(input: unknown): string {
  const value = String(input ?? "").trim();
  if (!value) return "";

  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    
}

export function normalizeImageUrl(raw: unknown, fallback = "/assets/about-team.png"): string {
  if (!raw) return fallback;

  const value = String(raw).trim();
  if (!value) return fallback;

  if (value.startsWith("/api/uploads/")) return value.replace(/^\/api\/uploads\//, "/uploads/");
  if (value.startsWith("/") && !value.startsWith("//")) return value;

  try {
    const parsed = new URL(value.startsWith("//") ? `https:${value}` : value);

    if (parsed.protocol === "http:") {
      parsed.protocol = "https:";
    }

    const localHosts = new Set(["127.0.0.1", "localhost", "0.0.0.0"]);
    if (localHosts.has(parsed.hostname)) {
      parsed.hostname = "ff-1.finnova.eu";
      if (parsed.port === "5001") {
        parsed.port = "";
      }
    }

    if (["finnova.eu", "www.finnova.eu", "api.raicesproject.eu", "ff-1.finnova.eu"].includes(parsed.hostname)) {
      parsed.pathname = parsed.pathname.replace(/^\/api\/uploads\//, "/uploads/");
    }
    return parsed.toString();
  } catch {
    return fallback;
  }
}
