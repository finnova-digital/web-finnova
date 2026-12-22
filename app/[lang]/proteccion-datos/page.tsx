import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { Mail, FileSignature, Building2, Scale, Clock, AlertCircle } from 'lucide-react';
import type { Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === 'en';
  return {
    title: isEn ? 'Data Protection | Finnova Foundation' : 'Protección de Datos | FINNOVAREGIO FONDATION',
    description: isEn
      ? 'Information on how to exercise your data protection rights under the GDPR before Finnova Foundation.'
      : 'Información sobre cómo ejercer tus derechos de protección de datos conforme al RGPD ante FINNOVAREGIO FONDATION.',
  };
}

export default async function ProteccionDatosPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const l = lang as Lang;
  const isEn = l !== 'es';

  const STEPS = isEn ? [
    { icon: FileSignature, title: 'Identify yourself', desc: 'Provide your full name, ID/passport number and a copy or scan of your identity document.' },
    { icon: Mail, title: 'Specify your request', desc: 'Clearly state which right you wish to exercise (access, rectification, erasure, objection, restriction, portability).' },
    { icon: Building2, title: 'Send your request', desc: 'By email to privacy@finnova.eu, or by post to our registered address. Subject: "Data protection request".' },
    { icon: Clock, title: 'Receive a response', desc: 'We will respond within one month (extendable by two further months for complex requests).' },
  ] : [
    { icon: FileSignature, title: 'Identifícate', desc: 'Aporta tu nombre completo, número de DNI/pasaporte y una copia o escaneo de tu documento de identidad.' },
    { icon: Mail, title: 'Especifica tu solicitud', desc: 'Indica claramente qué derecho deseas ejercer (acceso, rectificación, supresión, oposición, limitación, portabilidad).' },
    { icon: Building2, title: 'Envía la solicitud', desc: 'Por correo electrónico a privacy@finnova.eu, o por correo postal a nuestra sede. Asunto: "Solicitud protección de datos".' },
    { icon: Clock, title: 'Recibe respuesta', desc: 'Responderemos en el plazo de un mes (ampliable dos meses adicionales para solicitudes complejas).' },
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
              {isEn ? 'Data' : 'Protección de'} <span className='text-gradient'>{isEn ? 'Protection' : 'Datos'}</span>
            </h1>
            <p className='text-xl text-muted-foreground max-w-2xl leading-relaxed'>
              {isEn
                ? 'Under the GDPR, you have specific rights over your personal data. This page explains how to exercise them before Finnova Foundation.'
                : 'En virtud del RGPD, dispones de derechos específicos sobre tus datos personales. Esta página explica cómo ejercerlos ante FINNOVAREGIO FONDATION.'}
            </p>
            <p className='text-sm text-muted-foreground/60 mt-4'>{isEn ? 'Last updated: June 2026' : 'Última actualización: junio de 2026'}</p>
          </div>
        </section>

        <section className='py-16 bg-background'>
          <div className='container mx-auto px-4'><div className='max-w-4xl'>
            <div className='flex items-center gap-3 mb-6'><div className='h-px w-8 bg-accent' /><span className='text-accent font-semibold text-sm tracking-widest uppercase'>{isEn ? 'Data Controller' : 'Responsable del tratamiento'}</span></div>
            <div className='bg-card border border-border/40 rounded-2xl p-8'>
              <div className='grid sm:grid-cols-2 gap-6'>
                {[
                  { label: isEn ? 'Company name' : 'Denominación social', value: 'FINNOVAREGIO FONDATION' },
                  { label: isEn ? 'Tax ID' : 'CIF', value: 'BE 0824912447' },
                  { label: isEn ? 'Registered office' : 'Domicilio fiscal', value: 'Avenue des Arts 56, 1000 Bruxelles, Belgique' },
                  { label: isEn ? 'Privacy contact' : 'Contacto de privacidad', value: 'privacy@finnova.eu' },
                  { label: isEn ? 'Data Protection Officer (DPO)' : 'Delegado de Protección de Datos (DPD)', value: 'dpo@finnova.eu' },
                ].map((item) => (
                  <div key={item.label}><p className='text-xs text-muted-foreground uppercase tracking-wider mb-1'>{item.label}</p><p className='text-foreground font-medium'>{item.value}</p></div>
                ))}
              </div>
            </div>
          </div></div>
        </section>

        <section className='py-20 bg-section-gradient'>
          <div className='container mx-auto px-4'>
            <div className='text-center mb-12'>
              <h2 className='text-2xl md:text-3xl font-bold text-foreground mb-3'>{isEn ? 'How to exercise your rights' : 'Cómo ejercer tus derechos'}</h2>
              <p className='text-muted-foreground max-w-2xl mx-auto'>{isEn ? 'Follow these four steps to send us your request.' : 'Sigue estos cuatro pasos para hacernos llegar tu solicitud.'}</p>
            </div>
            <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto'>
              {STEPS.map((s, i) => (
                <div key={s.title} className='relative bg-card border border-border/40 rounded-2xl p-6'>
                  <div className='absolute -top-3 -left-3 w-9 h-9 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm shadow-lg'>{i + 1}</div>
                  <div className='w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4'>
                    <s.icon className='w-5 h-5 text-accent' />
                  </div>
                  <h3 className='font-bold text-foreground mb-2'>{s.title}</h3>
                  <p className='text-sm text-muted-foreground leading-relaxed'>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='py-16 bg-background'>
          <div className='container mx-auto px-4'><div className='max-w-4xl'>
            <div className='flex items-center gap-3 mb-6'><div className='h-px w-8 bg-accent' /><span className='text-accent font-semibold text-sm tracking-widest uppercase'>{isEn ? 'Right to withdraw consent' : 'Derecho a retirar el consentimiento'}</span></div>
            <p className='text-muted-foreground leading-relaxed'>
              {isEn
                ? 'When the basis for processing is your consent, you can withdraw it at any time. The withdrawal will not affect the lawfulness of processing carried out before that withdrawal.'
                : 'Cuando la base del tratamiento sea tu consentimiento, puedes retirarlo en cualquier momento. La retirada no afectará a la licitud del tratamiento realizado con anterioridad.'}
            </p>
          </div></div>
        </section>

        <section className='py-16 bg-section-gradient'>
          <div className='container mx-auto px-4'><div className='max-w-4xl'>
            <div className='bg-card border border-border/40 rounded-2xl p-8'>
              <div className='flex items-center gap-3 mb-4'>
                <Scale className='w-5 h-5 text-accent' />
                <h2 className='text-xl font-bold text-foreground'>{isEn ? 'Right to lodge a complaint' : 'Derecho a presentar reclamación'}</h2>
              </div>
              <p className='text-muted-foreground leading-relaxed mb-3'>
                {isEn
                  ? 'If you believe your data protection rights have not been respected, you can lodge a complaint with the supervisory authority (APD/GBA, Belgium):'
                  : 'Si consideras que no se han respetado tus derechos de protección de datos, puedes presentar una reclamación ante la autoridad de control (APD/GBA, Bélgica):'}
              </p>
              <div className='bg-muted/40 rounded-xl p-5 mt-4'>
                <p className='font-semibold text-foreground'>{isEn ? 'Data Protection Authority / Autorité de protection des données (APD)' : 'Autoridad de Protección de Datos de Bélgica (APD / GBA)'}</p>
                <p className='text-sm text-muted-foreground mt-1'>Rue de la Presse 35, 1000 Bruxelles, Belgique</p>
                <p className='text-sm text-muted-foreground'>
                  <a href='https://www.autoriteprotectiondonnees.be' target='_blank' rel='noopener noreferrer' className='text-accent hover:underline'>www.autoriteprotectiondonnees.be</a>
                </p>
              </div>
            </div>
          </div></div>
        </section>

        <section className='py-16 bg-background'>
          <div className='container mx-auto px-4'><div className='max-w-4xl'>
            <div className='bg-accent/5 border border-accent/30 rounded-2xl p-6 flex gap-4 items-start'>
              <AlertCircle className='w-5 h-5 text-accent shrink-0 mt-0.5' />
              <p className='text-sm text-muted-foreground leading-relaxed'>
                {isEn
                  ? 'For complete information on the processing of your personal data (purposes, legal basis, retention periods, recipients, international transfers), please read our '
                  : 'Para información completa sobre el tratamiento de tus datos personales (finalidades, base jurídica, plazos de conservación, destinatarios, transferencias internacionales), consulta nuestra '}
                <a href={`/${l}/privacidad`} className='text-accent font-medium hover:underline'>{isEn ? 'Privacy Policy' : 'Política de Privacidad'}</a>.
              </p>
            </div>
          </div></div>
        </section>
      </main>
      <Footer lang={l} />
    </div>
  );
}
