"use client";
import { useState } from "react";
import Reveal from "./Reveal";

export default function Hero() {
  const [tiltStyle, setTiltStyle] = useState({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    transition: "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPercent = (e.clientX - rect.left) / rect.width - 0.5;
    const yPercent = (e.clientY - rect.top) / rect.height - 0.5;
    const maxTilt = 12;
    const rotateX = -(yPercent * maxTilt * 2).toFixed(2);
    const rotateY = (xPercent * maxTilt * 2).toFixed(2);

    setTiltStyle({
      transition: "transform 0.1s ease-out",
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transition: "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    });
  };

  return (
    <section className="hero-section" id="inicio">
      <div className="hero-background"></div>

      <div className="container position-relative">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6">
            <Reveal className="hero-content">
              <span className="section-tag hero-tag">
                <span className="tag-dot"></span>
                Tecnologia que transforma negócios
              </span>

              <h1>
                Sistemas robustos.
                <span className="gradient-text">Negócios extraordinários.</span>
              </h1>

              <p className="hero-description">
                Desenvolvemos sistemas web, sites e soluções digitais sob medida para empresas que
                querem inovar, crescer e alcançar resultados de verdade.
              </p>

              <div className="hero-buttons">
                <a href="#contato" className="btn btn-primary-custom btn-lg">
                  Solicitar orçamento
                  <i className="bi bi-arrow-up-right"></i>
                </a>

                <a href="#servicos" className="btn btn-outline-light-custom btn-lg">
                  Conhecer soluções
                  <i className="bi bi-arrow-down"></i>
                </a>
              </div>

              <div className="hero-trust">
                <div className="trust-item">
                  <i className="bi bi-check-circle-fill"></i>
                  Soluções personalizadas
                </div>

                <div className="trust-item">
                  <i className="bi bi-check-circle-fill"></i>
                  Tecnologia escalável
                </div>
              </div>
            </Reveal>
          </div>

          <div className="col-lg-6">
            <Reveal className="hero-visual">
              <div className="floating-badge badge-top">
                <i className="bi bi-code-slash"></i>
                <div>
                  <strong>Clean Code</strong>
                  <small>Arquitetura moderna</small>
                </div>
              </div>

              <div
                className="code-window"
                id="tilt-window"
                style={tiltStyle}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div className="window-header">
                  <div className="window-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span className="window-title">primeira-classe.dev</span>
                  <i className="bi bi-shield-check"></i>
                </div>

                <div className="code-content">
                  <div className="code-sidebar">
                    <i className="bi bi-grid-1x2"></i>
                    <i className="bi bi-folder2"></i>
                    <i className="bi bi-terminal"></i>
                    <i className="bi bi-gear"></i>
                  </div>

                  <div className="code-editor">
                    <div className="code-line">
                      <span className="line-number">01</span>
                      <span className="code-purple">const</span>
                      <span className="code-blue"> empresa</span> =
                      <span className="code-green"> &quot;Primeira Classe&quot;</span>;
                    </div>
                    <div className="code-line">
                      <span className="line-number">02</span>
                      <span className="code-purple">const</span>
                      <span className="code-blue"> inovacao</span> =
                      <span className="code-orange"> true</span>;
                    </div>
                    <div className="code-line">
                      <span className="line-number">03</span>
                      <span className="code-purple">function</span>
                      <span className="code-yellow"> transformar</span>() {"{"}
                    </div>
                    <div className="code-line indent">
                      <span className="code-purple">return</span>
                      <span className="code-green"> &quot;Seu próximo nível&quot;</span>;
                    </div>
                    <div className="code-line">
                      <span className="line-number">04</span>
                      {"}"}
                    </div>
                    <div className="code-line mt-4">
                      <span className="code-comment">// Desenvolvendo o futuro.</span>
                    </div>
                  </div>
                </div>

                <div className="window-footer">
                  <span>
                    <i className="bi bi-circle-fill"></i>
                    Sistema operacional
                  </span>
                  <span>
                    <i className="bi bi-git"></i>
                    main
                  </span>
                </div>
              </div>

              <div className="floating-badge badge-bottom">
                <div className="badge-icon">
                  <i className="bi bi-rocket-takeoff"></i>
                </div>
                <div>
                  <strong>Performance</strong>
                  <small>Preparado para escalar</small>
                </div>
              </div>

              <div className="visual-glow"></div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="hero-bottom-line"></div>
    </section>
  );
}