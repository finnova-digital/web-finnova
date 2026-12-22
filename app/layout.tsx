import type { Metadata } from 'next';
import './globals.css';
import PageTracker from '@/components/PageTracker';
import { GtmHead, GtmNoscript } from '@/components/analytics';
import { CookieBanner } from '@/components/cookie-banner';
import CanonicalTag from '@/components/CanonicalTag';
import PromotionalPopup from '@/components/PromotionalPopup';

export const metadata: Metadata = {
  metadataBase: new URL('https://finnova.eu'),
  title: 'Finnova Foundation | Expertos en Fondos Europeos',
  description:
    'Fundación Europea que gestiona y obtiene financiación europea para empresas, regiones y municipios. Más de 15 años de experiencia en Horizon, LIFE, Interreg, Erasmus+ y NextGeneration EU.',
  icons: { icon: '/favicon.ico' },
  openGraph: {
    type: 'website',
    siteName: 'Finnova Foundation',
    locale: 'es_ES',
    images: [{ url: '/assets/finnova-logo.png', alt: 'Finnova Foundation' }],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Finnova Foundation",
    alternateName: "Fundación Finnova",
    url: "https://finnova.eu",
    logo: "https://finnova.eu/assets/finnova-logo.png",
    sameAs: [
      "https://www.linkedin.com/company/finnova-eu/",
      "https://twitter.com/finnova_eu",
      "https://www.facebook.com/FinnovaEU/",
      "https://www.youtube.com/channel/UCofL2UKVFOJKTcPE5-q4ySA"
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "info@finnova.eu",
      contactType: "customer service",
      areaServed: "EU",
      availableLanguage: ["Spanish", "English", "French", "Italian"]
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Avenue des Arts 56",
      addressLocality: "Bruxelles",
      postalCode: "1000",
      addressCountry: "BE"
    }
  };

  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <GtmHead />
        <CanonicalTag baseUrl="https://finnova.eu" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <GtmNoscript />
        <PageTracker />
        {children}
        <CookieBanner />
        <PromotionalPopup />
      </body>
    </html>
  );
}
