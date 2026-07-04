import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const base = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25 disabled:pointer-events-none disabled:opacity-60";
const variants = {
  primary: "bg-primary text-white shadow-glow hover:-translate-y-0.5 hover:bg-[#0d5bc5]",
  secondary: "border border-white/45 bg-white/5 text-white backdrop-blur hover:border-white hover:bg-white/10",
  whatsapp: "border border-whatsapp/60 bg-whatsapp/10 text-white hover:bg-whatsapp hover:text-primary-dark",
  outline: "border border-primary/25 bg-white text-primary hover:border-primary hover:bg-primary/5",
  dark: "bg-primary-dark text-white hover:-translate-y-0.5 hover:bg-[#073879]",
};

export function buttonClass(variant: keyof typeof variants = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export function ButtonLink({ href, children, variant = "primary", className, target, rel, onClick, ariaLabel }: {
  href: string; children: ReactNode; variant?: keyof typeof variants; className?: string; target?: string; rel?: string;
  onClick?: () => void; ariaLabel?: string;
}) {
  return <Link href={href} className={buttonClass(variant, className)} target={target} rel={rel} onClick={onClick} aria-label={ariaLabel}>{children}</Link>;
}

export function Button({ variant = "primary", className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants }) {
  return <button className={buttonClass(variant, className)} {...props} />;
}
