# FR Serviços — Website institucional

Site de geração de leads desenvolvido com Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, React Hook Form e Zod.

## Rodar localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse `http://localhost:3000`.

## Variáveis de ambiente

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: número em formato internacional, apenas dígitos.
- `NEXT_PUBLIC_SITE_URL`: URL canônica do site.
- `NEXT_PUBLIC_GA_ID`: ID do Google Analytics 4. O script só é carregado após consentimento.
- `NEXT_PUBLIC_MAPS_EMBED_URL`: URL futura do embed do Google Maps.
- `RESEND_API_KEY`: reservada para uma futura integração de e-mail.

## Editar conteúdo

Todo conteúdo comercial está em `lib/data/`:

- `company.ts`: contatos, horários e navegação.
- `services.ts`: serviços e mensagens contextuais de WhatsApp.
- `projects.ts`: portfólio.
- `testimonials.ts`: depoimentos.
- `faq.ts`: perguntas frequentes.
- `home.ts`: textos e listas das seções.
- `legal.ts`: modelo de política de privacidade.

## Antes de publicar

1. Substitua as imagens conceituais do portfólio por fotos reais autorizadas.
2. Substitua `[NOME_CLIENTE]`, `[EMPRESA / CIDADE]` e `[DEPOIMENTO_PLACEHOLDER]` por depoimentos autorizados.
3. Forneça os SVGs oficiais/autorizados das marcas.
4. Revise a Política de Privacidade com assessoria jurídica.
5. Preencha `.env.local` e valide todos os contatos.

## Verificação

```bash
npm run typecheck
npm run build
```
