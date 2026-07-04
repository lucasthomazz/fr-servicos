import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { evFeatures, evWhatsapp, sectionCopy } from "@/lib/data/home";
import { waLink } from "@/lib/whatsapp";
import { TrackedButtonLink } from "@/components/ui/tracked-link";
import { Reveal } from "@/components/ui/reveal";

export function EvChargers() {
  const copy = sectionCopy.ev;
  return (
    <section id="carregadores" className="scroll-mt-24 bg-white pb-10 sm:pb-16 md:pb-24">
      <div className="container-site"><Reveal><div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-gray-light shadow-soft sm:rounded-[2rem] lg:grid-cols-[1.05fr_1fr]">
        <div className="relative min-h-[220px] sm:min-h-[340px] lg:min-h-[500px]"><Image src="/images/ev-charger-residential-v2.webp" alt="Wallbox moderno com proteção elétrica instalado em garagem residencial" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-left" /></div>
        <div className="flex flex-col justify-center p-4 sm:p-10 lg:p-14"><p className="text-[.68rem] font-bold tracking-[.14em] text-primary sm:text-xs">{copy.eyebrow}</p><h2 className="mt-2 font-heading text-[clamp(1.65rem,7.5vw,3.2rem)] font-bold leading-[1.08] tracking-[-.04em] text-primary-dark sm:mt-3">{copy.title}</h2><p className="mt-3 text-sm leading-6 text-slate-600 sm:mt-5 sm:text-base sm:leading-7">{copy.description}</p><ul className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-3 lg:grid-cols-1">{evFeatures.map((feature) => <li key={feature} className="flex items-center gap-2 text-xs font-medium text-primary-dark sm:gap-3 sm:text-sm"><CheckCircle2 size={17} className="shrink-0 text-primary" />{feature}</li>)}</ul><TrackedButtonLink href={waLink(evWhatsapp)} event="whatsapp_click" origin="ev_section" external className="mt-6 w-full self-start sm:mt-8 sm:w-auto">{copy.action}<ArrowRight size={16} /></TrackedButtonLink></div>
      </div></Reveal></div>
    </section>
  );
}
