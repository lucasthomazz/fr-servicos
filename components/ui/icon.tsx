import {
  BadgeCheck, CarFront, Cctv, Circle, DraftingCompass, Fence, Headset,
  FileCheck2, Lightbulb, PackageCheck, SearchCheck, Server, ShieldCheck, Wrench, Zap,
  type LucideProps,
} from "lucide-react";

const icons = { BadgeCheck, CarFront, Cctv, DraftingCompass, Fence, FileCheck2, Headset, Lightbulb, PackageCheck, SearchCheck, Server, ShieldCheck, Wrench, Zap };

export function AppIcon({ name, ...props }: LucideProps & { name: string }) {
  const Icon = icons[name as keyof typeof icons] ?? Circle;
  return <Icon aria-hidden="true" {...props} />;
}
