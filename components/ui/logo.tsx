import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="#home" className="group inline-flex items-center gap-2 sm:gap-2.5" aria-label="FR Serviços — início">
      <span className="relative grid size-9 place-items-center rounded-full border border-primary/60 transition-transform duration-300 group-hover:scale-105 sm:size-11">
        <span className="absolute inset-1 rounded-full border border-primary/40 border-r-transparent transition-transform duration-500 group-hover:rotate-180" />
        <span className="size-2 rounded-full bg-primary shadow-[0_0_14px_rgba(47,139,255,.8)]" />
      </span>
      <span className="leading-none">
        <strong className={`block font-heading text-[1.65rem] font-bold tracking-[-0.08em] transition-colors duration-500 sm:text-[2rem] ${light ? "text-white" : "text-primary-dark"}`}>FR</strong>
        <small className={`block text-[.48rem] font-medium tracking-[.2em] transition-colors duration-500 sm:text-[.55rem] sm:tracking-[.22em] ${light ? "text-white/65" : "text-slate-500"}`}>SERVIÇOS</small>
      </span>
    </Link>
  );
}
