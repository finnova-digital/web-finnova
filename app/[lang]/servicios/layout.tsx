import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Lang } from '@/lib/i18n';

export default async function ServiciosLangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const l = lang as Lang;
  return (
    <div className='min-h-screen bg-background'>
      <Navbar lang={l} />
      <main className='pt-20'>{children}</main>
      <Footer lang={l} />
    </div>
  );
}
