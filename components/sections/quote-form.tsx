"use client";

import { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowRight, CheckCircle2, MessageSquareText } from "lucide-react";
import { services } from "@/lib/data/services";
import { quoteFormCopy } from "@/lib/data/home";
import { waLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome."),
  phone: z.string().trim().min(10, "Informe um telefone válido."),
  email: z.email("Informe um e-mail válido."),
  service: z.string().min(1, "Selecione um serviço."),
  message: z.string().trim().min(10, "Conte um pouco mais sobre o projeto."),
  consent: z.boolean().refine(Boolean, "Você precisa concordar para continuar."),
  companyWebsite: z.string().max(0),
});
type FormData = z.infer<typeof schema>;

export function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { consent: false, companyWebsite: "" } });
  const onSubmit = async (data: FormData) => {
    setStatus("idle");
    try {
      const last = Number(sessionStorage.getItem("fr-last-form-submit") ?? 0);
      if (Date.now() - last < 15000) throw new Error("rate-limited");
      sessionStorage.setItem("fr-last-form-submit", String(Date.now()));
      const chosen = services.find((service) => service.slug === data.service)?.title ?? data.service;
      const message = `Olá! Vim pelo formulário do site da FR Serviços.\n\nNome: ${data.name}\nTelefone: ${data.phone}\nE-mail: ${data.email}\nServiço: ${chosen}\nMensagem: ${data.message}`;
      trackEvent("form_submit", { origin: "quote_form", service: data.service });
      window.open(waLink(message), "_blank", "noopener,noreferrer");
      setStatus("success");
    } catch { setStatus("error"); }
  };
  const fieldClass = "mt-2 min-h-12 w-full rounded-xl border border-slate-200/90 bg-slate-50/80 px-4 text-sm text-primary-dark outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-primary/60 focus:bg-white focus:ring-4 focus:ring-primary/10";
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 overflow-hidden rounded-[1.5rem] border border-white/70 bg-[linear-gradient(145deg,#ffffff_0%,#fbfdff_65%,#f2f7ff_100%)] p-5 text-primary-dark shadow-2xl sm:p-8" noValidate>
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-blue-400 to-cyan-300" />
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/[.07] text-primary"><MessageSquareText size={21} /></span>
        <div><h3 className="font-heading text-lg font-bold sm:text-xl">{quoteFormCopy.title}</h3><p className="mt-0.5 text-xs text-slate-500">Preencha os dados e continue pelo WhatsApp.</p></div>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label htmlFor="companyWebsite">Website</label><input id="companyWebsite" tabIndex={-1} autoComplete="off" {...register("companyWebsite")} /></div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
        <Field label={quoteFormCopy.fields.name} error={errors.name?.message}><input className={fieldClass} placeholder={quoteFormCopy.placeholders.name} autoComplete="name" {...register("name")} /></Field>
        <Field label={quoteFormCopy.fields.phone} error={errors.phone?.message}><input className={fieldClass} placeholder={quoteFormCopy.placeholders.phone} inputMode="tel" autoComplete="tel" {...register("phone")} /></Field>
        <Field label={quoteFormCopy.fields.email} error={errors.email?.message}><input className={fieldClass} placeholder={quoteFormCopy.placeholders.email} type="email" autoComplete="email" {...register("email")} /></Field>
        <Field label={quoteFormCopy.fields.service} error={errors.service?.message}><select className={fieldClass} defaultValue="" {...register("service")}><option value="" disabled>{quoteFormCopy.placeholders.service}</option>{services.map((service) => <option value={service.slug} key={service.id}>{service.title}</option>)}</select></Field>
      </div>
      <div className="mt-5"><Field label={quoteFormCopy.fields.message} error={errors.message?.message}><textarea className={`${fieldClass} min-h-28 resize-y py-3`} placeholder={quoteFormCopy.placeholders.message} {...register("message")} /></Field></div>
      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200/70 bg-white/70 p-3 text-xs leading-5 text-slate-600 transition hover:border-primary/20"><input type="checkbox" className="mt-0.5 size-[1.1rem] shrink-0 rounded border-slate-300 accent-primary" {...register("consent")} /><span>{quoteFormCopy.consent} <Link href="/privacidade" target="_blank" className="font-semibold text-primary underline underline-offset-2">Ler política</Link>.</span></label>{errors.consent?.message && <p className="mt-2 text-xs font-medium text-red-600">{errors.consent.message}</p>}
      <Button type="submit" className="group mt-5 w-full bg-[linear-gradient(90deg,#0a4da8,#1768cf)] shadow-[0_14px_35px_rgba(10,77,168,.22)] hover:shadow-[0_18px_42px_rgba(10,77,168,.3)] sm:mt-6" disabled={isSubmitting}>{isSubmitting ? quoteFormCopy.loading : quoteFormCopy.submit}<ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></Button>
      {status === "success" && <p role="status" className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-700"><CheckCircle2 size={17} />{quoteFormCopy.success}</p>}{status === "error" && <p role="alert" className="mt-4 text-sm font-medium text-red-600">{quoteFormCopy.error}</p>}
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) { return <label className="block text-sm font-semibold text-primary-dark">{label}{children}{error && <span className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}</label>; }
