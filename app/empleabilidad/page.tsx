import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Empleabilidad · Programa Talento Joven | Fundación Finnova",
  description: "Ayuda del Programa Talento Joven para la contratación en Finnova de un joven participante de Garantía Juvenil, con el apoyo del FSE+.",
};

export default function Empleabilidad() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar lang="es" />
      <main className="pt-20">
        <article className="container mx-auto max-w-6xl px-5 py-12 md:py-20">
          <a className="text-sm underline underline-offset-4" href="/es/servicios/empleabilidad">Portal de empleabilidad</a>
          <h1 className="mt-6 mb-10 text-4xl font-bold text-foreground md:text-5xl">Empleabilidad</h1>
          <section aria-labelledby="talento-joven" className="grid items-start gap-8 border-t border-border pt-9 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 id="talento-joven" className="mb-5 text-3xl font-bold">Programa Talento Joven</h2>
              <p className="mb-4 leading-relaxed">El Programa Talento Joven tiene por objeto apoyar a jóvenes beneficiarios de Garantía Juvenil en la búsqueda de empleo. El Programa Talento Joven se ejecuta con el apoyo del FSE+ al amparo del Programa de Empleo Juvenil 2021-2027.</p>
              <p className="mb-6 leading-relaxed">La FUNDACIÓN DELEGACIÓN FUNDACIÓN FINNOVA ha resultado beneficiaria de una ayuda económica financiada por la Unión Europea por la contratación de un joven que ha participado en dicho Programa.</p>
              <div className="mb-8 flex items-center gap-3">
                <Image src="/assets/empleabilidad/bandera-ue.svg" alt="Emblema de la Unión Europea" width={72} height={48} unoptimized />
                <strong>Cofinanciado por la Unión Europea</strong>
              </div>
              <a className="font-semibold underline underline-offset-4" href="https://www.camaravalencia.com/empleo/garantia-juvenil/empresas">El programa en Cámara Valencia</a>
            </div>
            <figure className="rounded-2xl border border-border bg-white p-3 md:p-5">
              <a href="/assets/empleabilidad/empleo-juvenil.png" aria-label="Abrir el cartel Empresa comprometida con el empleo juvenil a tamaño completo">
                <Image src="/assets/empleabilidad/empleo-juvenil.png" alt="Empresa comprometida con el empleo juvenil. Cartel del Programa Talento Joven con las entidades participantes." width={1316} height={775} className="h-auto w-full" priority unoptimized />
              </a>
            </figure>
          </section>
        </article>
      </main>
      <Footer lang="es" />
    </div>
  );
}
