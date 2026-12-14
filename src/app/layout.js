import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-primary",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.primeiraclasse.dev.br"),
  title: {
    default: "Primeira Classe | Desenvolvimento de Sistemas",
    template: "%s | Primeira Classe",
  },
  description:
    "Primeira Classe - Desenvolvimento de Sistemas. Criamos sistemas web, sites modernos, aplicativos e soluções digitais sob medida para transformar negócios.",
    applicationName: "Primeira Classe",
  keywords: [
    "desenvolvimento de sistemas",
    "desenvolvimento web",
    "sites",
    "aplicativos",
    "software sob medida",
    "Primeira Classe",
  ],
  authors: [
    { name: "Johny William Pereira de Sousa", url: "https://www.primeiraclasse.dev.br" },
    { name: "Kaleo Cordeiro de Abreu" },
    { name: "Roberto Carlos Cavalcante Lima Filho" },
  ],
  creator: "Primeira Classe Desenvolvimento de Sistemas",
  publisher: "Primeira Classe Desenvolvimento de Sistemas",
  category: "Technology",
  alternates: {
    canonical: "https://www.primeiraclasse.dev.br",
  },
  icons: {
    icon: [
      { url: "/img/favicon/primeira_classe16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/img/favicon/primeira_classe32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/img/favicon/primeira_classe48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/img/favicon/primeira_classe180x180.png", sizes: "180x180", type: "image/png" },
      { url: "/img/favicon/primeira_classe192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/img/favicon/primeira_classe512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/img/favicon/primeira_classe180x180.png",
  },
  openGraph: {
    type: "website",
    siteName: "Primeira Classe",
    title: "Primeira Classe | Desenvolvimento de Sistemas",
    description:
      "Primeira Classe - Desenvolvimento de Sistemas. Criamos sistemas web, sites, aplicativos e soluções digitais para seu negócio.",
    url: "https://www.primeiraclasse.dev.br",
    locale: "pt_BR",
    images: [
      {
        // Recomendo mover para /public/img/banner_primeira_classe.jpg
        url: "/img/banner_primeira_classe.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Primeira Classe - Desenvolvimento de Sistemas",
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
      "/img/banner_primeira_classe.jpg",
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
        "@id": "https://www.primeiraclasse.dev.br/#organization",
        name: "Primeira Classe Desenvolvimento de Sistemas",
        alternateName: "Primeira Classe",
        url: "https://www.primeiraclasse.dev.br",
        logo: {
          "@type": "ImageObject",
          url: "https://www.primeiraclasse.dev.br/img/Logotipo%20tecnol%C3%B3gico%20de%20crescimento%20azul%20e%20teal.png",
        },
        description:
          "Empresa especializada no desenvolvimento de sistemas online, aplicações web sob medida, APIs e plataformas corporativas de alta performance.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Teresina",
          addressRegion: "PI",
          addressCountry: "BR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -5.0892,
          longitude: -42.8019,
        },
        areaServed: [
          { "@type": "City", name: "Teresina" },
          { "@type": "State", name: "Piauí" },
          { "@type": "Country", name: "Brasil" },
        ],
        knowsLanguage: "pt-BR",
        // Adicione aqui o Instagram, LinkedIn ou GitHub oficial da empresa
        sameAs: [
          "https://github.com/primeiraclassedev",
          "https://www.instagram.com/primeiraclassedev/",
        ],
        founder: [
          {
            "@type": "Person",
            "@id": "https://www.primeiraclasse.dev.br/equipe/johny-william-pereira-de-sousa",
            name: "Johny William Pereira de Sousa",
            alternateName: ["William Sousa", "Johny William"],
            jobTitle: "Co-fundador, Jornalista & Desenvolvedor Web",
            url: "https://www.primeiraclasse.dev.br",
            alumniOf: [
              { "@type": "CollegeOrUniversity", name: "Universidade Federal do Piauí" },
              { "@type": "CollegeOrUniversity", name: "Instituto Federal do Piauí" },
            ],
            worksFor: { "@id": "https://www.primeiraclasse.dev.br/#organization" },
            sameAs: [
              "https://github.com/willianjonhy05",
              "https://www.instagram.com/euwilliamsousa/",
              "https://www.linkedin.com/in/johny-william-326854116/",
            ],
          },
          {
            "@type": "Person",
            "@id": "https://www.primeiraclasse.dev.br/equipe/kaleo-cordeiro-de-abreu",
            name: "Kaleo Cordeiro de Abreu",
            alternateName: ["Kaleo Cordeiro", "Kaleo Abreu"],
            jobTitle: "Co-fundador & Desenvolvedor de Sistemas",
            worksFor: { "@id": "https://www.primeiraclasse.dev.br/#organization" },
            sameAs: ["https://github.com/Kaleo-Abreu"],
          },
          {
            "@type": "Person",
            "@id": "https://www.primeiraclasse.dev.br/equipe/roberto-carlos-cavalcante-lima-filho",
            name: "Roberto Carlos Cavalcante Lima Filho",
            alternateName: ["Roberto Carlos", "Roberto Carlos Cavalcante"],
            jobTitle: "Co-fundador & Desenvolvedor de Sistemas",
            worksFor: { "@id": "https://www.primeiraclasse.dev.br/#organization" },
            sameAs: ["https://github.com/Crvg07"],
          },
        ],
        member: [
          {
            "@type": "Person",
            "@id": "https://www.primeiraclasse.dev.br/equipe/sara-juliana-lima-ferreira",
            name: "Sara Juliana Lima Ferreira",
            alternateName: ["Sara Juliana", "Sara Juliana Lima"],
            jobTitle: "Analista de Requisitos & QA",
            worksFor: { "@id": "https://www.primeiraclasse.dev.br/#organization" },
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
        "@id": "https://www.primeiraclasse.dev.br/#website",
        url: "https://www.primeiraclasse.dev.br",
        name: "Primeira Classe | Sistemas Online de Alta Performance",
        description:
          "Desenvolvimento de sistemas online, plataformas corporativas e soluções digitais sob medida.",
        publisher: { "@id": "https://www.primeiraclasse.dev.br/#organization" },
        inLanguage: "pt-BR",
      },
      {
        "@type": "Service",
        "@id": "https://www.primeiraclasse.dev.br/#service",
        serviceType: "Desenvolvimento de Sistemas Web e Software Sob Medida",
        provider: { "@id": "https://www.primeiraclasse.dev.br/#organization" },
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
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={inter.className}>
        {/* Google Tag Manager (Script oficial) */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-TLBF3N2T');
          `}
        </Script>

        {/* Google Tag Manager (noscript fallback) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TLBF3N2T"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {children}
      </body>
    </html>
  );
}
