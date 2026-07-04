"use client";

import type { HTMLAttributes, MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tag = "div" | "article" | "li";

export function SpotlightCard({ as: Component = "div", children, className, ...props }: HTMLAttributes<HTMLElement> & { as?: Tag; children: ReactNode }) {
  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };
  return (
    <Component className={cn("spotlight", className)} onMouseMove={handleMove} {...props}>
      {children}
    </Component>
  );
}
