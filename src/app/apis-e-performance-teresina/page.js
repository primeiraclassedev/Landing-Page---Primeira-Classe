import ApisPerformanceClient from "./ApisPerformanceClient";
import "./apis-performance.css";

export const metadata = {
  title: "APIs, Integrações e Performance Web em Teresina | Primeira Classe",
  description:
    "Integramos plataformas, conectamos sistemas e otimizamos aplicações em Teresina para oferecer velocidade, estabilidade e eficiência operacional ao seu negócio.",
  keywords: [
    "integração de sistemas e APIs em Teresina",
    "desenvolvimento de API REST",
    "otimização de performance web",
    "conectar sistemas empresariais Piauí",
    "melhorar velocidade de site e sistema",
    "automação com webhooks e APIs",
    "Primeira Classe Desenvolvimento de Sistemas",
  ],
  alternates: {
    canonical: "https://primeiraclasse.dev.br/apis-e-performance-teresina",
  },
  openGraph: {
    title: "APIs, Integrações e Performance Web em Teresina | Primeira Classe",
    description:
      "Integramos plataformas, conectamos sistemas e otimizamos aplicações para oferecer velocidade, estabilidade e eficiência.",
    url: "https://primeiraclasse.dev.br/apis-e-performance-teresina",
    siteName: "Primeira Classe — Desenvolvimento de Sistemas",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://primeiraclasse.dev.br/img/banner_primeira_classe.jpg",
        width: 1200,
        height: 630,
        alt: "Primeira Classe — Integração de APIs e Otimização de Performance em Teresina",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ApisEPerformanceTeresina() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        name: "Primeira Classe — Desenvolvimento de Sistemas",
        url: "https://primeiraclasse.dev.br/apis-e-performance-teresina",
        image: "https://primeiraclasse.dev.br/img/logo-icone.png",
        description:
          "Desenvolvimento e integração de APIs, conexão entre plataformas empresariais e otimização de performance de sites, bancos de dados e aplicações web em Teresina, Piauí.",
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
          "Desenvolvimento de APIs REST",
          "Integração de Sistemas e Webhooks",
          "Otimização de Performance Web e Core Web Vitals",
          "Otimização de Consultas SQL e PostgreSQL",
          "Arquitetura Backend Escalável",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "O que é integração via API e como ela reduz custos operacionais?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Uma API (Interface de Programação de Aplicações) funciona como uma ponte segura que permite que diferentes sistemas troquem dados automaticamente em tempo real. Isso elimina a necessidade de exportar planilhas ou redigitar informações manualmente entre ferramentas de vendas, financeiro, estoque e atendimento.",
            },
          },
          {
            "@type": "Question",
            name: "Quais plataformas e ferramentas podem ser integradas?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Integramos sistemas internos com gateways de pagamento (Pix, cartão, boleto), APIs do WhatsApp, ERPs, CRMs, plataformas de e-commerce, emissão de notas fiscais e bancos de dados legados.",
            },
          },
          {
            "@type": "Question",
            name: "Como a otimização de performance melhora os resultados de um site ou sistema?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A otimização reduz o tempo de resposta do servidor, acelera consultas ao banco de dados e melhora os indicadores de Core Web Vitals. Na prática, sites rápidos diminuem a taxa de abandono de visitantes no celular, melhoram o ranqueamento no Google e aumentam a produtividade da equipe interna.",
            },
          },
          {
            "@type": "Question",
            name: "Vocês otimizam sistemas e sites que já foram desenvolvidos por outra equipe?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sim. Realizamos uma auditoria técnica de gargalos (código, requisições, cache, banco de dados e hospedagem) para diagnosticar o que está causando lentidão ou instabilidade e aplicar correções estruturadas sem interromper sua operação.",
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
      <ApisPerformanceClient />
    </>
  );
}