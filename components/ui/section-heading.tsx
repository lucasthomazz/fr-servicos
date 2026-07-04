import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, description, align = "left", light = false, className }: {
  eyebrow: string; title: string; description?: string; align?: "left" | "center"; light?: boolean; className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("mb-2 text-[.68rem] font-bold tracking-[.14em] text-primary sm:mb-3 sm:text-xs", light && "text-blue-300")}>{eyebrow}</p>
      <h2 className={cn("text-balance font-heading text-[clamp(1.65rem,7.5vw,3rem)] font-bold leading-[1.12] tracking-[-.035em] text-primary-dark", light && "text-white")}>{title}</h2>
      {description && <p className={cn("mt-3 text-sm leading-6 text-slate-600 sm:mt-4 sm:text-base sm:leading-7", light && "text-white/70")}>{description}</p>}
    </div>
  );
}
