import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { privacyContent } from "@/lib/data/legal";

export const metadata: Metadata = { title: "Política de Privacidade", description: "Política de privacidade e tratamento de dados da FR Serviços.", alternates: { canonical: "/privacidade" } };

export default function PrivacyPage() {
  return (
    <article className="bg-gray-light pb-24 pt-40"><div className="container-site max-w-4xl"><Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-primary"><ArrowLeft size={16} />Voltar para o site</Link><p className="mt-10 text-xs font-bold tracking-[.14em] text-primary">LGPD E PRIVACIDADE</p><h1 className="mt-3 font-heading text-[clamp(2.4rem,5vw,4rem)] font-bold tracking-[-.05em] text-primary-dark">{privacyContent.title}</h1><p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">{privacyContent.updated}</p><p className="mt-8 text-lg leading-8 text-slate-600">{privacyContent.intro}</p><div className="mt-12 space-y-6">{privacyContent.sections.map((section) => <section key={section.title} className="rounded-2xl border border-slate-200 bg-white p-7"><h2 className="font-heading text-xl font-semibold text-primary-dark">{section.title}</h2><p className="mt-3 leading-7 text-slate-600">{section.body}</p></section>)}</div></div></article>
  );
}
