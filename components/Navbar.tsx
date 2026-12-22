"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { getDict, type Lang } from "@/lib/i18n";

function resolveHref(href: string, isHome: boolean) {
  if (isHome) return href.startsWith("/#") ? href.replace("/#", "#") : href;
  return href;
}

export default function Navbar({ lang = 'es' }: { lang?: Lang }) {
  const t = getDict(lang);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;
  const isScrolled = isHome ? scrolled : true;

  const NAV_ITEMS = [
    { label: t.nav.home,         href: `/${lang}` },
    { label: t.nav.about,        href: `/${lang}/#about` },
    { label: t.nav.services,     href: "#", dropdown: "servicios" },
    { label: t.nav.programmes,   href: "#", dropdown: "programas" },
    { label: t.nav.projects,     href: `/${lang}/#proyectos` },
    { label: t.nav.team,         href: `/${lang}/equipo` },
    { label: t.nav.news,         href: `/${lang}/noticias` },
    { label: t.nav.contact,      href: `/${lang}/#contacto` },
  ];

  useEffect(() => {
    if (!isHome) return;
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setActiveDropdown(null);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isServicioActive = pathname.includes("/servicios");
  const isProgramaActive = pathname.includes("/programas");

  function toggleDropdown(key: string) {
    setActiveDropdown(activeDropdown === key ? null : key);
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-card/95 backdrop-blur-lg border-b border-border/50 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-20 px-4">
        <a href={`/${lang}`} className="flex items-center gap-2">
          <Image
            src="/assets/finnova-logo.png"
            alt="Finnova Foundation"
            width={120} height={40}
            className={`h-10 w-auto transition-all duration-300 ${isScrolled ? "" : "brightness-0 invert"}`}
          />
        </a>

        {/* Desktop */}
        <ul className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            if (item.dropdown === "servicios") {
              return (
                <li key="servicios" className="relative">
                  <button onClick={() => toggleDropdown("servicios")}
                    className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                      isServicioActive ? "text-primary" : isScrolled ? "text-foreground/70 hover:text-primary" : "text-primary-foreground/80 hover:text-primary-foreground"
                    }`}>
                    {item.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "servicios" ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {activeDropdown === "servicios" && (
                      <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.97 }} transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-52 bg-card border border-border rounded-xl shadow-card-hover overflow-hidden">
                        {t.servicios.map((s) => (
                          <a key={s.href} href={s.href} onClick={() => setActiveDropdown(null)}
                            className={`block px-4 py-2.5 hover:bg-muted transition-colors text-sm font-medium ${pathname === s.href ? "text-primary bg-muted" : "text-foreground hover:text-primary"}`}>
                            {s.label}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }
            if (item.dropdown === "programas") {
              return (
                <li key="programas" className="relative">
                  <button onClick={() => toggleDropdown("programas")}
                    className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                      isProgramaActive ? "text-primary" : isScrolled ? "text-foreground/70 hover:text-primary" : "text-primary-foreground/80 hover:text-primary-foreground"
                    }`}>
                    {item.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "programas" ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {activeDropdown === "programas" && (
                      <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.97 }} transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-56 bg-card border border-border rounded-xl shadow-card-hover overflow-hidden">
                        {t.programas.map((p) => (
                          <a key={p.href} href={p.href} onClick={() => setActiveDropdown(null)}
                            className={`block px-4 py-3 hover:bg-muted transition-colors group ${pathname === p.href ? "bg-muted" : ""}`}>
                            <p className={`text-sm font-semibold group-hover:text-primary transition-colors ${pathname === p.href ? "text-primary" : "text-foreground"}`}>{p.label}</p>
                            <p className="text-xs text-muted-foreground">{p.desc}</p>
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }
            const href = resolveHref(item.href, isHome);
            const isActive = !item.href.includes("#") && pathname === item.href;
            return (
              <li key={item.href}>
                <a href={href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive ? "text-primary" : isScrolled ? "text-foreground/70 hover:text-primary" : "text-primary-foreground/80 hover:text-primary-foreground"
                  }`}>
                  {item.label}
                </a>
              </li>
            );
          })}

          {/* Language switcher */}
          <li className="relative group">
            <button
              className={`flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg border transition-all duration-200 ${
                isScrolled ? "border-border text-foreground/70 hover:text-primary hover:border-accent" : "border-primary-foreground/20 text-primary-foreground/70 hover:text-primary-foreground hover:border-primary-foreground/50"
              }`}>
              <Globe className="w-3.5 h-3.5" />
              {lang.toUpperCase()}
            </button>
            <div className="absolute right-0 top-full mt-2 w-28 bg-card border border-border rounded-xl shadow-card-hover overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
              {(['es', 'en', 'fr', 'it'] as const).map((l) => (
                <a key={l} href={pathname.replace(`/${lang}`, `/${l}`) || `/${l}`}
                  className={`block px-4 py-2 text-xs font-semibold hover:bg-muted transition-colors ${lang === l ? "text-primary bg-muted/50" : "text-foreground"}`}>
                  {l === 'es' && 'Español'}
                  {l === 'en' && 'English'}
                  {l === 'fr' && 'Français'}
                  {l === 'it' && 'Italiano'}
                </a>
              ))}
            </div>
          </li>

          <li>
            <Button variant="hero" size="sm" asChild>
              <a href={`/${lang}/#contacto`}>{t.nav.cta}</a>
            </Button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 ${isScrolled ? "text-foreground" : "text-primary-foreground"}`}
          aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card border-b border-border overflow-hidden">
            <ul className="flex flex-col px-4 py-4 gap-1">
              {NAV_ITEMS.map((item) => {
                if (item.dropdown === "servicios") {
                  return (
                    <li key="servicios-mobile">
                      <button onClick={() => setMobileExpanded(mobileExpanded === "servicios" ? null : "servicios")}
                        className="flex items-center justify-between w-full text-sm font-medium text-foreground/70 hover:text-primary py-3 px-2 rounded-md hover:bg-muted transition-colors">
                        {item.label}
                        <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === "servicios" ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === "servicios" && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden pl-4">
                            {t.servicios.map((s) => (
                              <a key={s.href} href={s.href} onClick={() => { setOpen(false); setMobileExpanded(null); }}
                                className="block text-sm text-foreground/60 hover:text-primary py-2 px-2 rounded-md hover:bg-muted transition-colors">{s.label}</a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                }
                if (item.dropdown === "programas") {
                  return (
                    <li key="programas-mobile">
                      <button onClick={() => setMobileExpanded(mobileExpanded === "programas" ? null : "programas")}
                        className="flex items-center justify-between w-full text-sm font-medium text-foreground/70 hover:text-primary py-3 px-2 rounded-md hover:bg-muted transition-colors">
                        {item.label}
                        <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === "programas" ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === "programas" && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden pl-4">
                            {t.programas.map((p) => (
                              <a key={p.href} href={p.href} onClick={() => { setOpen(false); setMobileExpanded(null); }}
                                className="block text-sm text-foreground/60 hover:text-primary py-2 px-2 rounded-md hover:bg-muted transition-colors">{p.label}</a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                }
                const href = resolveHref(item.href, isHome);
                return (
                  <li key={item.href}>
                    <a href={href} onClick={() => setOpen(false)}
                      className="block text-sm font-medium text-foreground/70 hover:text-primary py-3 px-2 rounded-md hover:bg-muted transition-colors">{item.label}</a>
                  </li>
                );
              })}
              <li className="pt-2 border-t border-border mt-1 flex flex-col gap-1.5">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider px-2 mb-0.5">
                  {lang === 'es' && 'Idioma'}
                  {lang === 'en' && 'Language'}
                  {lang === 'fr' && 'Langue'}
                  {lang === 'it' && 'Lingua'}
                </span>
                <div className="flex flex-wrap gap-2 px-2">
                  {(['es', 'en', 'fr', 'it'] as const).map((l) => (
                    <a key={l} href={pathname.replace(`/${lang}`, `/${l}`) || `/${l}`} onClick={() => setOpen(false)}
                      className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-all duration-200 ${
                        lang === l ? "border-accent bg-accent/5 text-primary" : "border-border text-foreground/75 hover:text-primary"
                      }`}>
                      {l.toUpperCase()}
                    </a>
                  ))}
                </div>
              </li>
              <li className="pt-2">
                <Button variant="hero" size="sm" className="w-full" asChild>
                  <a href={`/${lang}/#contacto`} onClick={() => setOpen(false)}>{t.nav.cta}</a>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
