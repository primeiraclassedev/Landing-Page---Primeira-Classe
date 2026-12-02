"use client";
import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { href: "#inicio", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#equipe", label: "Equipe" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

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
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e, target) => {
    if (!target.startsWith("#")) return;
    e.preventDefault();

    const element = document.querySelector(target);
    if (element) {
      const navbarHeight = navRef.current ? navRef.current.offsetHeight : 0;
      const offsetPosition = element.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <header>
      <nav
        ref={navRef}
        className={`navbar navbar-expand-lg fixed-top navbar-custom ${scrolled ? "scrolled" : ""}`}
        id="mainNavbar"
      >
        <div className="container">
          <a
            className="navbar-brand brand"
            href="#inicio"
            onClick={(e) => handleLinkClick(e, "#inicio")}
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
          </a>

          <button
            className="navbar-toggler custom-toggler"
            type="button"
            aria-controls="navbarMenu"
            aria-expanded={menuOpen}
            aria-label="Abrir menu de navegação"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className="bi bi-list"></i>
          </button>

          <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`} id="navbarMenu">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              {NAV_ITEMS.map((item) => (
                <li className="nav-item" key={item.href}>
                  <a
                    className={`nav-link ${activeSection === item.href.slice(1) ? "active" : ""}`}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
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