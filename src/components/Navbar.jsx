"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/#inicio", hash: "inicio", label: "Início" },
  { href: "/#servicos", hash: "servicos", label: "Serviços" },
  { href: "/#diferenciais", hash: "diferenciais", label: "Diferenciais" },
  { href: "/#equipe", hash: "equipe", label: "Equipe" },
  { href: "/#contato", hash: "contato", label: "Contato" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Só calcula seção ativa por scroll se estiver na Home
      if (!isHome) {
        if (pathname.startsWith("/equipe")) {
          setActiveSection("equipe");
        } else {
          setActiveSection("");
        }
        return;
      }

      const sections = document.querySelectorAll("main section[id]");
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(section.getAttribute("id"));
        }
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, pathname]);

  const handleLinkClick = (e, hash) => {
    setMenuOpen(false);

    // Se já estiver na Home, faz o scroll suave compensando a altura da navbar
    if (isHome) {
      const element = document.getElementById(hash);
      if (element) {
        e.preventDefault();
        const navbarHeight = navRef.current ? navRef.current.offsetHeight : 0;
        const offsetPosition =
          element.getBoundingClientRect().top + window.scrollY - navbarHeight;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }
    // Se estiver em outra rota (ex: /equipe/william-sousa), o <Link href="/#...">
    // navega naturalmente para a Home e rola até a âncora.
  };

  return (
    <header>
      <nav
        ref={navRef}
        className={`navbar navbar-expand-lg fixed-top navbar-custom ${scrolled ? "scrolled" : ""}`}
        id="mainNavbar"
      >
        <div className="container">
          <Link
            className="navbar-brand brand"
            href="/#inicio"
            onClick={(e) => handleLinkClick(e, "inicio")}
          >
            {!logoError && (
              <img
                src="/img/Logotipo tecnológico de crescimento azul e teal.png"
                alt="Primeira Classe"
                className="brand-logo"
                onError={() => setLogoError(true)}
              />
            )}
            <span className="brand-text">
              <strong>Primeira Classe</strong>
              <small>Desenvolvimento de Sistemas</small>
            </span>
          </Link>

          <button
            className="navbar-toggler custom-toggler"
            type="button"
            aria-controls="navbarMenu"
            aria-expanded={menuOpen}
            aria-label="Abrir menu de navegação"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
          </button>

          <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`} id="navbarMenu">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              {NAV_ITEMS.map((item) => (
                <li className="nav-item" key={item.href}>
                  <Link
                    className={`nav-link ${activeSection === item.hash ? "active" : ""}`}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.hash)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

              <li className="nav-item ms-lg-2">
                <a
                  href="https://wa.me/5586988978435"
                  className="btn btn-primary-custom btn-navbar"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-whatsapp"></i>
                  Fale no WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}