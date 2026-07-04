import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { company } from "@/lib/data/company";
import { waLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[780px] place-items-center overflow-hidden bg-primary-dark px-5 pt-28 text-center text-white"><div className="network-pattern absolute inset-0 opacity-40" /><div className="relative"><p className="font-heading text-[clamp(7rem,20vw,15rem)] font-bold leading-none text-blue-400/20">404</p><h1 className="-mt-6 font-heading text-3xl font-bold md:text-5xl">Esta página saiu da rota.</h1><p className="mx-auto mt-5 max-w-lg text-white/65">O endereço pode ter mudado. Volte ao início ou fale com a equipe para encontrar o que precisa.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><ButtonLink href="/"><ArrowLeft size={17} />Voltar ao início</ButtonLink><ButtonLink href={waLink(company.genericWhatsapp)} variant="whatsapp" target="_blank" rel="noreferrer"><MessageCircle size={17} />Falar no WhatsApp</ButtonLink></div></div></section>
  );
}
