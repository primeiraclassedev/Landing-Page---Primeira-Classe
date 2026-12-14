import LandingPageTeresina from "./LandingPageTeresina";
import {
  SITE_URL,
  PAGE_URL,
  WHATSAPP_DISPLAY,
  faqs,
} from "./lp-data";
import "./landing-teresina.css";

const TITLE = "Criação de Landing Page e Site Profissional em Teresina | Primeira Classe";
const DESCRIPTION =
  "Landing pages e páginas institucionais rápidas, otimizadas para o Google e integradas ao WhatsApp para empresas e profissionais liberais de Teresina e do Piauí.";
const OG_IMAGE = `${SITE_URL}/img/blog/desenvolvimento-sistemas-teresina.png`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "criação de landing page em Teresina",
    "criar site profissional Teresina",
    "desenvolvimento de sites Piauí",
    "landing page para empresas",
    "landing page para clínicas e médicos Teresina",
    "site para advogados e profissionais liberais",
    "Primeira Classe Desenvolvimento de Sistemas",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description:
      "Páginas rápidas, modernas e focadas em conversão no WhatsApp para empresas e profissionais liberais de Teresina e do Piauí.",
    url: PAGE_URL,
    siteName: "Primeira Classe — Desenvolvimento de Sistemas",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Primeira Classe — Criação de Landing Page em Teresina",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport = {
  themeColor: "#0C2036",
};

const ORG_ID = `${SITE_URL}/#organization`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: "Primeira Classe — Desenvolvimento de Sistemas",
      url: SITE_URL,
      logo: `${SITE_URL}/img/logo-icone.png`,
      image: OG_IMAGE,
      telephone: WHATSAPP_DISPLAY,
      description:
        "Desenvolvimento de landing pages de alta conversão, páginas institucionais e sistemas web para empresas e profissionais liberais em Teresina, Piauí.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Teresina",
        addressRegion: "PI",
        addressCountry: "BR",
      },
      areaServed: {
        "@type": "City",
        name: "Teresina",
        containedInPlace: { "@type": "State", name: "Piauí" },
      },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Criação de Landing Page e Página Institucional em Teresina",
      serviceType: "Criação de landing page",
      url: PAGE_URL,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "City", name: "Teresina" },
      description: DESCRIPTION,
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "pt-BR",
      about: { "@id": `${PAGE_URL}#service` },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Criação de Landing Page em Teresina",
            item: PAGE_URL,
          },
        ],
      },
    },
    {
      // Gerado a partir do mesmo array exibido na página:
      // o FAQ estruturado nunca diverge do FAQ visível.
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function CriacaoLandingPageTeresina() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escapa "<" para impedir fechamento prematuro da tag <script>.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <LandingPageTeresina />
    </>
  );
}
