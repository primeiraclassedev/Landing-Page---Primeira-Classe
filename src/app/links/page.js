import { Inter, Sora } from "next/font/google";
import LinksClient from "./LinksClient";
import "./links.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

export const metadata = {
  title: "Links | Primeira Classe — Desenvolvimento de Sistemas",
  description:
    "Sistemas, sites e aplicativos sob medida. Acesse nossos projetos, portfólio e canais de atendimento direto da Primeira Classe.",
  alternates: {
    canonical: "https://www.primeiraclasse.dev.br/links",
  },
  openGraph: {
    type: "website",
    title: "Primeira Classe — Desenvolvimento de Sistemas",
    description: "Sistemas, sites e aplicativos sob medida. Sua ideia merece primeira classe.",
    url: "https://www.primeiraclasse.dev.br/links",
    images: [{ url: "https://www.primeiraclasse.dev.br/img/logo-horizontal.png" }],
  },
};

export default function LinksPage() {
  return (
    <div className={`${inter.variable} ${sora.variable}`}>
      <LinksClient />
    </div>
  );
} 