import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-primary",
});

export const metadata = {
  title: "Primeira Classe | Desenvolvimento de Sistemas",
  description:
    "Primeira Classe - Desenvolvimento de Sistemas. Criamos sistemas web, sites modernos, aplicativos e soluções digitais sob medida para transformar negócios.",
  keywords: [
    "desenvolvimento de sistemas",
    "desenvolvimento web",
    "sites",
    "aplicativos",
    "software sob medida",
    "Primeira Classe",
  ],
  authors: [{ name: "Primeira Classe - Desenvolvimento de Sistemas" }],
  icons: {
    icon: [
      { url: "/img/favicon/primeira_classe32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/img/favicon/primeira_classe192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/img/favicon/primeira_classe180x180.png",
  },
  openGraph: {
    type: "website",
    siteName: "Primeira Classe",
    title: "Primeira Classe | Desenvolvimento de Sistemas",
    description:
      "Primeira Classe - Desenvolvimento de Sistemas. Criamos sistemas web, sites, aplicativos e soluções digitais para seu negócio.",
    url: "https://primeiraclasse.dev.br/",
    locale: "pt_BR",
    images: [
      {
        url: "https://raw.githubusercontent.com/willianjonhy05/primeiraclassev2/refs/heads/main/img/banner_primeira_classe.jpg",
        width: 1200,
        height: 630,
        type: "image/jpg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@primeiraclassedev",
    title: "Primeira Classe | Desenvolvimento de Sistemas",
    description:
      "Primeira Classe - Desenvolvimento de Sistemas. Criamos sistemas web, sites, aplicativos e soluções digitais para seu negócio.",
    images: [
      "https://raw.githubusercontent.com/willianjonhy05/primeiraclassev2/refs/heads/main/img/banner_primeira_classe.jpg",
    ],
  },
};

export const viewport = {
  themeColor: "#0C2036",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://primeiraclasse.dev.br/#organization",
        name: "Primeira Classe Desenvolvimento de Sistemas",
        alternateName: "Primeira Classe",
        url: "https://primeiraclasse.dev.br",
        logo: {
          "@type": "ImageObject",
          url: "https://primeiraclasse.dev.br/assets/logo.png",
        },
        description:
          "Empresa especializada no desenvolvimento de sistemas online, aplicações web sob medida, APIs e plataformas corporativas de alta performance.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Teresina",
          addressRegion: "PI",
          addressCountry: "BR",
        },
        areaServed: {
          "@type": "Country",
          name: "Brasil",
        },
        founder: [
          {
            "@type": "Person",
            "@id": "https://primeiraclasse.dev.br/#johny-william",
            name: "Johny William Pereira de Sousa",
            alternateName: ["William Sousa", "Johny William", "Johny William Pereira de Sousa"],
            jobTitle: "Co-fundador, Jornalista & Desenvolvedor Web",
            url: "https://primeiraclasse.dev.br",
            alumniOf: [
              { "@type": "CollegeOrUniversity", name: "Universidade Federal do Piauí" },
              { "@type": "CollegeOrUniversity", name: "Instituto Federal do Piauí" },
            ],
            worksFor: { "@id": "https://primeiraclasse.dev.br/#organization" },
            sameAs: [
              "https://github.com/willianjonhy05",
              "https://www.instagram.com/euwilliamsousa/",
              "https://www.linkedin.com/in/johny-william-326854116/",
            ],
          },
          {
            "@type": "Person",
            "@id": "https://primeiraclasse.dev.br/#kaleo-cordeiro",
            name: "Kaleo Cordeiro de Abreu",
            alternateName: ["Kaleo Cordeiro", "Kaleo Abreu", "Kaleo Cordeiro de Abreu"],
            jobTitle: "Co-fundador & Desenvolvedor de Sistemas",
            worksFor: { "@id": "https://primeiraclasse.dev.br/#organization" },
            sameAs: ["https://github.com/Kaleo-Abreu"],
          },
          {
            "@type": "Person",
            "@id": "https://primeiraclasse.dev.br/#roberto-carlos",
            name: "Roberto Carlos Cavalcante Lima Filho",
            alternateName: ["Roberto Carlos", "Roberto Carlos Cavalcante", "Roberto Carlos Cavalcante Lima Filho"],
            jobTitle: "Co-fundador & Desenvolvedor de Sistemas",
            worksFor: { "@id": "https://primeiraclasse.dev.br/#organization" },
            sameAs: ["https://github.com/Crvg07"],
          },
        ],
        member: [
          {
            "@type": "Person",
            "@id": "https://primeiraclasse.dev.br/#sara-juliana",
            name: "Sara Juliana Lima Ferreira",
            alternateName: ["Sara Juliana", "Sara Juliana Lima", "Sara Juliana Lima Ferreira"],
            jobTitle: "Analista de Requisitos & QA",
            worksFor: { "@id": "https://primeiraclasse.dev.br/#organization" },
          },
        ],
        knowsAbout: [
          "Desenvolvimento Web",
          "Sistemas Online Sob Medida",
          "Engenharia de Software",
          "Desenvolvimento de APIs",
          "Aplicações Mobile",
          "Arquitetura de Software",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://primeiraclasse.dev.br/#website",
        url: "https://primeiraclasse.dev.br",
        name: "Primeira Classe | Sistemas Online de Alta Performance",
        description:
          "Desenvolvimento de sistemas online, plataformas corporativas e soluções digitais sob medida.",
        publisher: { "@id": "https://primeiraclasse.dev.br/#organization" },
        inLanguage: "pt-BR",
      },
      {
        "@type": "Service",
        "@id": "https://primeiraclasse.dev.br/#service",
        serviceType: "Desenvolvimento de Sistemas Web e Software Sob Medida",
        provider: { "@id": "https://primeiraclasse.dev.br/#organization" },
        areaServed: { "@type": "Country", name: "Brasil" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Soluções Digitais Primeira Classe",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sistemas Web Customizados" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "APIs e Microsserviços" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Plataformas Corporativas e Portais" } },
          ],
        },
      },
    ],
  };

  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TLBF3N2T"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        {children}
      </body>
    </html>
  );
}