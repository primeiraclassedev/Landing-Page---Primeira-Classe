"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const SOLUTIONS = [
  {
    id: "findlog",
    title: "FindLog",
    href: "https://findlog.primeiraclasse.dev.br/",
    ariaLabel: "Conheça o FindLog — Achados e Perdidos sem complicação. Acessar site.",
    alt: "FindLog — Achados e Perdidos sem complicação. Controle, rastreie e devolva itens com agilidade.",
    images: {
      desktop: "/img/banner/banner3x1.webp",
      tablet: "/img/banner/banner2x1.webp",
      mobile: "/img/banner/banner4x5.webp",
    },
  },
];

const AUTOPLAY_INTERVAL_MS = 6000;
const SWIPE_THRESHOLD_PX = 45;

export default function SolutionsBanner({ solutions = SOLUTIONS }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const totalSlides = solutions.length;
  const hasMultiple = totalSlides > 1;
  const safeIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;

  const goToNext = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [hasMultiple, totalSlides]);

  const goToPrev = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [hasMultiple, totalSlides]);

  useEffect(() => {
    if (!hasMultiple || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        goToNext();
      }
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [hasMultiple, isPaused, goToNext]);

  if (totalSlides === 0) {
    return null;
  }

  const handleKeyDown = (e) => {
    if (!hasMultiple) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrev();
    }
  };

  const handleTouchStart = (e) => {
    if (!hasMultiple) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;
    if (deltaX < 0) {
      goToNext();
    } else {
      goToPrev();
    }
  };

  return (
    <section className="solutions-section section-padding" id="solucoes">
      <div className="container">
        <Reveal className="section-header text-center">
          <span className="section-tag">Nossas soluções</span>
          <h2>
            Produtos digitais criados pela
            <span className="gradient-text-light"> Primeira Classe.</span>
          </h2>
          <p>
            Conheça plataformas próprias desenvolvidas para resolver desafios reais com tecnologia,
            agilidade e eficiência.
          </p>
        </Reveal>

        <Reveal className="mt-4 pt-2">
          <div
            className="solutions-carousel"
            role={hasMultiple ? "region" : undefined}
            aria-roledescription={hasMultiple ? "carousel" : undefined}
            aria-label={hasMultiple ? "Carrossel de soluções da Primeira Classe" : undefined}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="solutions-carousel-viewport">
              <div
                className="solutions-carousel-track"
                style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
              >
                {solutions.map((solution, index) => (
                  <div
                    key={solution.id || solution.href}
                    className="solutions-carousel-slide"
                    aria-hidden={hasMultiple ? index !== safeIndex : undefined}
                  >
                    <a
                      href={solution.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="solutions-banner-link"
                      aria-label={solution.ariaLabel}
                      tabIndex={!hasMultiple || index === safeIndex ? 0 : -1}
                    >
                      <picture className="solutions-banner-picture">
                        <source
                          media="(min-width: 992px)"
                          srcSet={solution.images.desktop}
                          type="image/webp"
                        />
                        <source
                          media="(min-width: 768px)"
                          srcSet={solution.images.tablet}
                          type="image/webp"
                        />
                        <img
                          src={solution.images.mobile}
                          alt={solution.alt}
                          className="solutions-banner-img"
                          loading={index === 0 ? "eager" : "lazy"}
                        />
                      </picture>
                    </a>
                  </div>
                ))}
              </div>

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    className="solutions-carousel-btn solutions-carousel-btn--prev"
                    onClick={goToPrev}
                    aria-label="Solução anterior"
                  >
                    <i className="bi bi-chevron-left" aria-hidden="true"></i>
                  </button>

                  <button
                    type="button"
                    className="solutions-carousel-btn solutions-carousel-btn--next"
                    onClick={goToNext}
                    aria-label="Próxima solução"
                  >
                    <i className="bi bi-chevron-right" aria-hidden="true"></i>
                  </button>
                </>
              )}
            </div>

            {hasMultiple && (
              <div className="solutions-carousel-dots" role="tablist" aria-label="Selecionar solução">
                {solutions.map((solution, index) => {
                  const isActive = index === safeIndex;
                  return (
                    <button
                      key={solution.id || index}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Exibir ${solution.title}`}
                      className={`solutions-carousel-dot ${isActive ? "active" : ""}`}
                      onClick={() => setActiveIndex(index)}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
