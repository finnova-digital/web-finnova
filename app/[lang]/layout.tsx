import type { Metadata } from 'next';
import type { Lang } from '@/lib/i18n';
import { notFound } from 'next/navigation';

const LANGS = ['es', 'en', 'fr', 'it'];

export async function generateStaticParams() {
  return LANGS.map(lang => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (lang === 'en') {
    return {
      title: 'Finnova Foundation | Experts in European Funds',
      description: 'European Foundation managing and obtaining European funding for companies, regions and municipalities. Over 15 years of experience in Horizon, LIFE, Interreg, Erasmus+ and NextGeneration EU.',
      icons: { icon: '/favicon.ico' },
    };
  }
  if (lang === 'fr') {
    return {
      title: 'Fondation Finnova | Experts en Fonds Européens',
      description: 'Fondation européenne qui gère et obtient des financements européens pour les entreprises, les régions et les municipalités. Plus de 15 ans d\'expérience dans Horizon, LIFE, Interreg, Erasmus+ et NextGeneration EU.',
      icons: { icon: '/favicon.ico' },
    };
  }
  if (lang === 'it') {
    return {
      title: 'Fondazione Finnova | Esperti in Fondi Europei',
      description: 'Fondazione europea che gestisce e ottiene finanziamenti europei per imprese, regioni e comuni. Oltre 15 anni di esperienza in Horizon, LIFE, Interreg, Erasmus+ e NextGeneration EU.',
      icons: { icon: '/favicon.ico' },
    };
  }
  return {
    title: 'Finnova Foundation | Expertos en Fondos Europeos',
    description: 'Fundación Europea que gestiona y obtiene financiación europea para empresas, regiones y municipios. Más de 15 años de experiencia en Horizon, LIFE, Interreg, Erasmus+ y NextGeneration EU.',
    icons: { icon: '/favicon.ico' },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  return <>{children}</>;
}
