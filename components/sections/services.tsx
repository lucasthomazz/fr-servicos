import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data/services";
import { sectionCopy } from "@/lib/data/home";
import { AppIcon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function Services() {
  const copy = sectionCopy.services;
  return (
    <section id="servicos" className="section-pad scroll-mt-24 bg-gray-light">
      <div className="container-site">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
        <div className="mt-7 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * .06} className="h-full">
              <SpotlightCard as="article" id={service.slug === "carregadores" ? "servico-carregadores" : service.slug} className="service-card group grid h-full scroll-mt-28 grid-cols-[auto_1fr] gap-x-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_10px_35px_rgba(5,43,99,.04)] transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft sm:flex sm:flex-col sm:p-6 sm:hover:-translate-y-2">
                <span className="row-span-2 grid size-11 place-items-center rounded-xl bg-primary/[.07] text-primary transition duration-300 group-hover:rotate-3 group-hover:scale-105 group-hover:bg-primary group-hover:text-white sm:size-14 sm:rounded-2xl"><AppIcon name={service.icon} size={23} strokeWidth={1.8} /></span>
                <h3 className="font-heading text-base font-semibold leading-tight text-primary-dark sm:mt-5 sm:text-lg">{service.title}</h3>
                <p className="mt-1 line-clamp-2 flex-1 text-xs leading-5 text-slate-600 sm:mt-3 sm:line-clamp-none sm:text-sm sm:leading-6">{service.description}</p>
                <a href="#orcamento" className="col-start-2 mt-2 inline-flex items-center gap-2 text-[.68rem] font-bold text-primary sm:mt-5 sm:text-xs">Saiba mais <ArrowRight size={13} className="transition group-hover:translate-x-1 sm:size-3.5" /></a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
