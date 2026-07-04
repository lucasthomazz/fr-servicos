"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { sectionCopy } from "@/lib/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import type { Project } from "@/types";

export function Projects() {
  const copy = sectionCopy.projects;
  const [active, setActive] = useState<Project | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (active) { document.body.style.overflow = "hidden"; requestAnimationFrame(() => closeRef.current?.focus()); } else document.body.style.overflow = ""; return () => { document.body.style.overflow = ""; }; }, [active]);
  return (
    <section id="projetos" className="section-pad scroll-mt-24 bg-gray-light">
      <div className="container-site">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.note} />
        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-4 lg:grid-cols-3">{projects.map((project, index) => <Reveal key={project.id} delay={index * .05}><button onClick={() => setActive(project)} className="group relative block aspect-[1.08] w-full overflow-hidden rounded-xl bg-primary-dark text-left shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 sm:aspect-[1.45] sm:rounded-2xl"><Image src={project.thumb} alt={project.alt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw" className={`object-cover transition duration-700 group-hover:scale-105 ${project.category === "carregadores" ? "object-left" : "object-center"}`} /><span className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/10 to-transparent" /><span className="absolute bottom-3 left-3 right-3 flex items-end justify-between sm:bottom-4 sm:left-4 sm:right-4"><span><small className="hidden text-[.58rem] font-bold uppercase tracking-[.14em] text-blue-300 sm:block">Imagem demonstrativa</small><strong className="block font-heading text-xs leading-tight text-white sm:mt-1 sm:text-base">{project.title}</strong></span><span className="hidden size-9 place-items-center rounded-full bg-white/12 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 sm:grid"><Expand size={16} /></span></span></button></Reveal>)}</div>
      </div>
      {active && <div className="fixed inset-0 z-[70] grid place-items-center bg-[#020b19]/92 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-label={`Visualização: ${active.title}`} onKeyDown={(event) => { if (event.key === "Escape") setActive(null); }} onClick={() => setActive(null)}><div className="relative h-[min(76vh,760px)] w-[min(92vw,1200px)] overflow-hidden rounded-2xl" onClick={(event) => event.stopPropagation()}><Image src={active.image} alt={active.alt} fill sizes="92vw" className="object-contain" /><button ref={closeRef} onClick={() => setActive(null)} className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-white text-primary-dark shadow-xl" aria-label="Fechar imagem"><X size={20} /></button><p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-dark/80 px-4 py-2 text-center text-xs text-white/75 backdrop-blur">Imagem conceitual — substituir por foto autorizada de projeto real.</p></div></div>}
    </section>
  );
}
