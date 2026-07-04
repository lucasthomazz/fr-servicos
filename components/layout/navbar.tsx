"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { m } from "framer-motion";
import { Logo } from "@/components/ui/logo";
import { navigation, company } from "@/lib/data/company";
import { waLink } from "@/lib/whatsapp";
import { TrackedButtonLink } from "@/components/ui/tracked-link";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/brand-icon";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 16);
        const current = navigation
          .map((item) => ({ item, top: document.querySelector(item.href)?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY }))
          .filter(({ top }) => top <= 140)
          .sort((a, b) => b.top - a.top)[0];
        setActiveSection(current?.item.href ?? "#home");
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 py-2.5 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out sm:py-3", scrolled ? "border-b border-slate-200/70 bg-white/[.88] shadow-[0_8px_30px_rgba(5,43,99,.07)] backdrop-blur-xl" : "bg-transparent")}>
      <div className="container-site flex min-h-11 items-center justify-between gap-3 sm:gap-5">
        <Logo light={!scrolled} />
        <nav className={cn("hidden items-center gap-1 rounded-2xl border p-1 transition-all duration-500 xl:flex", scrolled ? "border-slate-200/80 bg-slate-100/70" : "border-white/10 bg-white/[.05] backdrop-blur-sm")} aria-label="Navegação principal">
          {navigation.map((item) => {
            const active = activeSection === item.href;
            return (
              <a key={item.href} href={item.href} aria-current={active ? "location" : undefined} className={cn("relative isolate overflow-hidden rounded-xl px-3 py-2 text-[.68rem] font-semibold uppercase tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20", scrolled ? active ? "text-primary" : "text-slate-600 hover:bg-white/70 hover:text-primary" : active ? "text-white" : "text-white/65 hover:bg-white/[.06] hover:text-white")}>
                {active && <m.span layoutId="desktop-nav-active" className={cn("absolute inset-0 -z-10 rounded-xl", scrolled ? "border border-slate-200/70 bg-white shadow-sm" : "border border-white/10 bg-white/[.12]")} transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{item.label}</span>
              </a>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <TrackedButtonLink href="#orcamento" event="quote_cta_click" origin="navbar" variant={scrolled ? "outline" : "secondary"} className="min-h-11 px-4 text-xs">Solicitar orçamento <ArrowRight size={15} /></TrackedButtonLink>
          <TrackedButtonLink href={waLink(company.genericWhatsapp)} event="whatsapp_click" origin="navbar" external variant="whatsapp" className={cn("size-11 min-h-11 rounded-full p-0", scrolled && "border-whatsapp bg-whatsapp text-white")} ariaLabel="Falar com a FR Serviços no WhatsApp"><WhatsAppIcon className="size-5" /></TrackedButtonLink>
        </div>
        <button ref={menuButtonRef} className={cn("relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 lg:hidden", scrolled || open ? "border-slate-200 bg-white text-primary-dark shadow-sm" : "border-white/25 bg-primary-dark/20 text-white backdrop-blur")} onClick={() => setOpen((current) => !current)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-navigation">
          <Menu size={21} className={cn("absolute transition-all duration-300", open ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100")} />
          <X size={21} className={cn("absolute transition-all duration-300", open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0")} />
        </button>
      </div>
      <div aria-hidden={!open} className={cn("fixed inset-0 -z-10 bg-primary-dark/35 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden", open ? "opacity-100" : "pointer-events-none opacity-0")} onClick={closeMenu} />
      <div id="mobile-navigation" aria-hidden={!open} inert={!open} className={cn("container-site absolute inset-x-0 top-full origin-top transition-all duration-300 ease-out lg:hidden", open ? "translate-y-0 scale-y-100 opacity-100" : "pointer-events-none -translate-y-3 scale-y-95 opacity-0")}>
        <aside role="dialog" aria-modal="true" aria-label="Menu mobile" className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-slate-200/80 bg-white p-3 shadow-[0_24px_70px_rgba(2,23,54,.24)] sm:ml-auto sm:max-w-md sm:p-4">
          <nav className="grid grid-cols-2 gap-1" aria-label="Navegação mobile">
            {navigation.map((item) => <a key={item.href} href={item.href} onClick={closeMenu} aria-current={activeSection === item.href ? "location" : undefined} className={cn("rounded-xl px-3 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15", activeSection === item.href ? "bg-primary/[.08] text-primary" : "text-primary-dark hover:bg-slate-100")}>{item.label}</a>)}
          </nav>
          <div className="mt-3 grid grid-cols-[1fr_auto] gap-2 border-t border-slate-100 pt-3">
            <TrackedButtonLink href="#orcamento" event="quote_cta_click" origin="menu_mobile" onClick={closeMenu} className="min-h-11 px-3 text-xs"><ArrowRight size={15} /> Solicitar orçamento</TrackedButtonLink>
            <TrackedButtonLink href={waLink(company.genericWhatsapp)} event="whatsapp_click" origin="menu_mobile" external className="size-11 min-h-11 rounded-xl border-0 bg-whatsapp p-0 text-white" variant="whatsapp" ariaLabel="Falar no WhatsApp"><WhatsAppIcon className="size-5" /></TrackedButtonLink>
          </div>
          <a href={`tel:${company.phone.replace(/\D/g, "")}`} className="mt-2 flex min-h-10 items-center justify-center gap-2 rounded-xl text-xs font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-primary"><Phone size={14} /> {company.phone}</a>
        </aside>
      </div>
    </header>
  );
}
