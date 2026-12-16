import ServicePage from "../../components/ServicePage";
import { SITE_URL, PAGE_URL, WHATSAPP_DISPLAY, serviceData } from "./service-data";
import "../criacao-landing-page-teresina/landing-teresina.css";

const TITLE = "Desenvolvimento de Sistemas Web Sob Medida em Teresina | Primeira Classe";
const DESCRIPTION = "Automatize processos e elimine planilhas com sistemas web sob medida em Teresina. Engenharia de software moderna, segura (LGPD) e escalável para sua empresa.";
const OG_IMAGE = `${SITE_URL}/img/blog/desenvolvimento-sistemas-teresina.webp`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "desenvolvimento de sistemas em Teresina",
    "sistema web sob medida",
    "empresa de desenvolvimento de software Piauí",
    "automação de processos empresariais Teresina",
    "desenvolvimento de sistemas personalizados",
    "integração de sistemas e APIs",
    "Primeira Classe Desenvolvimento de Sistemas"
],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: "Transforme gargalos operacionais em eficiência com sistemas web, painéis administrativos e automações desenvolvidos sob medida para a realidade da sua empresa.",
    url: PAGE_URL,
    siteName: "Primeira Classe",
    locale: "pt_BR",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Primeira Classe — Desenvolvimento de Sistemas Web Sob Medida em Teresina" }],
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
      description: "Engenharia de software e desenvolvimento de sistemas web sob medida, automação de processos, painéis gerenciais e integração de APIs em Teresina, Piauí.",
      address: { "@type": "PostalAddress", addressLocality: "Teresina", addressRegion: "PI", addressCountry: "BR" },
      areaServed: { "@type": "City", name: "Teresina", containedInPlace: { "@type": "State", name: "Piauí" } },
      knowsAbout: ["Desenvolvimento de Sistemas Web", "Engenharia de Software", "Automação de Processos", "Integração de APIs", "Bancos de Dados Relacionais", "Segurança da Informação e LGPD"],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Desenvolvimento de Sistemas Web Sob Medida em Teresina",
      serviceType: "Desenvolvimento de sistemas web sob medida",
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
          { "@type": "ListItem", position: 2, name: "Desenvolvimento de Sistemas em Teresina", item: PAGE_URL },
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

export default function DesenvolvimentoDeSistemasTeresina() {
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
