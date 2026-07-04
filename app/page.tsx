import { Hero } from "@/components/sections/hero";
import { TrustIndicators } from "@/components/sections/trust-indicators";
import { Services } from "@/components/sections/services";
import { Corporate } from "@/components/sections/corporate";
import { EvChargers } from "@/components/sections/ev-chargers";
import { Projects } from "@/components/sections/projects";
import { Brands } from "@/components/sections/brands";
import { Testimonials } from "@/components/sections/testimonials";
import { Process } from "@/components/sections/process";
import { Faq } from "@/components/sections/faq";
import { CtaFinal } from "@/components/sections/cta-final";
import { faqItems } from "@/lib/data/faq";

const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };

export default function Home() {
  return <><Hero /><TrustIndicators /><Services /><Corporate /><EvChargers /><Projects /><Brands /><Testimonials /><Process /><Faq /><CtaFinal /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} /></>;
}
