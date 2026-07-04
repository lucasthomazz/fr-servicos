import { cn } from "@/lib/utils";

export function AuroraBackground({ variant = "dark", className }: { variant?: "dark" | "light"; className?: string }) {
  return (
    <div aria-hidden className={cn("aurora pointer-events-none", `aurora--${variant}`, className)}>
      <span className="aurora__blob aurora__blob-a" />
      <span className="aurora__blob aurora__blob-b" />
      <span className="aurora__blob aurora__blob-c" />
    </div>
  );
}
