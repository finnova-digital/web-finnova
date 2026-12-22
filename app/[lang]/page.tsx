export const dynamic = 'force-dynamic';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import EuProgramsSection from '@/components/EuProgramsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ImpactSection from '@/components/ImpactSection';
import NewsSection from '@/components/NewsSection';
import CtaSection from '@/components/CtaSection';
import ContactFormSection from '@/components/ContactFormSection';
import Footer from '@/components/Footer';
import { getProjects, getNews } from '@/lib/cms';
import type { Lang } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const l = lang as Lang;

  const [projects, news] = await Promise.all([
    getProjects(),
    getNews(4, l),
  ]);

  return (
    <div className='min-h-screen bg-background'>
      <Navbar lang={l} />
      <main>
        <HeroSection lang={l} />
        <AboutSection lang={l} />
        <ServicesSection lang={l} />
        <EuProgramsSection lang={l} />
        <ProjectsSection projects={projects} lang={l} />
        <ImpactSection lang={l} />
        <NewsSection news={news} lang={l} />
        <CtaSection lang={l} />
        <ContactFormSection lang={l} />
      </main>
      <Footer lang={l} />
    </div>
  );
}
