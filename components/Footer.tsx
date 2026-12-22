import Image from "next/image";
import { Linkedin, Youtube, Instagram, Facebook, ShieldCheck } from "lucide-react";
import { getDict, type Lang } from "@/lib/i18n";

// Icono del logo X (Twitter) — no está en lucide-react, SVG inline
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer({ lang = 'es' }: { lang?: Lang }) {
  const dict = getDict(lang);
  const t = dict.footer;
  const s = dict.servicios;
  const p = dict.programas;

  const resolveLink = (href: string) => {
    if (href.startsWith('http')) return href;
    if (href.startsWith(`/${lang}`)) return href;
    return `/${lang}${href.startsWith('/') ? '' : '/'}${href}`;
  };

  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1 flex flex-col justify-between">
            <div>
              <Image src="/assets/finnova-logo.png" alt="Fundación Finnova" width={120} height={40} className="h-10 w-auto mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{t.tagline}</p>
            </div>
            <div className="rounded-xl border border-border/70 bg-muted/40 p-3.5 space-y-1.5 mt-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>Fundación Finnova</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">{t.foundationLegal}</p>
              <div className="pt-1">
                <a href={`/${lang}/aviso-legal`} className="text-[11px] text-accent hover:underline font-medium inline-flex items-center gap-1">
                  {t.legalNotice} &rarr;
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-foreground mb-4">{t.services}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {s.map((item) => (
                <li key={item.href}><a href={resolveLink(item.href)} className="hover:text-accent transition-colors">{item.label}</a></li>
              ))}
              <li><a href={`/${lang}/contractor-profile`} className="hover:text-accent transition-colors">{lang === 'en' ? 'Contractor Profile' : 'Perfil del Contratante'}</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-10">
              <div>
                <h4 className="text-sm font-bold text-foreground mb-4">{t.euprogrammes}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {p.map((item) => (
                    <li key={item.href}><a href={resolveLink(item.href)} className="hover:text-accent transition-colors">{item.label}</a></li>
                  ))}
                  <li><a href={`/${lang}/noticias`} className="hover:text-accent transition-colors">{lang === 'en' ? 'News' : 'Noticias'}</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold text-foreground mb-4">{t.contact}</h4>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p>{t.location1}</p>
                  <p>{t.location2}</p>
                </div>
                <div className="flex gap-3 mt-4">
                  {[
                    { icon: Linkedin, href: "https://be.linkedin.com/company/finnovaregio", label: "LinkedIn" },
                    { icon: XIcon, href: "https://x.com/FinnovaEU", label: "X (Twitter)" },
                    { icon: Instagram, href: "https://www.instagram.com/finnova_eu/", label: "Instagram" },
                    { icon: Facebook, href: "https://www.facebook.com/FinnovaEU/", label: "Facebook" },
                    { icon: Youtube, href: "https://www.youtube.com/channel/UCofL2UKVFOJKTcPE5-q4ySA", label: "YouTube" },
                  ].map(({ icon: Icon, href, label }) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                      className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all">
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a href="https://transparency-register.europa.eu/search-register-or-update/organisation-detail_es?id=939832452850-03" target="_blank" rel="noopener noreferrer"
              className="group flex items-center gap-4 px-5 py-4 rounded-xl border border-border bg-muted/30 hover:bg-muted/60 hover:border-[#003399]/25 transition-all duration-300 mt-auto">
              <Image src="/assets/eu-circle.svg" alt="EU" width={42} height={42} unoptimized className="shrink-0" />
              <div className="flex-1">
                <p className="text-[10px] font-semibold text-foreground/55 uppercase tracking-widest leading-none mb-1.5">{t.transparency}</p>
                <p className="text-[11px] text-muted-foreground font-mono">REG Nº&nbsp;939832452850-03</p>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground/30 group-hover:text-muted-foreground/60 transition-colors shrink-0">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} FINNOVAREGIO FONDATION · Avenue des Arts 56, 1000 Bruxelles (Belgique) · {t.bottom1}</p>
          <p className="text-xs text-muted-foreground">{t.bottom2}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href={`/${lang}/aviso-legal`} className="text-xs text-muted-foreground hover:text-accent transition-colors font-medium">{t.legalNotice}</a>
            <a href={`/${lang}/privacidad`} className="text-xs text-muted-foreground hover:text-accent transition-colors">{t.privacy}</a>
            <a href={`/${lang}/cookies`} className="text-xs text-muted-foreground hover:text-accent transition-colors">{t.cookies}</a>
            <a href={`/${lang}/proteccion-datos`} className="text-xs text-muted-foreground hover:text-accent transition-colors">{t.dataProtection}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
