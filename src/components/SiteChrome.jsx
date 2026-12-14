"use client";

// Envolve o "chrome" global do site (Navbar, Footer, WhatsApp flutuante etc.)
// e o oculta nas rotas de landing page, que têm header/rodapé próprios
// e não devem oferecer links de fuga.

import { usePathname } from "next/navigation";

// Adicione aqui futuras landing pages isoladas.
const ROUTES_WITHOUT_CHROME = ["/criacao-landing-page-teresina"];

export function isChromeless(pathname) {
  if (!pathname) return false;
  return ROUTES_WITHOUT_CHROME.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  if (isChromeless(pathname)) return null;
  return children;
}
