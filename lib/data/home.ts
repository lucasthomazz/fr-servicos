import type { IconItem, ProcessStep } from "@/types";

export const heroContent = {
  eyebrow: "TECNOLOGIA · SEGURANÇA · CONFIANÇA",
  title: "Soluções inteligentes em",
  highlight: "segurança, redes e infraestrutura",
  description: "Projetos completos para residências, empresas e condomínios. Tecnologia, qualidade e segurança em cada etapa.",
  primaryCta: "Solicitar orçamento",
  secondaryCta: "Falar no WhatsApp",
  scrollLabel: "Conheça nossas soluções",
} as const;

export const trustItems: IconItem[] = [
  { title: "Atendimento especializado", icon: "Headset" },
  { title: "Projetos sob medida", icon: "DraftingCompass" },
  { title: "Instalação profissional", icon: "BadgeCheck" },
  { title: "Equipamentos de marca", icon: "PackageCheck" },
  { title: "Garantia", icon: "ShieldCheck" },
  { title: "Manutenção", icon: "Wrench" },
];

export const sectionCopy = {
  services: { eyebrow: "NOSSOS SERVIÇOS", title: "Soluções completas para cada necessidade", action: "Ver todos os serviços" },
  corporate: { eyebrow: "SOLUÇÕES CORPORATIVAS", title: "Infraestrutura completa para sua empresa", description: "Projetos personalizados em redes, cabeamento estruturado, servidores, data center e segurança eletrônica para empresas de todos os portes.", action: "Falar com um especialista" },
  ev: { eyebrow: "MOBILIDADE ELÉTRICA", title: "O futuro da mobilidade começa na sua garagem.", description: "Instalação certificada de carregadores para carros elétricos com segurança, eficiência e suporte.", action: "Solicitar orçamento" },
  projects: { eyebrow: "NOSSO PORTFÓLIO", title: "Conheça algumas das nossas soluções", note: "Imagens conceituais de demonstração. Substituir por fotos autorizadas de projetos reais.", action: "Ver todos os projetos" },
  brands: { eyebrow: "TRABALHAMOS COM AS MELHORES MARCAS", title: "Tecnologia reconhecida, especificada para cada projeto" },
  testimonials: { eyebrow: "O QUE NOSSOS CLIENTES DIZEM", title: "Confiança construída em cada entrega", note: "Prévia visual com relatos fictícios, pronta para receber avaliações reais e autorizadas." },
  process: { eyebrow: "COMO TRABALHAMOS", title: "Do diagnóstico ao suporte, sem complicação" },
  faq: { eyebrow: "DÚVIDAS FREQUENTES", title: "Informação clara antes de começar" },
  quote: { eyebrow: "FALE COM A FR SERVIÇOS", title: "Solicite seu orçamento agora.", description: "Conte o que você precisa. A equipe prepara o próximo passo com agilidade e orientação técnica." },
} as const;

export const corporateFeatures = ["Cabeamento estruturado", "Organização de racks", "Data center", "Redes corporativas", "Servidores", "Segurança eletrônica"];
export const evFeatures = ["Instalação certificada", "Dimensionamento correto", "Proteção elétrica", "Suporte e manutenção"];
export const brandNames = ["Intelbras", "Hikvision", "TP-Link", "Ubiquiti", "JFL Alarmes", "Schneider Electric", "WEG"];

export const processSteps: ProcessStep[] = [
  { number: "01", title: "Diagnóstico técnico", description: "Visitamos o ambiente, ouvimos sua necessidade e identificamos os pontos críticos.", icon: "SearchCheck" },
  { number: "02", title: "Projeto sob medida", description: "Definimos equipamentos, infraestrutura e dimensionamento para o seu cenário.", icon: "DraftingCompass" },
  { number: "03", title: "Proposta transparente", description: "Você recebe escopo, investimento e prazos apresentados de forma clara.", icon: "FileCheck2" },
  { number: "04", title: "Instalação profissional", description: "Executamos com organização, segurança, testes e cuidado com o acabamento.", icon: "Wrench" },
  { number: "05", title: "Entrega e suporte", description: "Orientamos sua equipe e continuamos disponíveis depois da entrega.", icon: "Headset" },
];

export const corporateWhatsapp = "Olá! Vim pelo site e quero conversar sobre infraestrutura corporativa.";
export const evWhatsapp = "Olá! Vim pelo site e quero um orçamento para instalação de carregador veicular.";

export const quoteFormCopy = {
  title: "Conte um pouco sobre o projeto",
  fields: { name: "Nome", phone: "Telefone / WhatsApp", email: "E-mail", service: "Tipo de serviço", message: "Como podemos ajudar?" },
  placeholders: { name: "Seu nome", phone: "(11) 99999-9999", email: "voce@empresa.com.br", service: "Selecione uma opção", message: "Descreva brevemente o que você precisa" },
  consent: "Li e concordo com a Política de Privacidade para o uso dos dados enviados neste contato.",
  submit: "Enviar pedido pelo WhatsApp",
  loading: "Preparando sua mensagem...",
  success: "Tudo certo! Abrimos o WhatsApp com seu pedido preenchido.",
  error: "Não foi possível preparar sua mensagem. Tente novamente.",
} as const;
