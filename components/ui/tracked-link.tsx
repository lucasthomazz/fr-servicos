"use client";

import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";

export function TrackedButtonLink({ href, children, event, origin, variant = "primary", className, external = false, ariaLabel, onClick }: {
  href: string; children: ReactNode; event: AnalyticsEvent; origin: string;
  variant?: "primary" | "secondary" | "whatsapp" | "outline" | "dark"; className?: string; external?: boolean; ariaLabel?: string; onClick?: () => void;
}) {
  return (
    <ButtonLink href={href} variant={variant} className={className} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}
      onClick={() => { trackEvent(event, { origin }); onClick?.(); }} ariaLabel={ariaLabel}>
      {children}
    </ButtonLink>
  );
}
