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
├── public/
│   └── img/                     # Logotipos, favicons e fotos da equipe
├── src/
│   ├── app/
│   │   ├── equipe/[slug]/       # Rota dinâmica de perfil profissional com SEO individual
│   │   ├── links/               # Página de links rápidos com tema claro/escuro
│   │   ├── globals.css          # Estilos globais e importação do Bootstrap
│   │   ├── layout.js            # Metadados globais, fontes, GTM e JSON-LD institucional
│   │   ├── page.js              # Página inicial (Landing Page)
│   │   └── sitemap.js           # Geração automática de sitemap.xml
│   ├── components/
│   │   ├── ContactForm.jsx      # Formulário com validação e máscara de telefone
│   │   ├── Footer.jsx           # Rodapé institucional e botão flutuante do WhatsApp
│   │   ├── Hero.jsx             # Seção principal com mockup 3D interativo
│   │   ├── Navbar.jsx           # Navegação responsiva com detecção de rota e seção ativa
│   │   └── Reveal.jsx           # Animações de entrada via IntersectionObserver
│   └── lib/
│       ├── supabase.js          # Cliente de conexão com o Supabase
│       └── teamService.js       # Consultas cacheadas ao banco de dados
└── .env.local                   # Variáveis de ambiente (não versionado)
```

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
