import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { Mail, Building2, Scale, ShieldCheck, FileText, Globe } from 'lucide-react';
import type { Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === 'en';
  return {
    title: isEn ? 'Legal Notice | FINNOVAREGIO FONDATION' : 'Aviso Legal | FINNOVAREGIO FONDATION',
    description: isEn
      ? 'Legal notice and identification details of FINNOVAREGIO FONDATION, Tax ID BE 0824912447, non-profit European foundation.'
      : 'Aviso legal y datos identificativos de la FINNOVAREGIO FONDATION, CIF BE 0824912447, entidad sin ánimo de lucro.',
  };
}

export default async function AvisoLegalPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const l = lang as Lang;
  const isEn = l === 'en';
  const isFr = l === 'fr';
  const isIt = l === 'it';

  const t = {
    badge: isEn ? 'Legal Notice' : isFr ? 'Mentions Légales' : isIt ? 'Note Legali' : 'Aviso Legal',
    title: isEn ? 'Legal' : isFr ? 'Mentions' : isIt ? 'Note' : 'Aviso',
    titleGradient: isEn ? 'Notice' : isFr ? 'Légales' : isIt ? 'Legali' : 'Legal',
    subtitle: isEn
      ? 'In compliance with legal information obligations (Law 34/2002 LSSI-CE), this section details the identification and regulatory terms governing this website.'
      : isFr
      ? 'Conformément aux obligations d’information légale, cette section détaille les mentions d’identification et les conditions applicables à ce site web.'
      : isIt
      ? 'In conformità agli obblighi di informazione legale, questa sezione riporta i dati identificativi e i termini d’uso che regolano questo sito web.'
      : 'En cumplimiento de la normativa legal de servicios de la sociedad de la información (Ley 34/2002 LSSI-CE), se exponen a continuación los datos identificativos y las condiciones que rigen el presente sitio web.',
    updated: isEn ? 'Last updated: 2026' : isFr ? 'Dernière mise à jour: 2026' : isIt ? 'Ultimo aggiornamento: 2026' : 'Última actualización: 2026',
    controllerTitle: isEn ? 'Legal Entity Details' : isFr ? 'Identification de l’Entité' : isIt ? 'Dati Identificativi' : 'Datos Identificativos de la Entidad',
    fields: [
      { label: isEn ? 'Entity name' : isFr ? 'Dénomination' : isIt ? 'Denominazione' : 'Denominación social', value: 'FINNOVAREGIO FONDATION' },
      { label: isEn ? 'Tax ID / CIF' : isFr ? 'NIF / CIF' : isIt ? 'Codice Fiscale / CIF' : 'CIF / NIF', value: 'BE 0824912447' },
      { label: isEn ? 'Legal form' : isFr ? 'Statut juridique' : isIt ? 'Natura giuridica' : 'Naturaleza jurídica', value: isEn ? 'Non-profit European Foundation' : isFr ? 'Fondation européenne à but non lucratif' : isIt ? 'Fondazione europea senza scopo di lucro' : 'Fundación europea sin ánimo de lucro' },
      { label: isEn ? 'Registered office' : isFr ? 'Siège social' : isIt ? 'Sede legale' : 'Domicilio social / fiscal', value: 'Avenue des Arts 56, 1000 Bruxelles, Belgique' },
      { label: isEn ? 'EU Transparency Register' : isFr ? 'Registre de Transparence UE' : isIt ? 'Registro Trasparenza UE' : 'Registro de Transparencia de la UE', value: 'Nº 939832452850-03' },
      { label: isEn ? 'Contact email' : isFr ? 'Courriel de contact' : isIt ? 'Email di contatto' : 'Correo electrónico', value: 'info@finnova.eu' },
      { label: isEn ? 'Official website' : isFr ? 'Site officiel' : isIt ? 'Sito ufficiale' : 'Sitio web oficial', value: 'https://finnova.eu' },
    ],
  };

  const SECTIONS = [
    {
      icon: Building2,
      title: isEn ? '1. Purpose & Activity' : isFr ? '1. Objet et Activité' : isIt ? '1. Finalità e Attività' : '1. Objeto y Actividad Fundacional',
      content: isEn
        ? 'FINNOVAREGIO FONDATION is a non-profit European foundation dedicated to fostering innovation, entrepreneurship, sustainability, and international cooperation across European Union programs (including Horizon Europe, LIFE, Interreg, Erasmus+, and NextGenerationEU). This website serves an informational, institutional, and dissemination purpose for projects and funding opportunities.'
        : isFr
        ? 'La Fondation Finnova est une fondation européenne à but non lucratif dédiée à la promotion de l’innovation, de l’entrepreneuriat, du développement durable et de la coopération européenne (notamment à travers Horizon Europe, LIFE, Interreg, Erasmus+ et NextGenerationEU).'
        : isIt
        ? 'La Fondazione Finnova è una fondazione europea senza scopo di lucro dedicata alla promozione dell’innovazione, dell’imprenditorialità, della sostenibilità e della cooperazione nei programmi dell’Unione Europea (tra cui Horizon Europe, LIFE, Interreg, Erasmus+ e NextGenerationEU).'
        : 'FINNOVAREGIO FONDATION es una entidad privada sin ánimo de lucro cuyo fin es promover la innovación, el emprendimiento, la sostenibilidad territorial y la cooperación internacional a través de los programas de la Unión Europea (Horizon Europe, LIFE, Interreg, Erasmus+ y NextGenerationEU). Este portal tiene carácter institucional e informativo para la difusión de proyectos e iniciativas europeas.',
    },
    {
      icon: Scale,
      title: isEn ? '2. Terms of Use' : isFr ? '2. Conditions d’Utilisation' : isIt ? '2. Condizioni d’Uso' : '2. Condiciones de Uso',
      content: isEn
        ? 'Access to this website is free of charge. Users agree to make appropriate, diligent, and lawful use of the site and its contents in accordance with applicable laws, good faith, and public order.'
        : isFr
        ? 'L’accès à ce site web est gratuit. L’utilisateur s’engage à faire un usage approprié, licite et de bonne foi des contenus et services proposés.'
        : isIt
        ? 'L’accesso al sito web è gratuito. L’utente si impegna a fare un uso corretto, lecito e in buona fede dei contenuti e delle informazioni fornite.'
        : 'El acceso a este portal web es gratuito. El usuario se compromete a realizar un uso diligente, responsable y lícito de todos los contenidos, absteniéndose de conductas lesivas para los derechos de FINNOVAREGIO FONDATION o de terceros.',
    },
    {
      icon: ShieldCheck,
      title: isEn ? '3. Intellectual Property' : isFr ? '3. Propriété Intellectuelle' : isIt ? '3. Proprietà Intellettuale' : '3. Propiedad Intelectual e Industrial',
      content: isEn
        ? 'All trademarks, logos, texts, photographs, and design elements contained in this website belong to FINNOVAREGIO FONDATION or are used with proper authorization or European Commission attribution guidelines. Total or partial reproduction without prior authorization is strictly prohibited.'
        : isFr
        ? 'Tous les éléments composant ce site (textes, images, logos, architecture) sont la propriété de la Fondation Finnova ou font l’objet d’une licence d’exploitation reconnue.'
        : isIt
        ? 'Tutti i marchi, loghi, testi, immagini e codici presenti su questo sito sono di proprietà della Fondazione Finnova o utilizzati con idonea autorizzazione.'
        : 'Todos los contenidos del sitio web (marcas, logotipos, textos, material audiovisual, diseño gráfico y código fuente) son titularidad de la FINNOVAREGIO FONDATION o de terceros legitimados. Los logotipos de la Unión Europea y programas comunitarios se utilizan de conformidad con sus correspondientes directrices de difusión.',
    },
    {
      icon: Globe,
      title: isEn ? '4. External Links & Liability' : isFr ? '4. Liens Externes et Responsabilité' : isIt ? '4. Link Esterni e Responsabilità' : '4. Enlaces Externos y Responsabilidad',
      content: isEn
        ? 'FINNOVAREGIO FONDATION accepts no liability for contents of third-party external links or technical interruptions beyond its control. Links to third-party sites are provided exclusively for informational convenience.'
        : isFr
        ? 'La Fondation Finnova décline toute responsabilité quant aux contenus des liens hypertextes externes vers des sites tiers.'
        : isIt
        ? 'La Fondazione Finnova non assume alcuna responsabilità per i contenuti dei siti web esterni accessibili tramite link.'
        : 'FINNOVAREGIO FONDATION no asume responsabilidad alguna derivada de los contenidos accesibles a través de enlaces externos de terceros, que se facilitan exclusivamente con fines divulgativos o informativos.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar lang={l} />
      <main>
        <section className="pt-32 pb-16 bg-section-gradient relative overflow-hidden">
          <div className="container mx-auto px-4 relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.badge}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 max-w-3xl">
              {t.title} <span className="text-gradient">{t.titleGradient}</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              {t.subtitle}
            </p>
            <p className="text-sm text-muted-foreground/60 mt-4">{t.updated}</p>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-accent" />
                <span className="text-accent font-semibold text-sm tracking-widest uppercase">{t.controllerTitle}</span>
              </div>
              <div className="bg-card border border-border/40 rounded-2xl p-8 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-6">
                  {t.fields.map((item) => (
                    <div key={item.label}>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-semibold">{item.label}</p>
                      <p className="text-foreground font-medium">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-section-gradient">
          <div className="container mx-auto px-4">
            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              {SECTIONS.map((sec) => (
                <div key={sec.title} className="bg-card border border-border/40 rounded-2xl p-6">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <sec.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-bold text-foreground mb-3 text-lg">{sec.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{sec.content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <Mail className="w-7 h-7 text-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                {isEn ? 'Legal & Privacy Contact' : isFr ? 'Contact Légal & Confidentialité' : isIt ? 'Contatto Legale & Privacy' : 'Contacto Legal y de Privacidad'}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {isEn
                  ? 'For any legal queries, notices, or official communications, please reach out to our legal department.'
                  : 'Para cualquier consulta legal, notificación institucional o aclaración referente a la actividad de la FINNOVAREGIO FONDATION:'}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="mailto:info@finnova.eu" className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-xl font-semibold hover:bg-accent/90 transition-colors">
                  <Mail className="w-4 h-4" /> info@finnova.eu
                </a>
                <a href={`/${l}/privacidad`} className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-xl font-semibold hover:bg-muted transition-colors">
                  <FileText className="w-4 h-4" /> {isEn ? 'Privacy Policy' : 'Política de Privacidad'}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={l} />
    </div>
  );
}
