import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { company } from "@/lib/data/company";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-poppins", display: "swap" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.frservicos.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "FR Serviços | Segurança, Redes e Infraestrutura", template: "%s | FR Serviços" },
  description: "Soluções em segurança eletrônica, redes, elétrica, automação e carregadores veiculares em São Paulo e região.",
  keywords: ["segurança eletrônica", "cabeamento estruturado", "redes", "carregador veicular", "São Paulo"],
  openGraph: { title: "FR Serviços | Soluções inteligentes para seu projeto", description: company.shortDescription, type: "website", locale: "pt_BR", siteName: company.name, images: [{ url: "/images/hero-datacenter-v2.webp", width: 1200, height: 630, alt: "FR Serviços — redes e infraestrutura" }] },
  twitter: { card: "summary_large_image", title: "FR Serviços", description: company.shortDescription, images: ["/images/hero-datacenter-v2.webp"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#052B63" };

const localBusinessJsonLd = {
  "@context": "https://schema.org", "@type": "LocalBusiness", name: company.name,
  url: siteUrl, telephone: company.phone, email: company.email, areaServed: "São Paulo e região", priceRange: "$$",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "13:00" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${poppins.variable}`}><body><Providers><Navbar /><main>{children}</main><Footer /><FloatingActions /><CookieConsent /></Providers><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c") }} /></body></html>
  );
}
