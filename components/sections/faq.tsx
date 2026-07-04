"use client";

import { useState } from "react";
import { MessageCircleQuestion, Plus } from "lucide-react";
import { faqItems } from "@/lib/data/faq";
import { sectionCopy } from "@/lib/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function Faq() {
  const [active, setActive] = useState(faqItems[0]?.id ?? "");
  const copy = sectionCopy.faq;
  return (
    <section id="faq" className="section-pad relative scroll-mt-20 overflow-hidden bg-[linear-gradient(145deg,#f6f9fe_0%,#ffffff_52%,#f2f7ff_100%)]">
      <div aria-hidden className="absolute -left-32 top-20 size-96 rounded-full bg-blue-300/10 blur-[110px]" />
      <div className="container-site relative grid gap-8 sm:gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-16 xl:gap-24">
        <div className="self-start lg:sticky lg:top-28">
          <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-primary-dark text-blue-200 shadow-[0_14px_35px_rgba(5,43,99,.18)]"><MessageCircleQuestion size={23} /></span>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">Respostas objetivas para você entender cada etapa antes de iniciar seu projeto.</p>
          <div className="mt-7 hidden h-px max-w-xs bg-gradient-to-r from-primary/40 to-transparent lg:block" />
        </div>
        <div className="space-y-2.5 sm:space-y-3">
          {faqItems.map((item, index) => {
            const open = active === item.id;
            return (
              <article key={item.id} className={cn("group relative overflow-hidden rounded-2xl border bg-white/80 backdrop-blur transition-all duration-300", open ? "border-primary/20 shadow-[0_16px_40px_rgba(5,76,166,.09)]" : "border-slate-200/80 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-[0_10px_28px_rgba(5,43,99,.06)]")}>
                <span aria-hidden className={cn("absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary to-cyan-300 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")} />
                <h3>
                  <button type="button" onClick={() => setActive(open ? "" : item.id)} className="flex w-full items-center gap-3 px-4 py-4 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary/20 sm:gap-4 sm:px-5 sm:py-5" aria-expanded={open} aria-controls={`${item.id}-panel`}>
                    <span className={cn("grid size-8 shrink-0 place-items-center rounded-xl text-[.62rem] font-bold tracking-wide transition-colors", open ? "bg-primary text-white" : "bg-primary/[.06] text-primary")}>{String(index + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-heading text-sm font-semibold leading-snug text-primary-dark sm:text-base">{item.question}</span>
                    <span className={cn("grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300", open ? "rotate-45 border-primary bg-primary text-white" : "border-slate-200 bg-white text-primary group-hover:border-primary/30")}><Plus size={16} /></span>
                  </button>
                </h3>
                <div id={`${item.id}-panel`} className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="overflow-hidden"><p className="pb-5 pl-[4.75rem] pr-5 text-xs leading-6 text-slate-600 sm:pb-6 sm:pl-[5.25rem] sm:pr-7 sm:text-sm sm:leading-7">{item.answer}</p></div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
