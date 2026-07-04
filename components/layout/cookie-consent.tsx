"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const consentKey = "fr-cookie-consent";

function loadAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id || document.querySelector(`script[data-ga-id="${id}"]`)) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) { window.dataLayer?.push(args); };
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  script.dataset.gaId = id;
  document.head.appendChild(script);
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const consent = localStorage.getItem(consentKey);
    if (consent === "accepted") loadAnalytics();
    if (!consent) setVisible(true);
  }, []);
  if (!visible) return null;
  return (
    <section className="fixed inset-x-2 bottom-2 z-[60] mx-auto max-w-4xl rounded-2xl border border-white/10 bg-primary-dark p-3 text-white shadow-2xl sm:inset-x-4 sm:bottom-4 sm:p-5 md:flex md:items-center md:gap-6" aria-label="Preferências de cookies">
      <div className="flex-1"><h2 className="font-heading text-sm font-semibold sm:text-base">Sua privacidade importa</h2><p className="mt-1 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">Usamos cookies opcionais de medição somente com seu consentimento. Você pode continuar sem aceitar. <Link href="/privacidade" className="underline underline-offset-4">Saiba mais</Link>.</p></div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 md:mt-0 md:flex"><Button variant="secondary" className="!min-h-10 px-4 text-xs sm:text-sm" onClick={() => { localStorage.setItem(consentKey, "rejected"); setVisible(false); }}>Recusar</Button><Button className="!min-h-10 px-4 text-xs sm:text-sm" onClick={() => { localStorage.setItem(consentKey, "accepted"); loadAnalytics(); setVisible(false); }}>Aceitar</Button></div>
    </section>
  );
}
