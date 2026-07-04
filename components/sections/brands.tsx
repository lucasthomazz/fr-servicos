import Image from "next/image";
import { siSchneiderelectric, siTplink, siUbiquiti } from "simple-icons";
import { sectionCopy } from "@/lib/data/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { BrandIcon } from "@/components/ui/brand-icon";

const brands = [
  { name: "Intelbras", image: "/brands/intelbras.svg", width: 148, height: 38 },
  { name: "Hikvision", image: "/brands/hikvision.svg", width: 155, height: 30 },
  { name: "TP-Link", icon: siTplink, color: "#4ACBD6" },
  { name: "Ubiquiti", icon: siUbiquiti, color: "#0559C9" },
  { name: "JFL Alarmes", image: "/brands/jfl.webp", width: 105, height: 46 },
  { name: "Schneider Electric", icon: siSchneiderelectric, color: "#3DCD58" },
  { name: "WEG", image: "/brands/weg.png", width: 108, height: 48 },
] as const;

export function Brands() {
  const copy = sectionCopy.brands;
  return (
    <section className="border-y border-slate-200 bg-white py-10 sm:py-14 md:py-20">
      <div className="container-site">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} align="center" />
        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-4 sm:gap-3 lg:grid-cols-7">
          {brands.map((brand, index) => (
            <Reveal key={brand.name} delay={index * 0.04}>
              <div className="group flex min-h-20 items-center justify-center rounded-xl border border-slate-200 bg-white px-3 shadow-[0_8px_28px_rgba(7,37,80,.04)] transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_15px_35px_rgba(7,81,174,.10)] sm:min-h-24 sm:rounded-2xl sm:px-4">
                {"image" in brand ? (
                  <Image src={brand.image} alt={`Logotipo ${brand.name}`} width={brand.width} height={brand.height} className="max-h-11 w-auto max-w-full object-contain" />
                ) : (
                  <div className="flex items-center gap-2.5" style={{ color: brand.color }}>
                    <BrandIcon icon={brand.icon} className="size-8 shrink-0" />
                    <span className="font-heading text-sm font-bold leading-tight tracking-[-.03em]">{brand.name}</span>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-slate-400">Marcas selecionadas conforme a necessidade técnica de cada projeto.</p>
      </div>
    </section>
  );
}
