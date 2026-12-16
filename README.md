# Primeira Classe — Desenvolvimento de Sistemas

Site oficial da **Primeira Classe — Desenvolvimento de Sistemas** ([primeiraclasse.dev.br](https://primeiraclasse.dev.br)): landing page institucional, páginas de serviço voltadas para buscas locais em Teresina, blog estático em MDX, perfis dinâmicos da equipe integrados ao **Supabase** e página centralizadora de links (`/links`).

O atendimento é **100% online** (Teresina/PI) — por isso o site não usa Perfil da Empresa no Google; a presença na busca vem das páginas de serviço, do blog e do SEO técnico.

---

## Funcionalidades Principais

- **Landing Page Institucional (`/`):** Apresentação de serviços, diferenciais técnicos, equipe e formulário de orçamento com validação em tempo real, máscara de telefone e envio assíncrono.
- **Páginas de Serviço (SEO local):** Quatro páginas no mesmo padrão visual e estrutural, cada uma mirando uma busca de compra em Teresina:
  - `/criacao-landing-page-teresina` — página de referência do padrão (componentes próprios em `LandingPageTeresina.jsx` + `lp-data.js`);
  - `/desenvolvimento-de-sistemas-teresina`, `/aplicativos-mobile-pwa-teresina` e `/apis-e-performance-teresina` — usam o template compartilhado `src/components/ServicePage.jsx`, com todo o conteúdo em `service-data.js` dentro da pasta da página. O FAQ visível e o FAQ estruturado (JSON-LD) saem da mesma fonte de dados, então nunca divergem.
  - Todas têm metadata completa (canonical, Open Graph, Twitter Card), dados estruturados Schema.org (`ProfessionalService`, `Service`, `WebPage`, `BreadcrumbList`, `FAQPage`) e CTAs de WhatsApp com mensagem pré-preenchida por contexto.
- **Blog Estático (`/blog` e `/blog/[slug]`):** Artigos em MDX versionados no repositório (`content/blog/*.mdx`), lidos com `gray-matter` e renderizados com `next-mdx-remote`. **Sem banco de dados** — o plano gratuito do Supabase é limitado e fica reservado aos perfis da equipe.
- **Perfis Dinâmicos da Equipe (`/equipe/[slug]`):** Páginas individuais geradas a partir do Supabase, exibindo biografia, redes sociais, *hard skills* e *soft skills*.
- **Central de Links (`/links`):** Página estilo *link-in-bio* com alternância de tema (claro/escuro persistida via `localStorage`), compartilhamento nativo e destaque de projetos.
- **Política de Privacidade (`/politica-de-privacidade`).**
- **Identidade e SEO Técnico:** Host canônico **sem www** (`primeiraclasse.dev.br`), nome do site **"Primeira Classe"** nos resultados do Google (`siteName` + dados estruturados `WebSite`/`Organization` no `layout.js`), favicon próprio (`src/app/favicon.ico`, `icon.png` e `apple-icon.png`), `sitemap.xml` gerado por `src/app/sitemap.js` (inclui serviços, posts e perfis da equipe) e `robots.txt` gerado por `src/app/robots.js`.

---

## Tecnologias Utilizadas

- **Framework:** Next.js 16 (App Router) & React 19
- **Linguagem:** JavaScript (ES6+)
- **Estilização:** CSS customizado, Bootstrap 5.3 e Bootstrap Icons
- **Banco de Dados & BaaS:** Supabase (PostgreSQL com RLS) — usado apenas nos perfis da equipe
- **Blog:** MDX no repositório (`gray-matter` + `next-mdx-remote`)
- **Tipografia:** Google Fonts (`Inter` via `next/font`)
- **Lint:** ESLint 9 (`eslint-config-next`)

---

## Estrutura do Projeto

```text
Landing-Page---Primeira-Classe/
├── content/
│   └── blog/                  # artigos em MDX (um arquivo por post)
├── public/
│   └── img/                   # banner, blog/, favicon/, time/ e logos
├── src/
│   ├── app/
│   │   ├── page.js            # home institucional
│   │   ├── layout.js          # metadata global, siteName e JSON-LD
│   │   ├── sitemap.js         # gera /sitemap.xml
│   │   ├── robots.js          # gera /robots.txt
│   │   ├── favicon.ico · icon.png · apple-icon.png
│   │   ├── criacao-landing-page-teresina/   # página de referência
│   │   ├── desenvolvimento-de-sistemas-teresina/
│   │   ├── aplicativos-mobile-pwa-teresina/
│   │   ├── apis-e-performance-teresina/
│   │   │                      # cada serviço: page.js + service-data.js
│   │   ├── blog/              # listagem e /blog/[slug]
│   │   ├── equipe/[slug]/     # perfis dinâmicos (Supabase)
│   │   ├── links/             # central de links
│   │   └── politica-de-privacidade/
│   ├── components/            # Navbar, Footer, Hero, ContactForm,
│   │                          # ServicePage (template dos serviços) etc.
│   ├── data/
│   │   └── team.js
│   └── lib/
│       ├── blogService.js     # lê os MDX de content/blog
│       ├── supabase.js        # cliente Supabase (variáveis de ambiente)
│       └── teamService.js     # consultas dos perfis da equipe
├── AGENTS.md
├── next.config.mjs
└── package.json
```

---

## Como Executar Localmente

### 1. Pré-requisitos
- Node.js 18+ instalado
- Conta e projeto configurados no [Supabase](https://supabase.com/) (necessário para os perfis da equipe; sem as variáveis abaixo o site não sobe)

### 2. Instalação
Clone o repositório e instale as dependências:

```bash
git clone https://github.com/primeiraclassedev/Landing-Page---Primeira-Classe.git
cd Landing-Page---Primeira-Classe
npm install
```

### 3. Variáveis de Ambiente
Crie um arquivo `.env.local` na raiz do projeto com as credenciais do projeto Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://sua-url-do-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

### 4. Banco de Dados (Supabase)
Certifique-se de ter criado as tabelas `team_members`, `skills` e `member_skills` no SQL Editor do Supabase, habilitado as políticas de leitura pública (RLS) e concedido permissão `SELECT` para a role `anon`.

### 5. Iniciar o Servidor de Desenvolvimento
```bash
npm run dev
```
Acesse `http://localhost:3000` no navegador.

### Scripts disponíveis
```bash
npm run dev     # desenvolvimento
npm run build   # build de produção
npm run start   # sobe o build de produção
npm run lint    # ESLint
```

---

## Convenções

- **Conteúdo novo vai para o repositório, não para o banco.** Posts são arquivos MDX em `content/blog/` (frontmatter com `title`, `excerpt`, `publishedAt`, `category`, `tags`, `coverImage` e `authorSlug`); páginas são rotas em `src/app/`. O Supabase fica só com os perfis da equipe.
- **Página nova de serviço segue o padrão das existentes:** pasta em `src/app/<servico>-teresina/` com `page.js` (metadata + JSON-LD no padrão da página de landing pages) e `service-data.js` (todo o conteúdo, incluindo o FAQ), renderizando o template `src/components/ServicePage.jsx`. Não duplicar layout nem FAQ em outro lugar. Ao criar a página, adicionar a rota em `src/app/sitemap.js`.
- **Host e identidade:** URLs canônicas sempre em `https://primeiraclasse.dev.br` (sem www) e `siteName` sempre **"Primeira Classe"**, para o Google exibir nome e favicon corretos.
- **Contato:** WhatsApp comercial e e-mail (`contato@primeiraclasse.dev.br`) aparecem nos dados de cada página (`lp-data.js`/`service-data.js`) e nos componentes globais (`Footer`, `links`); ao trocar um número, atualizar todos esses pontos.

---

## Equipe

- **William Sousa** — Dev Full-Stack
- **Kaleo Abreu** — Dev Back-End
- **Sara Juliana** — Analista de Requisitos & QA
- **Roberto Carlos** — Dev Front-End & IA

---

## Licença

**Todos os direitos reservados.** Este repositório tem finalidade exclusivamente demonstrativa e institucional. É proibida a reprodução, distribuição ou utilização comercial do código-fonte, layout ou identidade visual sem autorização prévia por escrito da **Primeira Classe — Desenvolvimento de Sistemas**.
