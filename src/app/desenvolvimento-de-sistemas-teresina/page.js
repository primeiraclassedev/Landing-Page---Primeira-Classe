import SistemasTeresinaClient from "./SistemasTeresinaClient";
import "./sistemas-teresina.css";

export const metadata = {
  title: "Desenvolvimento de Sistemas Web Sob Medida em Teresina | Primeira Classe",
  description:
    "Automatize processos e elimine planilhas com sistemas web sob medida em Teresina. Engenharia de software moderna, segura (LGPD) e escalável para sua empresa.",
  keywords: [
    "desenvolvimento de sistemas em Teresina",
    "sistema web sob medida",
    "empresa de desenvolvimento de software Piauí",
    "automação de processos empresariais Teresina",
    "desenvolvimento de sistemas personalizados",
    "integração de sistemas e APIs",
    "Primeira Classe Desenvolvimento de Sistemas",
  ],
  alternates: {
    canonical: "https://primeiraclasse.dev.br/desenvolvimento-de-sistemas-teresina",
  },
  openGraph: {
    title: "Desenvolvimento de Sistemas Web Sob Medida em Teresina | Primeira Classe",
    description:
      "Transforme gargalos operacionais em eficiência com sistemas web, painéis administrativos e automações desenvolvidos sob medida para a realidade da sua empresa.",
    url: "https://primeiraclasse.dev.br/desenvolvimento-de-sistemas-teresina",
    siteName: "Primeira Classe — Desenvolvimento de Sistemas",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://primeiraclasse.dev.br/img/blog/desenvolvimento-sistemas-teresina.webp",
        width: 1200,
        height: 630,
        alt: "Primeira Classe — Desenvolvimento de Sistemas Web Sob Medida em Teresina",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function DesenvolvimentoDeSistemasTeresina() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        name: "Primeira Classe — Desenvolvimento de Sistemas",
        url: "https://primeiraclasse.dev.br/desenvolvimento-de-sistemas-teresina",
        image: "https://primeiraclasse.dev.br/img/logo-icone.png",
        description:
          "Engenharia de software e desenvolvimento de sistemas web sob medida, automação de processos, painéis gerenciais e integração de APIs em Teresina, Piauí.",
        areaServed: {
          "@type": "City",
          name: "Teresina",
          containedInPlace: {
            "@type": "State",
            name: "Piauí",
          },
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Teresina",
          addressRegion: "PI",
          addressCountry: "BR",
        },
        knowsAbout: [
          "Desenvolvimento de Sistemas Web",
          "Engenharia de Software",
          "Automação de Processos",
          "Integração de APIs",
          "Bancos de Dados Relacionais",
          "Segurança da Informação e LGPD",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Quando vale a pena contratar um sistema sob medida em vez de um software pronto?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Um sistema sob medida vale a pena quando softwares prontos exigem adaptações manuais constantes, cobram mensalidades altas por usuário ou não atendem às regras específicas da sua operação. Com um sistema personalizado, a tecnologia se molda ao fluxo real da empresa e pertence ao seu negócio.",
            },
          },
          {
            "@type": "Question",
            name: "Como funciona o processo de levantamento de requisitos e orçamento?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Iniciamos com uma reunião de diagnóstico para mapear os processos atuais, gargalos e objetivos da empresa. A partir desse escopo técnico, definimos as etapas de entrega, arquitetura recomendada e investimento transparente antes de iniciar o desenvolvimento.",
            },
          },
          {
            "@type": "Question",
            name: "Os sistemas desenvolvidos seguem boas práticas de segurança e LGPD?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sim. Aplicamos controle granular de permissões por perfil de usuário, criptografia de credenciais, backups automatizados e rastreabilidade de ações em conformidade com a Lei Geral de Proteção de Dados (LGPD).",
            },
          },
          {
            "@type": "Question",
            name: "É possível integrar o novo sistema com ferramentas que a empresa já utiliza?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sim. Desenvolvemos e consumimos APIs REST para conectar o sistema web ao WhatsApp, gateways de pagamento, emissão de notas fiscais, ERPs e planilhas existentes, eliminando digitação duplicada.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SistemasTeresinaClient />
    </>
  );
}