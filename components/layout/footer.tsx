import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { WhatsAppIcon } from "@/components/ui/brand-icon";
import { company } from "@/lib/data/company";
import { waLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer id="footer" className="relative scroll-mt-16 overflow-hidden bg-[linear-gradient(135deg,#02152f_0%,#03234a_55%,#031a3d_100%)] text-white">
      <div aria-hidden className="absolute -left-48 top-0 size-[30rem] rounded-full bg-primary/12 blur-[140px]" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/30 to-transparent" />

      <div className="container-site relative grid gap-9 py-10 sm:py-12 lg:grid-cols-[.82fr_1.18fr] lg:items-end lg:gap-20 lg:py-14">
        <div className="max-w-lg">
          <Logo light />
          <p className="mt-4 text-sm leading-6 text-white/55">{company.shortDescription}</p>
          <a href={waLink(company.genericWhatsapp)} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-whatsapp px-4 text-xs font-bold text-primary-dark shadow-[0_12px_30px_rgba(37,211,102,.16)] transition hover:-translate-y-0.5 hover:brightness-105"><WhatsAppIcon className="size-[1.1rem]" /> Falar no WhatsApp</a>
        </div>

        <div>
          <p className="mb-4 text-[.65rem] font-bold uppercase tracking-[.14em] text-blue-300">Contato e atendimento</p>
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <li className="border-t border-white/10 pt-4"><a href={`tel:${company.phone.replace(/\D/g, "")}`} className="group flex items-start gap-3 text-white/70 transition hover:text-white"><Phone size={17} className="mt-0.5 shrink-0 text-blue-300" /><span><strong className="block text-[.62rem] uppercase tracking-wide text-white/35">Telefone</strong><span className="mt-1 block text-sm">{company.phone}</span><span className="block text-xs text-white/40">{company.secondaryPhone}</span></span></a></li>
            <li className="border-t border-white/10 pt-4"><a href={`mailto:${company.email}`} className="group flex items-start gap-3 text-white/70 transition hover:text-white"><Mail size={17} className="mt-0.5 shrink-0 text-blue-300" /><span className="min-w-0"><strong className="block text-[.62rem] uppercase tracking-wide text-white/35">E-mail</strong><span className="mt-1 block break-all text-sm">{company.email}</span></span></a></li>
            <li className="flex items-start gap-3 border-t border-white/10 pt-4 text-white/70"><MapPin size={17} className="mt-0.5 shrink-0 text-blue-300" /><span><strong className="block text-[.62rem] uppercase tracking-wide text-white/35">Região atendida</strong><span className="mt-1 block text-sm">{company.area}</span></span></li>
            <li className="flex items-start gap-3 border-t border-white/10 pt-4 text-white/70"><Clock3 size={17} className="mt-0.5 shrink-0 text-blue-300" /><span><strong className="block text-[.62rem] uppercase tracking-wide text-white/35">Horário</strong><span className="mt-1 block text-sm">{company.hours[0]}</span><span className="block text-xs text-white/40">{company.hours[1]}</span></span></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/[.07] bg-[#011126]/55"><div className="container-site flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3.5 text-[.68rem] text-white/35 sm:text-xs"><p>© {new Date().getFullYear()} FR Serviços. Todos os direitos reservados.</p><a href="/privacidade" className="transition hover:text-white">Política de Privacidade</a></div></div>
    </footer>
  );
}
