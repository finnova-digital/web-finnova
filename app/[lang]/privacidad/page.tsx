import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { Shield, Eye, Lock, UserCheck, FileText, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { Lang } from '@/lib/i18n';

export default async function PrivacidadPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const l = lang as Lang;
  const isEn = l !== 'es';

  const RIGHTS = [
    { icon: Eye, title: isEn ? 'Access' : 'Acceso', desc: isEn ? 'You have the right to obtain confirmation about whether we are processing your personal data and to access it.' : 'Tienes derecho a obtener confirmación sobre si estamos tratando tus datos personales y a acceder a ellos.' },
    { icon: FileText, title: isEn ? 'Rectification' : 'Rectificación', desc: isEn ? 'You may request the correction of inaccurate or incomplete data we hold about you.' : 'Puedes solicitar la corrección de datos inexactos o incompletos que tengamos sobre ti.' },
    { icon: AlertCircle, title: isEn ? 'Erasure' : 'Supresión', desc: isEn ? 'You may request the deletion of your data when it is no longer necessary for the purposes for which it was collected.' : 'Puedes solicitar la eliminación de tus datos cuando ya no sean necesarios para los fines para los que fueron recogidos.' },
    { icon: Lock, title: isEn ? 'Restriction' : 'Limitación', desc: isEn ? 'You may request that we restrict the processing of your data in certain circumstances.' : 'Puedes solicitar que limitemos el tratamiento de tus datos en determinadas circunstancias.' },
    { icon: UserCheck, title: isEn ? 'Portability' : 'Portabilidad', desc: isEn ? 'You have the right to receive your data in a structured, commonly used format to transmit it to another controller.' : 'Tienes derecho a recibir tus datos en un formato estructurado y de uso común para transmitirlos a otro responsable.' },
    { icon: Shield, title: isEn ? 'Objection' : 'Oposición', desc: isEn ? 'You may object to the processing of your data when it is based on our legitimate interest.' : 'Puedes oponerte al tratamiento de tus datos cuando éste se base en nuestro interés legítimo.' },
  ];

  const PURPOSES = isEn ? [
    { title: 'Management of queries and requests', basis: 'Consent of the data subject', retention: 'Up to 1 year from last communication' },
    { title: 'Sending informational communications and alerts', basis: 'Consent of the data subject', retention: 'Until consent is withdrawn' },
    { title: 'Provision of contracted services', basis: 'Performance of a contract', retention: 'During the contractual relationship and 5 additional years' },
    { title: 'Management of applications and scholarships', basis: 'Consent of the data subject', retention: 'Up to 1 year if no relationship, 5 years if there is one' },
    { title: 'Compliance with legal obligations', basis: 'Legal obligation', retention: 'As required by applicable regulations' },
  ] : [
    { title: 'Gestión de consultas y solicitudes', basis: 'Consentimiento del interesado', retention: 'Hasta 1 año desde la última comunicación' },
    { title: 'Envío de comunicaciones informativas y alertas', basis: 'Consentimiento del interesado', retention: 'Hasta que se retire el consentimiento' },
    { title: 'Prestación de servicios contratados', basis: 'Ejecución de un contrato', retention: 'Durante la relación contractual y 5 años adicionales' },
    { title: 'Gestión de candidaturas y becas', basis: 'Consentimiento del interesado', retention: 'Hasta 1 año si no hay relación, 5 años si la hay' },
    { title: 'Cumplimiento de obligaciones legales', basis: 'Obligación legal', retention: 'Según la normativa aplicable en cada caso' },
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
              {isEn ? 'Privacy' : 'Política de'} <span className='text-gradient'>{isEn ? 'Policy' : 'Privacidad'}</span>
            </h1>
            <p className='text-xl text-muted-foreground max-w-2xl leading-relaxed'>
              {isEn
                ? 'At Finnova Foundation we are committed to protecting your personal data and complying with the General Data Protection Regulation (GDPR).'
                : 'En FINNOVAREGIO FONDATION nos comprometemos con la protección de tus datos personales y el cumplimiento del Reglamento General de Protección de Datos (RGPD).'}
            </p>
            <p className='text-sm text-muted-foreground/60 mt-4'>{isEn ? 'Last updated: May 2025' : 'Última actualización: mayo de 2025'}</p>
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
              <h2 className='text-2xl md:text-3xl font-bold text-foreground mb-3'>{isEn ? 'Full control over your data' : 'Control total sobre tus datos'}</h2>
              <p className='text-muted-foreground max-w-xl mx-auto'>{isEn ? 'The GDPR grants you the following rights over the processing of your personal information.' : 'El RGPD te otorga los siguientes derechos sobre el tratamiento de tu información personal.'}</p>
            </div>
            <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto'>
              {RIGHTS.map((r) => (
                <div key={r.title} className='bg-card border border-border/40 rounded-2xl p-6 hover:shadow-card-hover transition-shadow duration-300'>
                  <div className='w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4'><r.icon className='w-5 h-5 text-accent' /></div>
                  <h3 className='font-bold text-foreground mb-2'>{r.title}</h3>
                  <p className='text-muted-foreground text-sm leading-relaxed'>{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='py-16 bg-background'>
          <div className='container mx-auto px-4'><div className='max-w-4xl'>
            <div className='flex items-center gap-3 mb-6'><div className='h-px w-8 bg-accent' /><span className='text-accent font-semibold text-sm tracking-widest uppercase'>{isEn ? 'Purposes' : 'Finalidades'}</span></div>
            <h2 className='text-2xl md:text-3xl font-bold text-foreground mb-8'>{isEn ? 'How we use your data' : '¿Para qué usamos tus datos?'}</h2>
            <div className='overflow-x-auto rounded-2xl border border-border/40'>
              <table className='w-full text-sm'>
                <thead><tr className='bg-card/60 border-b border-border/40'>
                  <th className='text-left p-4 font-semibold text-foreground'>{isEn ? 'Purpose' : 'Finalidad'}</th>
                  <th className='text-left p-4 font-semibold text-foreground'>{isEn ? 'Legal basis' : 'Base jurídica'}</th>
                  <th className='text-left p-4 font-semibold text-foreground'>{isEn ? 'Retention' : 'Conservación'}</th>
                </tr></thead>
                <tbody>{PURPOSES.map((p, i) => (
                  <tr key={p.title} className={i % 2 === 0 ? 'bg-background' : 'bg-card/30'}>
                    <td className='p-4 text-foreground/80'>{p.title}</td>
                    <td className='p-4 text-muted-foreground'>{p.basis}</td>
                    <td className='p-4 text-muted-foreground'>{p.retention}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div></div>
        </section>

        <section className='py-20 bg-section-gradient'>
          <div className='container mx-auto px-4'><div className='max-w-2xl mx-auto text-center'>
            <div className='w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6'><Mail className='w-7 h-7 text-accent' /></div>
            <h2 className='text-2xl md:text-3xl font-bold text-foreground mb-4'>{isEn ? 'Any questions?' : '¿Tienes alguna pregunta?'}</h2>
            <p className='text-muted-foreground leading-relaxed mb-6'>
              {isEn
                ? 'To exercise your rights, withdraw your consent or resolve any questions about the processing of your data, contact our privacy team. We will respond within 30 days.'
                : 'Para ejercer tus derechos, retirar tu consentimiento o resolver cualquier duda sobre el tratamiento de tus datos, contacta con nuestro equipo de privacidad. Responderemos en un plazo máximo de 30 días.'}
            </p>
            <a href='mailto:privacy@finnova.eu' className='inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-accent/90 transition-colors'>
              <Mail className='w-4 h-4' />privacy@finnova.eu
            </a>
            <p className='text-xs text-muted-foreground/60 mt-6'>
              {isEn ? 'You also have the right to lodge a complaint with the Spanish Data Protection Agency (AEPD) at ' : 'También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD) en '}
              <a href='https://www.aepd.es' target='_blank' rel='noopener noreferrer' className='text-accent hover:underline'>www.aepd.es</a>
              {isEn ? ' if you believe the processing does not comply with the GDPR.' : ' si consideras que el tratamiento no es conforme al RGPD.'}
            </p>
          </div></div>
        </section>
      </main>
      <Footer lang={l} />
    </div>
  );
}
