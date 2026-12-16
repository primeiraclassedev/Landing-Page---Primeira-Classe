import AplicativosTeresinaClient from "./AplicativosTeresinaClient";
import "./aplicativos-teresina.css";

export const metadata = {
  title: "Aplicativos Mobile e PWA Sob Medida em Teresina | Primeira Classe",
  description:
    "Conecte sua empresa aos clientes pelo celular com Aplicativos Mobile e PWA sob medida em Teresina. Rapidez, notificações push e experiência mobile-first.",
  keywords: [
    "desenvolvimento de aplicativos em Teresina",
    "aplicativos mobile e PWA",
    "Progressive Web App para empresas",
    "criar aplicativo para meu negócio Teresina",
    "desenvolvimento mobile Piauí",
    "aplicativo web instalável",
    "Primeira Classe Desenvolvimento de Sistemas",
  ],
  alternates: {
    canonical: "https://primeiraclasse.dev.br/aplicativos-mobile-pwa-teresina",
  },
  openGraph: {
    title: "Aplicativos Mobile e PWA Sob Medida em Teresina | Primeira Classe",
    description:
      "Soluções mobile-first e aplicativos que conectam sua empresa aos clientes com praticidade, mobilidade e excelente experiência.",
    url: "https://primeiraclasse.dev.br/aplicativos-mobile-pwa-teresina",
    siteName: "Primeira Classe — Desenvolvimento de Sistemas",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://primeiraclasse.dev.br/img/banner_primeira_classe.jpg",
        width: 1200,
        height: 630,
        alt: "Primeira Classe — Desenvolvimento de Aplicativos Mobile e PWA em Teresina",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AplicativosMobilePwaTeresina() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        name: "Primeira Classe — Desenvolvimento de Sistemas",
        url: "https://primeiraclasse.dev.br/aplicativos-mobile-pwa-teresina",
        image: "https://primeiraclasse.dev.br/img/logo-icone.png",
        description:
          "Desenvolvimento de aplicativos mobile e Progressive Web Apps (PWA) sob medida para empresas, clínicas, comércios e empreendedores em Teresina, Piauí.",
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
          "Desenvolvimento de Aplicativos Mobile",
          "Progressive Web Apps (PWA)",
          "Design Mobile-First",
          "Notificações Push",
          "Integração com WhatsApp e APIs",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "O que é um PWA (Progressive Web App) e como ele funciona no celular?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Um PWA (Progressive Web App) é uma aplicação web moderna que funciona como um aplicativo no smartphone. O cliente acessa pelo navegador e pode instalar o ícone da sua empresa diretamente na tela inicial do Android ou iPhone, com carregamento rápido, navegação fluida e suporte a notificações.",
            },
          },
          {
            "@type": "Question",
            name: "Qual a vantagem do PWA em relação a um aplicativo tradicional de loja?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "O PWA reduz custos e prazos de desenvolvimento porque utiliza uma única base de código para Android, iOS e computador, dispensa taxas anuais e aprovações demoradas das lojas de aplicativos e não exige que o cliente ocupe memória baixando arquivos pesados.",
            },
          },
          {
            "@type": "Question",
            name: "Para quais tipos de negócios um aplicativo ou PWA é mais indicado?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "É ideal para clínicas e consultórios com agendamento recorrente, comércios e deliveries que desejam canal próprio sem comissões abusivas, academias, escolas, clubes de assinatura e empresas com equipes externas em campo.",
            },
          },
          {
            "@type": "Question",
            name: "O aplicativo pode enviar notificações e integrar com WhatsApp e pagamentos?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sim. Desenvolvemos notificações push para lembrar agendamentos e divulgar ofertas, além de integrações via API com WhatsApp, Pix, cartão de crédito e painéis administrativos web.",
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
      <AplicativosTeresinaClient />
    </>
  );
}