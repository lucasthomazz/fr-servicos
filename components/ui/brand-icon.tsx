import { siWhatsapp } from "simple-icons";

type BrandIconData = {
  path: string;
  title: string;
};

export function BrandIcon({ icon, className }: { icon: BrandIconData; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={icon.title} className={className} fill="currentColor">
      <path d={icon.path} />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return <BrandIcon icon={siWhatsapp} className={className} />;
}
