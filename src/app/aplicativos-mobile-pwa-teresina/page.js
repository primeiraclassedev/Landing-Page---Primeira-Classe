import ServicePage from "../../components/ServicePage";
import { SITE_URL, PAGE_URL, WHATSAPP_DISPLAY, serviceData } from "./service-data";
import "../criacao-landing-page-teresina/landing-teresina.css";

const TITLE = "Aplicativos Mobile e PWA Sob Medida em Teresina | Primeira Classe";
const DESCRIPTION = "Conecte sua empresa aos clientes pelo celular com Aplicativos Mobile e PWA sob medida em Teresina. Rapidez, notificações push e experiência mobile-first.";
const OG_IMAGE = `${SITE_URL}/img/banner_primeira_classe.jpg`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "desenvolvimento de aplicativos em Teresina",
    "aplicativos mobile e PWA",
    "Progressive Web App para empresas",
    "criar aplicativo para meu negócio Teresina",
    "desenvolvimento mobile Piauí",
    "aplicativo web instalável",
    "Primeira Classe Desenvolvimento de Sistemas"
],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: "Soluções mobile-first e aplicativos que conectam sua empresa aos clientes com praticidade, mobilidade e excelente experiência.",
    url: PAGE_URL,
    siteName: "Primeira Classe",
    locale: "pt_BR",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Primeira Classe — Desenvolvimento de Aplicativos Mobile e PWA em Teresina" }],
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
      description: "Desenvolvimento de aplicativos mobile e Progressive Web Apps (PWA) sob medida para empresas, clínicas, comércios e empreendedores em Teresina, Piauí.",
      address: { "@type": "PostalAddress", addressLocality: "Teresina", addressRegion: "PI", addressCountry: "BR" },
      areaServed: { "@type": "City", name: "Teresina", containedInPlace: { "@type": "State", name: "Piauí" } },
      knowsAbout: ["Desenvolvimento de Aplicativos Mobile", "Progressive Web Apps (PWA)", "Design Mobile-First", "Notificações Push", "Integração com WhatsApp e APIs"],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Aplicativos Mobile e PWA Sob Medida em Teresina",
      serviceType: "Desenvolvimento de aplicativos mobile e PWA",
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
          { "@type": "ListItem", position: 2, name: "Aplicativos Mobile e PWA em Teresina", item: PAGE_URL },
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

export default function AplicativosMobilePwaTeresina() {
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
