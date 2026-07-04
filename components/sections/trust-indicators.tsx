import { trustItems } from "@/lib/data/home";
import { AppIcon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";

export function TrustIndicators() {
  return (
    <section aria-label="Diferenciais da FR Serviços" className="relative z-10 -mt-1 border-b border-slate-200 bg-white">
      <div className="container-site grid grid-cols-2 divide-x-0 py-4 sm:grid-cols-3 sm:py-6 lg:grid-cols-6 lg:divide-x lg:divide-slate-200">
        {trustItems.map((item, index) => <Reveal key={item.title} delay={index * .06} className="flex items-center gap-2 px-1 py-3 sm:gap-3 sm:px-2 lg:justify-center lg:px-4"><span className="grid size-8 shrink-0 place-items-center rounded-xl bg-primary/7 text-primary sm:size-9"><AppIcon name={item.icon} size={17} /></span><span className="max-w-[8rem] text-[.68rem] font-semibold leading-4 text-primary-dark sm:text-xs">{item.title}</span></Reveal>)}
      </div>
    </section>
  );
}
