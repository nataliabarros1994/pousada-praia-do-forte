# Pousada Praia do Forte

Site institucional com sistema de reservas para a **Pousada Praia do Forte**, em Cabo Frio - RJ. Inclui catálogo de quartos, formulário de reservas com envio de e-mail transacional, blog, galeria, avaliações e um painel administrativo para gestão de reservas e quartos.

---

## Stack

| Camada | Tecnologia |
|--------|------------|
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| Linguagem | [TypeScript 5.5](https://www.typescriptlang.org/) |
| UI | [Tailwind CSS 3.4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives) |
| Animações | [Framer Motion 11](https://www.framer.com/motion/) |
| Formulários | [react-hook-form 7](https://react-hook-form.com/) + [zod 3](https://zod.dev/) |
| E-mail transacional | [Resend 6](https://resend.com/) |
| Gráficos (admin) | [Recharts 3](https://recharts.org/) |
| Datas | [date-fns 3](https://date-fns.org/) + [react-day-picker 8](https://react-day-picker.js.org/) |
| Ícones | [lucide-react](https://lucide.dev/) |
| Runtime | Node.js 18.17+ |

---

## Pré-requisitos

- **Node.js** 18.17 ou superior (recomendado: 20.x ou 22.x)
- **npm** 9+ (vem com o Node)
- Conta na [Resend](https://resend.com/) para envio de e-mails (free tier: 3.000 e-mails/mês)
- Conta na [Vercel](https://vercel.com/) para deploy (opcional)

---

## Instalação local

```bash
# 1. Clone o repositório
git clone https://github.com/SEU-USUARIO/pousada-praia-do-forte.git
cd pousada-praia-do-forte

# 2. Instale as dependências
npm install

# 3. Crie o arquivo .env.local (veja a seção abaixo)
cp .env.local.example .env.local   # se houver template, ou crie manualmente

# 4. Suba o servidor de dev
npm run dev
```

Acesse **http://localhost:3000**.

### Scripts disponíveis

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento com hot reload |
| `npm run build` | Build de produção (gera `.next/`) |
| `npm run start` | Roda o build de produção localmente |
| `npm run lint` | Verifica o código com ESLint |

---

## Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Obrigatória: chave da API da Resend para envio de e-mails
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxx

# Recomendadas: remetente e endereço para resposta
RESEND_FROM_EMAIL="Pousada Praia do Forte <reservas@pousadapraiadofortecf.com.br>"
RESEND_REPLY_TO=contato@pousadapraiadofortecf.com.br

# Recomendada: URL pública (usada no SEO e sitemap)
NEXT_PUBLIC_SITE_URL=https://pousadapraiadofortecf.com.br
```

| Variável | Obrigatória | Descrição |
|----------|:---:|-----------|
| `RESEND_API_KEY` | Sim | Sem ela, formulários de reserva e contato falham. Gere em [resend.com/api-keys](https://resend.com/api-keys). |
| `RESEND_FROM_EMAIL` | Não | Remetente. Para usar domínio próprio, verifique o domínio em [resend.com/domains](https://resend.com/domains). Default: `Pousada Praia do Forte <onboarding@resend.dev>`. |
| `RESEND_REPLY_TO` | Não | Endereço para onde respostas dos hóspedes vão. |
| `NEXT_PUBLIC_SITE_URL` | Não | URL pública sem barra no final. Default: `https://pousadapraiadofortecf.com.br`. |

> O arquivo `.env.local` está no `.gitignore` — nunca o commite.

---

## Estrutura de pastas

```
pousada-praia-do-forte/
├── app/                     # Next.js App Router
│   ├── admin/               # Painel administrativo (auth via middleware)
│   │   ├── login/           # Tela de login
│   │   └── (panel)/         # Rotas protegidas: dashboard, quartos, reservas
│   ├── api/                 # Route handlers
│   │   ├── reservas/        # POST /api/reservas (cria reserva + envia e-mail)
│   │   └── send-email/      # POST /api/send-email (formulário de contato)
│   ├── blog/[slug]/         # Posts dinâmicos
│   ├── quartos/[slug]/      # Detalhe de quarto
│   ├── (páginas estáticas)  # contato, galeria, pacotes, reservas, sobre, avaliacoes
│   └── layout.tsx           # Layout raiz
├── components/
│   ├── admin/               # Componentes do painel administrativo
│   ├── forms/               # Formulários (contato, reserva)
│   ├── sections/            # Seções de página (hero, CTA, banner, etc.)
│   ├── ui/                  # Primitivos shadcn/ui
│   └── site-config.ts       # Configuração central (contato, navegação, endereço)
├── lib/                     # Lógica de domínio
│   ├── admin-auth.ts        # Auth mockada do admin
│   ├── email-templates.ts   # Templates HTML de e-mail
│   ├── mock-data.ts         # Dados fake para o painel admin
│   ├── quartos.ts           # Catálogo de quartos
│   ├── pacotes.ts           # Pacotes promocionais
│   ├── posts.ts             # Posts do blog
│   ├── avaliacoes.ts        # Reviews
│   ├── reserva-schema.ts    # Schema zod para reservas
│   ├── whatsapp.ts          # Geradores de link wa.me
│   └── utils.ts             # Helpers (cn, formatadores)
├── public/                  # Assets estáticos (imagens em /public/images/)
├── middleware.ts            # Proteção das rotas /admin/*
├── next.config.mjs          # Config Next.js (incl. remotePatterns para Unsplash)
├── tailwind.config.ts       # Config Tailwind
└── tsconfig.json
```

---

## Painel administrativo

O painel fica em **`/admin`** e é protegido por middleware via cookie `ppf-admin-token`.

### Credenciais (mock)

Definidas em `lib/admin-auth.ts`:

| Campo | Valor |
|-------|-------|
| Email | `admin@pousadapraiadofortecf.com.br` |
| Senha | `admin123` |

### Rotas

| Rota | Descrição |
|------|-----------|
| `/admin/login` | Login (pública) |
| `/admin/dashboard` | Visão geral com gráficos (Recharts) |
| `/admin/reservas` | Lista e gestão de reservas |
| `/admin/quartos` | Gestão de quartos |

> **Atenção:** a autenticação atual é **mock client-side** apenas para fins de demonstração. Antes de subir o painel para produção, integre um provedor real (NextAuth, Clerk, Supabase Auth, etc.) e mova a validação de credenciais para o servidor.

---

## Deploy na Vercel

### 1. Suba para o GitHub

```bash
git init    # se ainda não inicializado
git add -A
git commit -m "feat: site institucional Pousada Praia do Forte"
git branch -M main
git remote add origin git@github.com:SEU-USUARIO/pousada-praia-do-forte.git
git push -u origin main
```

### 2. Importe na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new)
2. Selecione o repositório `pousada-praia-do-forte`
3. **Framework Preset:** Next.js (detectado automaticamente)
4. Em **Environment Variables**, adicione as variáveis da seção [Variáveis de ambiente](#variáveis-de-ambiente) (marque os três escopos: Production, Preview, Development)
5. Clique em **Deploy**

A partir daí, todo `git push origin main` aciona deploy automático em produção; PRs viram previews.

### 3. (Opcional) Domínio próprio

- **Vercel** → Project Settings → Domains → adicionar `pousadapraiadofortecf.com.br`
- **Resend** → Domains → verificar o mesmo domínio (SPF + DKIM + DMARC)
- Atualizar `NEXT_PUBLIC_SITE_URL` e `RESEND_FROM_EMAIL` para refletir o domínio

---

## Licença

Distribuído sob a **MIT License**.

```
MIT License

Copyright (c) 2026 Pousada Praia do Forte

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
