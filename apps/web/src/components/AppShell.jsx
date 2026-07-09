"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_NAME } from "@finance/shared";
import { BarChart3, ListChecks, Tags, Wallet } from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", mobileLabel: "Dash", icon: BarChart3 },
  { href: "/lancamentos", label: "Lancamentos", mobileLabel: "Lanc.", icon: ListChecks },
  { href: "/categorias", label: "Categorias", mobileLabel: "Categorias", icon: Tags },
];

export function AppShell({ title, subtitle, actions, children }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2 rounded-md text-slate-950">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white">
                <Wallet className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-base font-semibold leading-tight">{APP_NAME}</span>
                <span className="block text-xs text-slate-500">Controle financeiro</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-md px-3 text-sm font-medium transition ${
                      active
                        ? "bg-slate-950 text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <nav className="grid grid-cols-3 gap-2 md:hidden" aria-label="Principal mobile">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-2 text-sm font-medium transition ${
                    active
                      ? "bg-slate-950 text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.mobileLabel}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-normal text-slate-950 sm:text-3xl">{title}</h1>
            {subtitle ? <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">{subtitle}</p> : null}
          </div>
          {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
        </div>
        {children}
      </main>
    </div>
  );
}
