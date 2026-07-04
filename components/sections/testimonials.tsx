import Image from "next/image";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data/testimonials";
import { sectionCopy } from "@/lib/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { AuroraBackground } from "@/components/ui/aurora-background";

export function Testimonials() {
  const copy = sectionCopy.testimonials;
  return (
    <section className="section-pad relative overflow-hidden bg-gray-light">
      <AuroraBackground variant="light" />
      <div className="container-site relative">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.note} align="center" />
        <div className="scrollbar-hide -mx-4 mt-7 flex snap-x gap-3 overflow-x-auto px-4 pb-4 sm:-mx-5 sm:mt-10 sm:gap-4 sm:px-5 sm:pb-5 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 0.06} direction="scale" className="min-w-[82vw] snap-center md:min-w-0">
              <SpotlightCard as="article" className="relative h-full overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-5 shadow-[0_10px_35px_rgba(5,43,99,.05)] backdrop-blur-xl sm:p-7">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-blue-300" />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex text-amber-400" aria-label={`${testimonial.rating} de 5 estrelas`}>
                    {Array.from({ length: testimonial.rating }).map((_, star) => <Star key={star} size={16} fill="currentColor" />)}
                  </div>
                </div>
                <p className="mt-4 min-h-20 text-sm leading-6 text-slate-600 sm:mt-5 sm:min-h-24 sm:text-[.94rem] sm:leading-7">{testimonial.text}</p>
                <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4 sm:mt-6 sm:pt-5">
                  <Image src={testimonial.avatar!} alt="" aria-hidden="true" width={44} height={44} className="size-11 shrink-0 rounded-full object-cover shadow-md" />
                  <h3 className="text-sm font-bold text-primary-dark">{testimonial.name}</h3>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
