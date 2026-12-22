import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SocialShare from "@/components/SocialShare";
import ArticleCta from "@/components/ArticleCta";
import RelatedNews from "@/components/RelatedNews";
import { getNewsBySlug, getNews, findTranslatedNewsSlug } from "@/lib/cms";
import type { NewsItem } from "@/types";
import { Calendar, Clock, User, ArrowLeft, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getDict, type Lang } from "@/lib/i18n";

export const dynamic = "force-dynamic";

function formatDate(iso: string, lang: Lang): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString(lang === "en" ? "en-GB" : "es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function detectProgramBadge(category?: string, title?: string): string {
  const cat = (category || "").trim();
  if (cat && cat.toLowerCase() !== "noticias" && cat.toLowerCase() !== "news") {
    return cat;
  }
  const t = (title || "").toLowerCase();
  if (t.includes("eic accelerator")) return "EIC Accelerator • Horizon Europe";
  if (t.includes("eic pathfinder")) return "EIC Pathfinder • Horizon Europe";
  if (t.includes("eic") || t.includes("horizonte europa") || t.includes("horizon europe")) return "Horizon Europe";
  if (t.includes("life ") || t.includes("life-")) return "LIFE Programme";
  if (t.includes("interreg") || t.includes("smart coast")) return "Interreg Europe";
  if (t.includes("erasmus")) return "Erasmus+";
  if (t.includes("turismo") || t.includes("tourism")) return "Turismo Sostenible";
  if (t.includes("circular") || t.includes("reciclaje")) return "Economía Circular";
  if (t.includes("startup") || t.includes("emprend")) return "Startups & Emprendimiento";
  return "Fondos Europeos";
}

function resolveAbsoluteImageUrl(img?: string): string {
  if (!img || img === "/assets/about-team.png") {
    return "https://finnova.eu/assets/finnova-logo.png";
  }
  if (img.startsWith("http://") || img.startsWith("https://")) {
    return img;
  }
  return `https://finnova.eu${img.startsWith("/") ? "" : "/"}${img}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  let item = await getNewsBySlug(slug);
  if (item && item.locale && item.locale !== lang) {
    const tSlug = await findTranslatedNewsSlug(item, lang);
    if (tSlug) {
      const translated = await getNewsBySlug(tSlug);
      if (translated) item = translated;
    }
  }

  if (!item) {
    return {
      title: "Noticia no encontrada | Finnova Foundation",
    };
  }

  const title = `${item.title} | Finnova Foundation`;
  const rawDescription =
    item.excerpt ||
    (item.content ? item.content.replace(/<[^>]+>/g, " ").trim().slice(0, 160) : "") ||
    "Finnova Foundation - Fondos y Proyectos Europeos";
  const description =
    rawDescription.length > 160 ? rawDescription.slice(0, 157) + "..." : rawDescription;

  const canonicalUrl = `https://finnova.eu/${lang}/noticias/${slug}`;
  const ogImage = resolveAbsoluteImageUrl(item.image);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        es: `https://finnova.eu/es/noticias/${slug}`,
        en: `https://finnova.eu/en/noticias/${slug}`,
        fr: `https://finnova.eu/fr/noticias/${slug}`,
        it: `https://finnova.eu/it/noticias/${slug}`,
      },
    },
    openGraph: {
      title: item.title,
      description,
      url: canonicalUrl,
      siteName: "Finnova Foundation",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: item.title,
        },
      ],
      locale:
        lang === "en"
          ? "en_GB"
          : lang === "fr"
          ? "fr_FR"
          : lang === "it"
          ? "it_IT"
          : "es_ES",
      type: "article",
      publishedTime: item.date ? new Date(item.date).toISOString() : undefined,
      authors: item.author ? [item.author] : ["Fundación Finnova"],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description,
      images: [ogImage],
      creator: "@FinnovaEU",
    },
  };
}

export default async function NoticiaDetallePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const l = lang as Lang;
  const t = getDict(l).articlePage;

  const item: NewsItem | null = await getNewsBySlug(slug);
  if (!item) notFound();

  if (item.locale && item.locale !== lang) {
    const tSlug = await findTranslatedNewsSlug(item, lang);
    if (tSlug) {
      redirect(`/${lang}/noticias/${tSlug}`);
    }
  }

  // Fetch recent news for "Related news" section
  const allRecent = await getNews(6, l);
  const relatedItems = (allRecent || [])
    .filter((n) => n.slug !== slug && n.id !== item.id)
    .slice(0, 3);

  const formattedDate = formatDate(item.date, l);
  const hasContent = item.content && item.content.trim().length > 0;

  // Calculate estimated reading time
  const plainText = (item.content || "").replace(/<[^>]+>/g, " ").trim();
  const wordCount = plainText.length > 0 ? plainText.split(/\s+/).length : 0;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200));

  // Determine program / category pill
  const programBadge = detectProgramBadge(item.category, item.title);

  // Schema.org JSON-LD structured data for Google News & SEO
  const canonicalUrl = `https://finnova.eu/${l}/noticias/${slug}`;
  const ogImage = resolveAbsoluteImageUrl(item.image);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    description: item.excerpt || plainText.slice(0, 160),
    image: [ogImage],
    datePublished: item.date ? new Date(item.date).toISOString() : undefined,
    dateModified: item.date ? new Date(item.date).toISOString() : undefined,
    author: [
      {
        "@type": "Person",
        name: item.author || "Equipo Finnova",
      },
    ],
    publisher: {
      "@type": "Organization",
      name: "Fundación Finnova",
      logo: {
        "@type": "ImageObject",
        url: "https://finnova.eu/assets/finnova-logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Schema.org NewsArticle markup for Google Indexing */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar lang={l} />
      <main className="py-20 md:py-24">
        <article className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumb / Back button */}
          <div className="mb-6">
            <Link
              href={`/${l}/noticias`}
              className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-accent hover:underline transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.back}</span>
            </Link>
          </div>

          {/* Category Pill & Reading Time */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent/15 text-accent border border-accent/25">
              <Tag className="w-3 h-3" />
              {programBadge}
            </span>

            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-medium">
              <Clock className="w-3.5 h-3.5 text-accent" />
              {readingMinutes} {t.readingTime}
            </span>

            {formattedDate && (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-medium">
                <Calendar className="w-3.5 h-3.5 text-accent" />
                {formattedDate}
              </span>
            )}

            {item.author && (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-medium">
                <User className="w-3.5 h-3.5 text-accent" />
                {t.byAuthor} {item.author}
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
            {item.title}
          </h1>

          {/* Top Social Share */}
          <SocialShare
            title={item.title}
            labels={{
              share: t.share,
              copyLink: t.copyLink,
              copied: t.copied,
            }}
          />

          {/* Main Hero Image */}
          {item.image && item.image !== "/assets/about-team.png" && (
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border/60 mb-10 bg-muted shadow-sm">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-contain bg-white"
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority
                unoptimized={
                  item.image.startsWith("/uploads/") ||
                  item.image.startsWith("/api/uploads/")
                }
              />
            </div>
          )}

          {/* Body Content */}
          {hasContent && (
            <div
              className="prose prose-lg max-w-none text-foreground
                prose-headings:font-bold prose-headings:text-foreground
                prose-h2:text-2xl md:prose-h2:text-3xl prose-h2:mt-10 prose-h2:mb-4
                prose-h3:text-xl md:prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:text-base md:prose-p:text-lg
                prose-a:text-accent prose-a:font-medium prose-a:no-underline hover:prose-a:underline
                prose-strong:text-foreground prose-strong:font-semibold
                prose-ul:my-5 prose-li:my-1.5 prose-li:text-muted-foreground
                prose-img:rounded-2xl prose-img:border prose-img:border-border/60 prose-img:shadow-sm"
              dangerouslySetInnerHTML={{ __html: item.content! }}
            />
          )}

          {/* Bottom Social Share */}
          <div className="mt-12">
            <SocialShare
              title={item.title}
              labels={{
                share: t.share,
                copyLink: t.copyLink,
                copied: t.copied,
              }}
            />
          </div>

          {/* Call to Action Banner (Conversion Lead Magnet) */}
          <ArticleCta
            lang={l}
            labels={{
              badge: t.ctaBadge,
              title: t.ctaTitle,
              desc: t.ctaDesc,
              primary: t.ctaPrimary,
              secondary: t.ctaSecondary,
            }}
          />

          {/* Related News / "Te puede interesar" */}
          <RelatedNews
            items={relatedItems}
            lang={l}
            title={t.relatedTitle}
            subtitle={t.relatedSubtitle}
            readMore={t.readMore}
          />
        </article>
      </main>
      <Footer lang={l} />
    </div>
  );
}
