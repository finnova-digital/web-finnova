import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import { Shield, Eye, Lock, UserCheck, FileText, Mail, AlertCircle, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidad | Finnova Foundation",
  description:
    "Consulta nuestra política de privacidad y protección de datos. FINNOVAREGIO FONDATION se compromete con la transparencia y el cumplimiento del RGPD.",
};

const RIGHTS = [
  {
    icon: Eye,
    title: "Acceso",
    desc: "Tienes derecho a obtener confirmación sobre si estamos tratando tus datos personales y a acceder a ellos.",
  },
  {
    icon: FileText,
    title: "Rectificación",
    desc: "Puedes solicitar la corrección de datos inexactos o incompletos que tengamos sobre ti.",
  },
  {
    icon: AlertCircle,
    title: "Supresión",
    desc: "Puedes solicitar la eliminación de tus datos cuando ya no sean necesarios para los fines para los que fueron recogidos.",
  },
  {
    icon: Lock,
    title: "Limitación",
    desc: "Puedes solicitar que limitemos el tratamiento de tus datos en determinadas circunstancias.",
  },
  {
    icon: UserCheck,
    title: "Portabilidad",
    desc: "Tienes derecho a recibir tus datos en un formato estructurado y de uso común para transmitirlos a otro responsable.",
  },
  {
    icon: Shield,
    title: "Oposición",
    desc: "Puedes oponerte al tratamiento de tus datos cuando éste se base en nuestro interés legítimo.",
  },
];

const PURPOSES = [
  {
    title: "Gestión de consultas y solicitudes",
    basis: "Consentimiento del interesado",
    retention: "Hasta 1 año desde la última comunicación",
  },
  {
    title: "Envío de comunicaciones informativas y alertas",
    basis: "Consentimiento del interesado",
    retention: "Hasta que se retire el consentimiento",
  },
  {
    title: "Prestación de servicios contratados",
    basis: "Ejecución de un contrato",
    retention: "Durante la relación contractual y 5 años adicionales",
  },
  {
    title: "Gestión de candidaturas y becas",
    basis: "Consentimiento del interesado",
    retention: "Hasta 1 año si no hay relación, 5 años si la hay",
  },
  {
    title: "Cumplimiento de obligaciones legales",
    basis: "Obligación legal",
    retention: "Según la normativa aplicable en cada caso",
  },
];

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>

        {/* ── Hero ── */}
        <section className="pt-32 pb-16 bg-section-gradient relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 right-1/4 w-80 h-80 bg-accent/6 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-finnova-mid/5 rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                Legal
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 max-w-3xl">
              Política de{" "}
              <span className="text-gradient">Privacidad</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              En FINNOVAREGIO FONDATION nos comprometemos con la protección de tus datos personales
              y el cumplimiento del Reglamento General de Protección de Datos (RGPD).
            </p>
            <p className="text-sm text-muted-foreground/60 mt-4">
              Última actualización: mayo de 2025
            </p>
          </div>
        </section>

        {/* ── Responsable del tratamiento ── */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-accent" />
                <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                  Responsable del tratamiento
                </span>
              </div>
              <div className="bg-card border border-border/40 rounded-2xl p-8">
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { label: "Denominación social", value: "FINNOVAREGIO FONDATION" },
                    { label: "CIF", value: "BE 0824912447" },
                    { label: "Domicilio fiscal", value: "Avenue des Arts 56, 1000 Bruxelles, Belgique" },
                    { label: "Contacto de privacidad", value: "privacy@finnova.eu" },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-foreground font-medium">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Qué datos recogemos ── */}
        <section className="py-16 bg-section-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-accent" />
                <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                  Datos que tratamos
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                ¿Qué información recopilamos?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Únicamente tratamos los datos que tú mismo nos proporcionas de forma activa
                (a través de formularios de contacto, solicitudes de información, candidaturas o
                contratación de servicios) o los generados durante la navegación en nuestra web
                mediante cookies técnicas necesarias para su funcionamiento.
              </p>
              <ul className="grid sm:grid-cols-2 gap-3">
                {[
                  "Nombre y apellidos",
                  "Dirección de correo electrónico",
                  "Número de teléfono (si se facilita)",
                  "Organización o empresa",
                  "Datos de navegación (cookies técnicas)",
                  "Cualquier información incluida en comunicaciones",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Finalidades y base jurídica ── */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-accent" />
                <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                  Finalidades
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
                ¿Para qué usamos tus datos?
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-border/40">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-card/60 border-b border-border/40">
                      <th className="text-left p-4 font-semibold text-foreground">Finalidad</th>
                      <th className="text-left p-4 font-semibold text-foreground">Base jurídica</th>
                      <th className="text-left p-4 font-semibold text-foreground">Conservación</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PURPOSES.map((p, i) => (
                      <tr key={p.title} className={i % 2 === 0 ? "bg-background" : "bg-card/30"}>
                        <td className="p-4 text-foreground/80">{p.title}</td>
                        <td className="p-4 text-muted-foreground">{p.basis}</td>
                        <td className="p-4 text-muted-foreground">{p.retention}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ── Tus derechos ── */}
        <section className="py-20 bg-section-gradient">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-px w-12 bg-accent" />
                <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                  Tus derechos
                </span>
                <div className="h-px w-12 bg-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Control total sobre tus datos
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                El RGPD te otorga los siguientes derechos sobre el tratamiento de tu información personal.
                Puedes ejercerlos en cualquier momento contactando con nosotros.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {RIGHTS.map((r) => (
                <div
                  key={r.title}
                  className="bg-card border border-border/40 rounded-2xl p-6 hover:shadow-card-hover transition-shadow duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <r.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{r.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Transferencias y terceros ── */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-accent" />
                <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                  Transferencias y terceros
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                ¿Compartimos tus datos?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                FINNOVAREGIO FONDATION no vende ni cede tus datos personales a terceros con fines
                comerciales. Únicamente podremos compartir información con:
              </p>
              <ul className="space-y-3">
                {[
                  "Entidades públicas o autoridades competentes cuando exista una obligación legal.",
                  "Proveedores de servicios tecnológicos que actúan como encargados del tratamiento bajo contrato y con las mismas garantías de seguridad.",
                  "Socios o co-beneficiarios de proyectos europeos cuando sea estrictamente necesario para la ejecución del proyecto contratado.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                No realizamos transferencias internacionales de datos fuera del Espacio Económico Europeo
                salvo que estén amparadas por las garantías adecuadas previstas en el RGPD.
              </p>
            </div>
          </div>
        </section>

        {/* ── Contacto ── */}
        <section className="py-20 bg-section-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <Mail className="w-7 h-7 text-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                ¿Tienes alguna pregunta?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Para ejercer tus derechos, retirar tu consentimiento o resolver cualquier duda
                sobre el tratamiento de tus datos, contacta con nuestro equipo de privacidad.
                Responderemos en un plazo máximo de 30 días.
              </p>
              <a
                href="mailto:privacy@finnova.eu"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-accent/90 transition-colors"
              >
                <Mail className="w-4 h-4" />
                privacy@finnova.eu
              </a>
              <p className="text-xs text-muted-foreground/60 mt-6">
                También tienes derecho a presentar una reclamación ante la Agencia Española
                de Protección de Datos (AEPD) en{" "}
                <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                  www.aepd.es
                </a>{" "}
                si consideras que el tratamiento no es conforme al RGPD.
              </p>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
