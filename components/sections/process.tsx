import { processSteps, sectionCopy } from "@/lib/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { AppIcon } from "@/components/ui/icon";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { AuroraBackground } from "@/components/ui/aurora-background";

export function Process() {
  const copy = sectionCopy.process;
  return (
    <section id="processo" className="section-pad relative scroll-mt-16 overflow-hidden bg-[linear-gradient(180deg,#f7faff_0%,#ffffff_100%)]">
      <AuroraBackground variant="light" />
      <div className="container-site relative">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} align="center" />
        <ol className="relative mt-7 grid gap-3 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-primary/15 sm:mt-12 sm:grid-cols-2 sm:gap-4 sm:before:hidden lg:grid-cols-5 lg:gap-3 lg:before:block lg:before:bottom-auto lg:before:left-[8%] lg:before:right-[8%] lg:before:top-8 lg:before:h-px lg:before:w-auto lg:before:bg-gradient-to-r lg:before:from-transparent lg:before:via-primary/25 lg:before:to-transparent xl:gap-4">
          {processSteps.map((step, index) => (
            <div key={step.number} className="relative z-10 h-full">
              <SpotlightCard as="li" className="group relative grid h-full grid-cols-[auto_1fr] gap-x-3 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-[0_12px_35px_rgba(6,44,97,.06)] transition duration-500 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_24px_55px_rgba(5,76,166,.14)] sm:flex sm:min-h-[18rem] sm:flex-col sm:bg-[linear-gradient(145deg,#ffffff_0%,#fbfdff_58%,#f2f7ff_100%)] sm:p-5 sm:hover:-translate-y-2 xl:p-6">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-blue-400 to-cyan-300 opacity-80" />
                <span aria-hidden className="absolute -right-16 -top-16 hidden size-36 rounded-full bg-blue-400/[.08] blur-2xl transition duration-500 group-hover:scale-125 group-hover:bg-blue-400/[.14] sm:block" />
                <div className="relative row-span-2 flex items-start justify-between gap-3 sm:flex">
                  <span className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(145deg,#073879,#052b63)] text-blue-200 shadow-[0_12px_28px_rgba(5,43,99,.22)] ring-1 ring-blue-300/20 transition duration-500 group-hover:-rotate-3 group-hover:scale-110 group-hover:text-white group-hover:shadow-[0_16px_36px_rgba(10,77,168,.28)] sm:size-[3.25rem] sm:rounded-[1rem]">
                    <AppIcon name={step.icon} size={21} strokeWidth={1.8} />
                  </span>
                  <span className="hidden rounded-full border border-primary/10 bg-white/90 px-2.5 py-1 font-heading text-[.6rem] font-bold tracking-[.12em] text-primary shadow-sm backdrop-blur sm:block">ETAPA {step.number}</span>
                </div>
                <h3 className="relative pr-8 font-heading text-sm font-bold tracking-[-.025em] text-primary-dark before:absolute before:-right-1 before:top-0 before:text-[.62rem] before:font-bold before:text-primary/45 before:content-[attr(data-step)] sm:mt-8 sm:pr-0 sm:text-[1.05rem] sm:leading-snug sm:before:hidden xl:text-lg" data-step={step.number}>{step.title}</h3>
                <p className="relative mt-1 text-xs leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-6">{step.description}</p>
                <div className="relative mt-auto hidden items-center gap-2 border-t border-slate-200/70 pt-4 sm:flex">
                  <span className="size-1.5 rounded-full bg-primary shadow-[0_0_0_4px_rgba(10,77,168,.08)]" />
                  <span className="text-[.58rem] font-bold uppercase tracking-[.13em] text-slate-400">{index === processSteps.length - 1 ? "Entrega concluída" : "Próxima etapa"}</span>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </ol>
      </div>
    </section>
  );
}
