# Primeira Classe — Desenvolvimento de Sistemas

Plataforma web oficial da **Primeira Classe — Desenvolvimento de Sistemas**, reunindo a landing page institucional, perfis dinâmicos dos integrantes da equipe integrados ao **Supabase** e uma página centralizadora de links (`/links`).

---

## Funcionalidades Principais

- **Landing Page Institucional (`/`):** Apresentação de serviços, diferenciais técnicos, equipe e formulário de orçamento com validação em tempo real, máscara de telefone e envio assíncrono.
- **Perfis Dinâmicos da Equipe (`/equipe/[slug]`):** Páginas individuais geradas estaticamente (SSG) a partir do banco de dados, exibindo biografia, redes sociais, *hard skills* e *soft skills*.
- **Central de Links (`/links`):** Página estilo *link-in-bio* com alternância de tema (claro/escuro persistida via `localStorage`), compartilhamento nativo e destaque de projetos.
- **SEO Técnico e Dados Estruturados:** Metadados dinâmicos (`generateMetadata`), Open Graph, Twitter Cards, `sitemap.xml` automatizado e marcação **Schema.org (JSON-LD)** (`Organization`, `WebSite`, `Service`, `ProfilePage` e `BreadcrumbList`).

---

## Tecnologias Utilizadas

- **Framework:** Next.js (App Router) & React
- **Linguagem:** JavaScript (ES6+)
- **Estilização:** CSS3 Customizado, Bootstrap 5.3 e Bootstrap Icons
- **Banco de Dados & BaaS:** Supabase (PostgreSQL com RLS e Triggers)
- **Tipografia:** Google Fonts (`Inter` e `Sora` via `next/font`)

---

## Estrutura do Projeto

```text
Landing-Page---Primeira-Classe/
├── .gitignore
├── .politica_de_privacidade.txt
├── AGENTS.md
├── content/
│   └── blog/
│       ├── anuncios-no-instagram-sem-landing-page-por-que-voce-esta-jogando-dinheiro-fora-no-trafego-pago.mdx
│       ├── como-aparecer-no-google-quando-buscarem-pelo-seu-servico-em-teresina.mdx
│       ├── como-aplicar-inteligencia-artificial-e-automacao-nos-processos-da-empresa.mdx
│       ├── como-uma-landing-page-rapida-aumenta-vendas-e-reduz-custo-anuncios.mdx
│       ├── desenvolvimento-de-sistemas-e-sites-em-teresina-piaui.mdx
│       ├── planejamento-digital-2027-5-passos-para-preparar-sua-empresa-em-teresina-para-vender-mais-logo-em-janeiro.mdx
│       ├── por-que-sua-empresa-precisa-de-um-sistema-sob-medida.mdx
│       ├── seguranca-de-dados-e-lgpd-no-desenvolvimento-de-sistemas-web.mdx
│       └── sistema-sob-medida-ou-software-pronto-qual-escolher.mdx
├── eslint.config.mjs
├── jsconfig.json
├── LICENSE
├── next.config.mjs
├── package-lock.json
├── package.json
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── img/
│   │   ├── banner/
│   │   │   ├── banner2x1.webp
│   │   │   ├── banner3x1.webp
│   │   │   └── banner4x5.webp
│   │   ├── banner_primeira_classe.jpg
│   │   ├── blog/
│   │   │   ├── anuncios-instagram-sem-landing-page.webp
│   │   │   ├── como-aparecer-no-google-teresina.webp
│   │   │   ├── desenvolvimento-sistemas-teresina.png
│   │   │   ├── desenvolvimento-sistemas-teresina.webp
│   │   │   ├── ia-automacao-processos-empresas.webp
│   │   │   ├── planejamento-digital-2027-teresina.webp
│   │   │   ├── seguranca-dados-lgpd-sistemas.webp
│   │   │   ├── sistema-sob-medida-vs-saas.webp
│   │   │   ├── sistemas-sob-medida.webp
│   │   │   └── velocidade-site-conversao.webp
│   │   ├── cardapio_ifpi.jpg
│   │   ├── favicon/
│   │   │   ├── primeira_classe16x16.png
│   │   │   ├── primeira_classe180x180.png
│   │   │   ├── primeira_classe192x192.png
│   │   │   ├── primeira_classe1x1.png
│   │   │   ├── primeira_classe32x32.png
│   │   │   ├── primeira_classe48x48.png
│   │   │   └── primeira_classe512x512.png
│   │   ├── findlog-logo-laranja.png
│   │   ├── Logo Tecnológico Primeira Classe.png
│   │   ├── logo_dois_primeira_classe.jpg
│   │   ├── logo-icone.png
│   │   ├── Logotipo tecnológico de crescimento azul e teal.png
│   │   └── time/
│   │       ├── foto_kaleo_abreu.webp
│   │       ├── foto_roberto_carlos.webp
│   │       ├── foto_sara_juliana.webp
│   │       ├── foto_william_sousa.webp
│   │       ├── foto-kaleo.jpeg
│   │       └── foto-sara.jpg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── README.md
└── src/
    ├── app/
    │   ├── apple-icon.png
    │   ├── blog/
    │   │   ├── [slug]/
    │   │   │   └── page.js
    │   │   └── page.js
    │   ├── criacao-landing-page-teresina/
    │   │   ├── landing-teresina.css
    │   │   ├── LandingPageTeresina.jsx
    │   │   ├── LandingPageTeresinaClient.jsx
    │   │   ├── lp-data.js
    │   │   ├── LpIcon.jsx
    │   │   └── page.js
    │   ├── equipe/
    │   │   └── [slug]/
    │   │       └── page.js
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── icon.png
    │   ├── layout.js
    │   ├── links/
    │   │   ├── links.css
    │   │   ├── LinksClient.jsx
    │   │   └── page.js
    │   ├── page.js
    │   ├── page.module.css
    │   ├── politica-de-privacidade/
    │   │   └── page.js
    │   ├── robots.js
    │   └── sitemap.js
    ├── components/
    │   ├── ContactForm.jsx
    │   ├── Footer.jsx
    │   ├── Hero.jsx
    │   ├── Navbar.jsx
    │   ├── Reveal.jsx
    │   ├── SiteChrome.jsx
    │   └── SolutionsBanner.jsx
    ├── data/
    │   └── team.js
    └── lib/
        ├── blogService.js
        ├── supabase.js
        └── teamService.js
```
©generated by [Project Tree Generator](https://woochanleee.github.io/project-tree-generator)```

---

## Como Executar Localmente

### 1. Pré-requisitos
- Node.js 18+ instalado
- Conta e projeto configurados no [Supabase](https://supabase.com/)

### 2. Instalação
Clone o repositório e instale as dependências:

```bash
git clone [https://github.com/primeiraclassedev/seu-repositorio.git](https://github.com/primeiraclassedev/seu-repositorio.git)
cd seu-repositorio
npm install
```

### 3. Variáveis de Ambiente
Crie um arquivo `.env.local` na raiz do projeto com as credenciais do seu projeto Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=[https://sua-url-do-projeto.supabase.co](https://sua-url-do-projeto.supabase.co)
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

### 4. Banco de Dados (Supabase)
Certifique-se de ter criado as tabelas `team_members`, `skills` e `member_skills` no SQL Editor do Supabase, habilitado as políticas de leitura pública (RLS) e concedido permissão `SELECT` para a role `anon`.

### 5. Iniciar o Servidor de Desenvolvimento
```bash
npm run dev
```
Acesse `http://localhost:3000` no navegador.

---

## Equipe

- **William Sousa** — Dev Full-Stack
- **Kaleo Abreu** — Dev Back-End
- **Sara Juliana** — Analista de Requisitos & QA
- **Roberto Carlos** — Dev Front-End & IA

---

## Licença

**Todos os direitos reservados.** Este repositório tem finalidade exclusivamente demonstrativa e institucional. É proibida a reprodução, distribuição ou utilização comercial do código-fonte, layout ou identidade visual sem autorização prévia por escrito da **Primeira Classe — Desenvolvimento de Sistemas**.
