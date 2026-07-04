"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";
import { heroContent } from "@/lib/data/home";
import { company } from "@/lib/data/company";
import { waLink } from "@/lib/whatsapp";
import { TrackedButtonLink } from "@/components/ui/tracked-link";
import { WhatsAppIcon } from "@/components/ui/brand-icon";
import { AuroraBackground } from "@/components/ui/aurora-background";

const easeOut = [0.22, 1, 0.36, 1] as const;

const contentVariants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.28, staggerChildren: 0.11 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28, filter: "blur(7px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.72, ease: easeOut } },
};

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="home" className="relative flex min-h-[650px] items-center overflow-hidden bg-primary-dark pt-20 text-white min-[390px]:min-h-[680px] sm:min-h-[740px] sm:pt-24 md:min-h-[800px]">
      <m.div
        className="absolute inset-0"
        initial={reduced ? false : { opacity: 0.35, scale: 1.07 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.55, ease: easeOut }}
      >
        <Image src="/images/hero-datacenter-v2.webp" alt="Data center contemporâneo com racks e cabeamento estruturado em alta densidade" fill priority sizes="100vw" className="object-cover object-[62%_center]" />
      </m.div>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,20,48,.98)_0%,rgba(3,28,66,.91)_40%,rgba(3,24,55,.2)_77%,rgba(2,15,34,.28)_100%)]" />

      <AuroraBackground />

      <m.div
        className="network-pattern absolute inset-0"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      />

      {!reduced && (
        <m.div
          className="pointer-events-none absolute inset-y-0 w-36 bg-gradient-to-r from-transparent via-blue-300/[.08] to-transparent blur-xl"
          initial={{ left: "38%", opacity: 0 }}
          animate={{ left: "82%", opacity: [0, 0.7, 0] }}
          transition={{ duration: 2.1, delay: 0.35, ease: easeOut }}
        />
      )}

      <m.div
        className="container-site relative z-10 pb-16 pt-8 sm:pb-24 sm:pt-14"
        variants={contentVariants}
        initial={reduced ? false : "hidden"}
        animate="visible"
      >
        <div className="max-w-3xl">
          <m.p variants={itemVariants} className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-400/10 px-3 py-1.5 text-[.56rem] font-bold tracking-[.1em] text-blue-300 backdrop-blur sm:mb-6 sm:px-4 sm:py-2 sm:text-[.68rem] sm:tracking-[.16em]">
            <span className="relative flex size-2">
              {!reduced && <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-300 opacity-70" />}
              <span className="relative inline-flex size-2 rounded-full bg-blue-300" />
            </span>
            {heroContent.eyebrow}
          </m.p>

          <m.h1 variants={itemVariants} className="break-words font-heading text-[clamp(2rem,10vw,5.55rem)] font-bold leading-[1.03] tracking-[-.05em]">
            {heroContent.title}{" "}
            <span className="block bg-gradient-to-r from-[#53a2ff] via-[#2f7fe7] to-[#8dc5ff] bg-clip-text text-transparent">{heroContent.highlight}</span>
          </m.h1>

          <m.p variants={itemVariants} className="mt-4 max-w-xl text-[.94rem] leading-6 text-white/72 sm:mt-6 sm:text-base sm:leading-7 md:text-lg">{heroContent.description}</m.p>

          <m.div variants={itemVariants} className="mt-6 flex flex-col gap-2.5 min-[430px]:flex-row sm:mt-9 sm:gap-3">
            <TrackedButtonLink href="#orcamento" event="quote_cta_click" origin="hero" className="w-full min-[430px]:w-auto min-[430px]:flex-1 sm:min-w-48 sm:flex-none">{heroContent.primaryCta} <ArrowRight size={17} /></TrackedButtonLink>
            <TrackedButtonLink href={waLink(company.genericWhatsapp)} event="whatsapp_click" origin="hero" external variant="whatsapp" className="w-full min-[430px]:w-auto min-[430px]:flex-1 sm:min-w-48 sm:flex-none"><WhatsAppIcon className="size-[18px]" /> {heroContent.secondaryCta}</TrackedButtonLink>
          </m.div>
        </div>
      </m.div>

      <m.a
        href="#servicos"
        className="absolute bottom-5 left-1/2 z-10 hidden place-items-center text-white/65 transition hover:text-white min-[390px]:grid sm:bottom-8"
        aria-label={heroContent.scrollLabel}
        initial={reduced ? false : { opacity: 0, y: -8, x: "-50%" }}
        animate={{ opacity: 1, y: 0, x: "-50%" }}
        transition={{ duration: 0.6, delay: 1.05 }}
      >
        <span className="mb-2 hidden text-[.62rem] font-semibold uppercase tracking-[.16em] md:block">{heroContent.scrollLabel}</span>
        <m.span
          className="grid size-10 place-items-center rounded-full border border-white/30 bg-primary-dark/10 backdrop-blur"
          animate={reduced ? undefined : { y: [0, 6, 0] }}
          transition={reduced ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </m.span>
      </m.a>
    </section>
  );
}
