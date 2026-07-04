import type { NavItem } from "@/types";

export const company = {
  name: "FR Serviços",
  shortDescription:
    "Soluções integradas em segurança, redes, elétrica e infraestrutura para residências, empresas e condomínios.",
  phone: "+55 11 99484-6533",
  secondaryPhone: "(11) 2692-5806",
  email: "contato@frservicos.com.br",
  area: "São Paulo – SP e Região",
  hours: ["Segunda a sexta: 08h às 18h", "Sábado: 08h às 13h"],
  genericWhatsapp:
    "Olá! Vim pelo site da FR Serviços e gostaria de solicitar um orçamento.",
  socialLinks: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
} as const;

export const navigation: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Sobre", href: "#empresas" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Carregadores EV", href: "#carregadores" },
  { label: "Contato", href: "#orcamento" },
];
