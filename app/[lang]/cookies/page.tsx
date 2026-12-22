import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { Cookie, ShieldCheck, Sliders, Info, Mail } from 'lucide-react';
import type { Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === 'en';
  return {
    title: isEn ? 'Cookie Policy | Finnova Foundation' : 'Política de Cookies | Fundación Finnova',
    description: isEn
      ? 'Information about the cookies used on the Finnova Foundation website, their purpose and how to manage them.'
      : 'Información sobre las cookies utilizadas en el sitio web de Fundación Finnova, su finalidad y cómo gestionarlas.',
  };
}

export default async function CookiesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const l = lang as Lang;
  const isEn = l !== 'es';

  const TYPES = isEn ? [
    { icon: ShieldCheck, title: 'Strictly necessary', desc: 'Required for the website to function properly. They cannot be disabled. They do not store personally identifiable information.' },
    { icon: Sliders, title: 'Preferences', desc: 'Remember choices you make (language, region) to provide a more personalised experience.' },
    { icon: Info, title: 'Analytics', desc: 'Help us understand how visitors use the website (Google Analytics 4). All data is aggregated and anonymised.' },
    { icon: Cookie, title: 'Marketing', desc: 'Used to track visitors across websites to display relevant ads (Google Ads). Disabled by default.' },
  ] : [
    { icon: ShieldCheck, title: 'Estrictamente necesarias', desc: 'Imprescindibles para que el sitio web funcione correctamente. No se pueden desactivar. No almacenan información personal.' },
    { icon: Sliders, title: 'De preferencias', desc: 'Recuerdan elecciones que has hecho (idioma, región) para ofrecerte una experiencia más personalizada.' },
    { icon: Info, title: 'Analíticas', desc: 'Nos ayudan a entender cómo los visitantes utilizan el sitio (Google Analytics 4). Todos los datos son agregados y anónimos.' },
    { icon: Cookie, title: 'Marketing', desc: 'Se utilizan para rastrear visitantes y mostrarles anuncios relevantes (Google Ads). Desactivadas por defecto.' },
  ];

  const COOKIES_TABLE = isEn ? [
    { name: '_ga', provider: 'Google Analytics', purpose: 'Distinguishes unique users', duration: '2 years', category: 'Analytics' },
    { name: '_ga_<container>', provider: 'Google Analytics', purpose: 'Persists session state', duration: '2 years', category: 'Analytics' },
    { name: '_gid', provider: 'Google Analytics', purpose: 'Distinguishes users (daily)', duration: '24 hours', category: 'Analytics' },
    { name: '_gat', provider: 'Google Analytics', purpose: 'Throttles request rate', duration: '1 minute', category: 'Analytics' },
    { name: '_gcl_au', provider: 'Google Ads', purpose: 'Conversion linker for Ads', duration: '90 days', category: 'Marketing' },
    { name: 'cookie_consent', provider: 'Finnova', purpose: 'Stores your consent preferences', duration: '1 year', category: 'Necessary' },
  ] : [
    { name: '_ga', provider: 'Google Analytics', purpose: 'Distingue usuarios únicos', duration: '2 años', category: 'Analíticas' },
    { name: '_ga_<container>', provider: 'Google Analytics', purpose: 'Mantiene el estado de la sesión', duration: '2 años', category: 'Analíticas' },
    { name: '_gid', provider: 'Google Analytics', purpose: 'Distingue usuarios (diario)', duration: '24 horas', category: 'Analíticas' },
    { name: '_gat', provider: 'Google Analytics', purpose: 'Limita la tasa de peticiones', duration: '1 minuto', category: 'Analíticas' },
    { name: '_gcl_au', provider: 'Google Ads', purpose: 'Vinculador de conversiones de Ads', duration: '90 días', category: 'Marketing' },
    { name: 'cookie_consent', provider: 'Finnova', purpose: 'Almacena tus preferencias de consentimiento', duration: '1 año', category: 'Necesarias' },
  ];

  return (
    <div className='min-h-screen bg-background'>
      <Navbar lang={l} />
      <main>
        <section className='pt-32 pb-16 bg-section-gradient relative overflow-hidden'>
          <div className='container mx-auto px-4 relative'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='h-px w-12 bg-accent' />
              <span className='text-accent font-semibold text-sm tracking-widest uppercase'>{isEn ? 'Legal' : 'Legal'}</span>
            </div>
            <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 max-w-3xl'>
              {isEn ? 'Cookie' : 'Política de'} <span className='text-gradient'>{isEn ? 'Policy' : 'Cookies'}</span>
            </h1>
            <p className='text-xl text-muted-foreground max-w-2xl leading-relaxed'>
              {isEn
                ? 'This page describes how we use cookies and similar technologies on the Finnova Foundation website, in compliance with the ePrivacy Directive and the GDPR.'
                : 'Esta página describe cómo utilizamos cookies y tecnologías similares en el sitio web de Fundación Finnova, conforme a la Directiva ePrivacy y al RGPD.'}
            </p>
            <p className='text-sm text-muted-foreground/60 mt-4'>{isEn ? 'Last updated: June 2026' : 'Última actualización: junio de 2026'}</p>
          </div>
        </section>

        <section className='py-16 bg-background'>
          <div className='container mx-auto px-4'><div className='max-w-4xl'>
            <div className='flex items-center gap-3 mb-6'><div className='h-px w-8 bg-accent' /><span className='text-accent font-semibold text-sm tracking-widest uppercase'>{isEn ? 'What is a cookie?' : '¿Qué es una cookie?'}</span></div>
            <p className='text-muted-foreground leading-relaxed'>
              {isEn
                ? 'A cookie is a small text file that a website stores on your device when you visit. Cookies are widely used to make websites work, to improve their efficiency, and to provide information to the site owners. Some cookies are essential for the website to function; others are optional and require your consent.'
                : 'Una cookie es un pequeño archivo de texto que un sitio web almacena en tu dispositivo cuando lo visitas. Las cookies se utilizan para que los sitios funcionen, para mejorar su eficiencia y para proporcionar información a los responsables. Algunas cookies son imprescindibles para el funcionamiento; otras son opcionales y requieren tu consentimiento.'}
            </p>
          </div></div>
        </section>

        <section className='py-20 bg-section-gradient'>
          <div className='container mx-auto px-4'>
            <div className='text-center mb-12'>
              <h2 className='text-2xl md:text-3xl font-bold text-foreground mb-3'>{isEn ? 'Types of cookies we use' : 'Tipos de cookies que utilizamos'}</h2>
            </div>
            <div className='grid md:grid-cols-2 gap-6 max-w-5xl mx-auto'>
              {TYPES.map((t) => (
                <div key={t.title} className='bg-card border border-border/40 rounded-2xl p-6'>
                  <div className='flex items-start gap-4'>
                    <div className='w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center shrink-0'>
                      <t.icon className='w-5 h-5 text-accent' />
                    </div>
                    <div>
                      <h3 className='font-bold text-foreground mb-1'>{t.title}</h3>
                      <p className='text-sm text-muted-foreground leading-relaxed'>{t.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='py-16 bg-background'>
          <div className='container mx-auto px-4'><div className='max-w-5xl'>
            <div className='flex items-center gap-3 mb-6'><div className='h-px w-8 bg-accent' /><span className='text-accent font-semibold text-sm tracking-widest uppercase'>{isEn ? 'Cookies in detail' : 'Detalle de cookies'}</span></div>
            <div className='overflow-x-auto bg-card border border-border/40 rounded-2xl'>
              <table className='w-full text-sm'>
                <thead className='border-b border-border/40'>
                  <tr className='text-left'>
                    <th className='p-4 font-semibold text-foreground'>{isEn ? 'Name' : 'Nombre'}</th>
                    <th className='p-4 font-semibold text-foreground'>{isEn ? 'Provider' : 'Proveedor'}</th>
                    <th className='p-4 font-semibold text-foreground'>{isEn ? 'Purpose' : 'Finalidad'}</th>
                    <th className='p-4 font-semibold text-foreground'>{isEn ? 'Duration' : 'Duración'}</th>
                    <th className='p-4 font-semibold text-foreground'>{isEn ? 'Category' : 'Categoría'}</th>
                  </tr>
                </thead>
                <tbody>
                  {COOKIES_TABLE.map((c) => (
                    <tr key={c.name} className='border-b border-border/20 last:border-0'>
                      <td className='p-4 font-mono text-foreground'>{c.name}</td>
                      <td className='p-4 text-muted-foreground'>{c.provider}</td>
                      <td className='p-4 text-muted-foreground'>{c.purpose}</td>
                      <td className='p-4 text-muted-foreground whitespace-nowrap'>{c.duration}</td>
                      <td className='p-4 text-muted-foreground'>{c.category}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className='text-xs text-muted-foreground/70 mt-3'>
              {isEn ? 'Marketing cookies are loaded only after the user accepts them. We implement Google Consent Mode v2.' : 'Las cookies de marketing se cargan únicamente tras la aceptación del usuario. Implementamos Google Consent Mode v2.'}
            </p>
          </div></div>
        </section>

        <section className='py-20 bg-section-gradient'>
          <div className='container mx-auto px-4'><div className='max-w-4xl'>
            <h2 className='text-2xl md:text-3xl font-bold text-foreground mb-6'>{isEn ? 'How to manage cookies' : 'Cómo gestionar las cookies'}</h2>
            <div className='space-y-4 text-muted-foreground leading-relaxed'>
              <p>
                {isEn
                  ? 'When you first visit our site, you can accept or reject non-essential cookies through the consent banner. You can change your preferences at any time using the link at the bottom of any page.'
                  : 'En tu primera visita puedes aceptar o rechazar las cookies no esenciales mediante el banner de consentimiento. Puedes cambiar tus preferencias en cualquier momento desde el enlace al pie de cualquier página.'}
              </p>
              <p>
                {isEn
                  ? 'You can also configure your browser to block or delete cookies directly. The procedure varies by browser:'
                  : 'También puedes configurar tu navegador para bloquear o eliminar cookies directamente. El procedimiento varía según el navegador:'}
              </p>
              <ul className='list-disc list-inside space-y-2 ml-2'>
                <li><a href='https://support.google.com/chrome/answer/95647' target='_blank' rel='noopener noreferrer' className='text-accent hover:underline'>Google Chrome</a></li>
                <li><a href='https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer' target='_blank' rel='noopener noreferrer' className='text-accent hover:underline'>Mozilla Firefox</a></li>
                <li><a href='https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac' target='_blank' rel='noopener noreferrer' className='text-accent hover:underline'>Safari</a></li>
                <li><a href='https://support.microsoft.com/help/4027947/microsoft-edge-delete-cookies' target='_blank' rel='noopener noreferrer' className='text-accent hover:underline'>Microsoft Edge</a></li>
              </ul>
            </div>
          </div></div>
        </section>

        <section className='py-16 bg-background'>
          <div className='container mx-auto px-4'><div className='max-w-4xl'>
            <div className='bg-card border border-border/40 rounded-2xl p-8'>
              <div className='flex items-center gap-3 mb-4'>
                <Mail className='w-5 h-5 text-accent' />
                <h2 className='text-xl font-bold text-foreground'>{isEn ? 'Contact' : 'Contacto'}</h2>
              </div>
              <p className='text-muted-foreground leading-relaxed'>
                {isEn
                  ? 'For any question regarding this Cookie Policy, please contact us at '
                  : 'Para cualquier consulta relativa a esta Política de Cookies, contacta con nosotros en '}
                <a href='mailto:privacy@finnova.eu' className='text-accent hover:underline font-medium'>privacy@finnova.eu</a>.
              </p>
            </div>
          </div></div>
        </section>
      </main>
      <Footer lang={l} />
    </div>
  );
}
