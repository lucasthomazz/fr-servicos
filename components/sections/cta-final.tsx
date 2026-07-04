"use client";

import { CheckCircle2, Sparkles } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";
import { sectionCopy } from "@/lib/data/home";
import { company } from "@/lib/data/company";
import { waLink } from "@/lib/whatsapp";
import { QuoteForm } from "@/components/sections/quote-form";
import { TrackedButtonLink } from "@/components/ui/tracked-link";
import { WhatsAppIcon } from "@/components/ui/brand-icon";
import { AuroraBackground } from "@/components/ui/aurora-background";

const wordContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } } };
const wordItem = { hidden: { opacity: 0, y: 26, filter: "blur(7px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] as const } } };

export function CtaFinal() {
  const copy = sectionCopy.quote;
  const reduced = useReducedMotion();
  const words = copy.title.split(" ");
  return (
    <section id="orcamento" className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(135deg,#031f49_0%,#063a7e_48%,#052b63_100%)] py-14 text-white sm:py-16 md:py-28">
      <AuroraBackground />
      <div className="network-pattern absolute inset-0 opacity-35" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/60 to-transparent" />
      {!reduced && <m.div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 size-80 rounded-full border border-blue-300/10" animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />}
      {!reduced && <m.div aria-hidden className="pointer-events-none absolute -right-24 top-20 h-[34rem] w-28 rotate-[18deg] bg-gradient-to-r from-transparent via-cyan-200/[.07] to-transparent blur-xl" animate={{ x: [-80, 80, -80] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />}

      <div className="container-site relative z-10 grid items-center gap-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-16 xl:gap-24">
        <m.div initial={reduced ? false : { opacity: 0, x: -34 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-2 text-[.65rem] font-bold tracking-[.14em] text-blue-200 backdrop-blur"><Sparkles size={13} />{copy.eyebrow}</p>
          <m.h2 className="mt-5 font-heading text-[clamp(2.15rem,9vw,4.8rem)] font-bold leading-[1.01] tracking-[-.05em]" variants={wordContainer} initial={reduced ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.5 }}>
            {words.map((word, index) => <m.span key={`${word}-${index}`} variants={wordItem} className={word.toLowerCase().startsWith("agora") ? "mr-[.22em] inline-block bg-gradient-to-r from-blue-200 to-cyan-300 bg-clip-text text-transparent" : "mr-[.22em] inline-block"}>{word}</m.span>)}
          </m.h2>
          <p className="mt-5 max-w-lg text-sm leading-6 text-white/70 sm:mt-6 sm:text-base sm:leading-7">{copy.description}</p>
          <div className="mt-6 flex flex-wrap gap-2 text-[.68rem] font-semibold text-white/70">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[.06] px-3 py-2"><CheckCircle2 size={14} className="text-cyan-300" /> Projeto sob medida</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[.06] px-3 py-2"><CheckCircle2 size={14} className="text-cyan-300" /> Atendimento especializado</span>
          </div>
          <TrackedButtonLink href={waLink(company.genericWhatsapp)} event="whatsapp_click" origin="final_cta" external variant="whatsapp" className="mt-7 w-full sm:mt-8 sm:w-auto"><WhatsAppIcon className="size-[18px]" />WhatsApp: {company.phone}</TrackedButtonLink>
        </m.div>

        <m.div className="relative" initial={reduced ? false : { opacity: 0, x: 44, y: 18, scale: 0.97 }} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.22 }} transition={{ duration: 0.78, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>
          <div aria-hidden className="absolute -inset-px rounded-[1.55rem] bg-gradient-to-br from-blue-200/50 via-white/20 to-cyan-300/40 shadow-[0_30px_90px_rgba(0,0,0,.24)]" />
          {!reduced && <m.div aria-hidden className="pointer-events-none absolute -top-8 left-10 z-20 h-20 w-32 rotate-12 bg-white/15 blur-2xl" animate={{ x: [0, 340, 0], opacity: [0, 0.6, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }} />}
          <QuoteForm />
        </m.div>
      </div>
    </section>
  );
}
