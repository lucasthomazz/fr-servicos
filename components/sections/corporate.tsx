import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { corporateFeatures, corporateWhatsapp, sectionCopy } from "@/lib/data/home";
import { waLink } from "@/lib/whatsapp";
import { TrackedButtonLink } from "@/components/ui/tracked-link";
import { Reveal } from "@/components/ui/reveal";
import { AuroraBackground } from "@/components/ui/aurora-background";

export function Corporate() {
  const copy = sectionCopy.corporate;
  return (
    <section id="empresas" className="scroll-mt-24 bg-white pb-10 pt-0 sm:pb-16 md:pb-24">
      <div className="container-site"><Reveal><div className="relative overflow-hidden rounded-3xl bg-primary-dark text-white shadow-soft sm:rounded-[2rem]">
        <Image src="/images/corporate-infrastructure-v2.webp" alt="Infraestrutura de rede integrada a escritório corporativo contemporâneo" fill sizes="(max-width: 1024px) 100vw, 1200px" className="object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,25,59,.99)_0%,rgba(3,34,78,.97)_58%,rgba(2,26,60,.72)_100%)] sm:bg-[linear-gradient(90deg,rgba(2,25,59,.99)_0%,rgba(3,34,78,.94)_42%,rgba(2,26,60,.25)_75%)]" />
        <AuroraBackground className="mix-blend-screen opacity-60" />
        <div className="network-pattern absolute inset-0 opacity-20" />
        <div className="relative z-10 max-w-2xl px-4 py-8 sm:px-10 sm:py-12 md:py-16 lg:px-14 lg:py-20">
          <p className="text-xs font-bold tracking-[.14em] text-blue-300">{copy.eyebrow}</p><h2 className="mt-3 font-heading text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-[-.04em]">{copy.title}</h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/68 md:text-base">{copy.description}</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2.5 sm:mt-7 sm:gap-x-7 sm:gap-y-3">{corporateFeatures.map((feature) => <li key={feature} className="flex items-center gap-2 text-xs text-white/80 sm:gap-2.5 sm:text-sm"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-blue-400/15 text-blue-300"><Check size={13} /></span>{feature}</li>)}</ul>
          <TrackedButtonLink href={waLink(corporateWhatsapp)} event="whatsapp_click" origin="corporate_section" external className="mt-6 w-full sm:mt-8 sm:w-auto">{copy.action}<ArrowRight size={16} /></TrackedButtonLink>
        </div>
      </div></Reveal></div>
    </section>
  );
}
