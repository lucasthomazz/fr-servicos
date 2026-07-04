"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { company } from "@/lib/data/company";
import { waLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/ui/brand-icon";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  useEffect(() => {
    const footer = document.querySelector("#footer");
    const onScroll = () => {
      setShowTop(window.scrollY > 600);
      if (footer) {
        const rect = footer.getBoundingClientRect();
        setFooterVisible(rect.top < window.innerHeight && rect.bottom > 0);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div aria-hidden={footerVisible} inert={footerVisible} className={cn("fixed bottom-4 right-4 z-40 flex flex-col items-center gap-3 transition-all duration-300 sm:bottom-5 sm:right-5", footerVisible && "pointer-events-none translate-y-3 opacity-0")}>
      {showTop && <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="grid size-11 place-items-center rounded-full border border-white/70 bg-white/70 text-primary-dark shadow-soft backdrop-blur-xl transition hover:-translate-y-1" aria-label="Voltar ao topo"><ArrowUp size={18} /></button>}
      <a href={waLink(company.genericWhatsapp)} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_click", { origin: "floating_button" })} className="grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_rgba(37,211,102,.35)] transition hover:-translate-y-1 hover:scale-105" aria-label="Solicitar orçamento pelo WhatsApp"><WhatsAppIcon className="size-7" /></a>
    </div>
  );
}
