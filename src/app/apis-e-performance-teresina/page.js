import ServicePage from "../../components/ServicePage";
import { SITE_URL, PAGE_URL, WHATSAPP_DISPLAY, serviceData } from "./service-data";
import "../criacao-landing-page-teresina/landing-teresina.css";

const TITLE = "APIs, Integrações e Performance Web em Teresina | Primeira Classe";
const DESCRIPTION = "Integramos plataformas, conectamos sistemas e otimizamos aplicações em Teresina para oferecer velocidade, estabilidade e eficiência operacional ao seu negócio.";
const OG_IMAGE = `${SITE_URL}/img/banner_primeira_classe.jpg`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "integração de sistemas e APIs em Teresina",
    "desenvolvimento de API REST",
    "otimização de performance web",
    "conectar sistemas empresariais Piauí",
    "melhorar velocidade de site e sistema",
    "automação com webhooks e APIs",
    "Primeira Classe Desenvolvimento de Sistemas"
],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: "Integramos plataformas, conectamos sistemas e otimizamos aplicações para oferecer velocidade, estabilidade e eficiência.",
    url: PAGE_URL,
    siteName: "Primeira Classe",
    locale: "pt_BR",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Primeira Classe — Integração de APIs e Otimização de Performance em Teresina" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

export const viewport = { themeColor: "#0C2036" };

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
      description: "Desenvolvimento e integração de APIs, conexão entre plataformas empresariais e otimização de performance de sites, bancos de dados e aplicações web em Teresina, Piauí.",
      address: { "@type": "PostalAddress", addressLocality: "Teresina", addressRegion: "PI", addressCountry: "BR" },
      areaServed: { "@type": "City", name: "Teresina", containedInPlace: { "@type": "State", name: "Piauí" } },
      knowsAbout: ["Desenvolvimento de APIs REST", "Integração de Sistemas", "Otimização de Performance Web", "Core Web Vitals", "Banco de Dados e Cache"],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "APIs, Integrações e Performance Web em Teresina",
      serviceType: "Integração de APIs e otimização de performance",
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
          { "@type": "ListItem", position: 2, name: "APIs e Performance em Teresina", item: PAGE_URL },
        ],
      },
    },
    {
      // Mesmo array exibido na página: FAQ estruturado = FAQ visível.
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: serviceData.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function ApisEPerformanceTeresina() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ServicePage data={serviceData} />
    </>
  );
}
