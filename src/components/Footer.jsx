"use client";
import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <>
      <footer className="footer-section">
        <div className="container">
          <div className="row gy-5">
            <div className="col-lg-5">
              <a href="#inicio" className="footer-brand">
                {!logoError && (
                  <img
                    src="/img/Logotipo tecnológico de crescimento azul e teal.png"
                    alt="Primeira Classe"
                    className="footer-logo brand-logo"
                    onError={() => setLogoError(true)}
                  />
                )}
                <div>
                  <strong>Primeira Classe</strong>
                  <span>Desenvolvimento de Sistemas</span>
                </div>
              </a>

              <p className="footer-description">
                Desenvolvemos soluções tecnológicas sob medida para transformar ideias em
                experiências digitais extraordinárias.
              </p>
            </div>

            <div className="col-6 col-lg-3">
              <h4 className="footer-title">Navegação</h4>
              <ul className="footer-links">
                <li>
                  <a href="#inicio">Início</a>
                </li>
                <li>
                  <a href="#servicos">Serviços</a>
                </li>
                <li>
                  <a href="#diferenciais">Diferenciais</a>
                </li>
                <li>
                  <a href="#equipe">Equipe</a>
                </li>
                <li>
                  <a href="#contato">Contato</a>
                </li>
              </ul>
            </div>

            <div className="col-6 col-lg-4">
              <h4 className="footer-title">Vamos conversar?</h4>
              <ul className="footer-links">
                <li>
                  <a href="mailto:contato@primeiraclasse.dev.br">
                    <i className="bi bi-envelope me-2"></i>
                    E-mail
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/5586988978435"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="bi bi-whatsapp me-2"></i>
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="#contato">
                    <i className="bi bi-chat-dots me-2"></i>
                    Solicitar orçamento
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 Primeira Classe - Desenvolvimento de Sistemas. Todos os direitos reservados.</p>
            <Link href="/politica-de-privacidade" className="privacy-link">
              Política de Privacidade
            </Link>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/5586988978435"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
      >
        <i className="bi bi-whatsapp"></i>
      </a>
    </>
  );
}