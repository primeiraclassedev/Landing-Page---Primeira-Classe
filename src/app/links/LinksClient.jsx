"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function LinksClient() {
  const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: "" });
  const [currentYear, setCurrentYear] = useState(2026);

  // Carrega tema salvo no localStorage e atualiza o ano no cliente
  useEffect(() => {
    setCurrentYear(new Date().getFullYear());

    try {
      const savedTheme = localStorage.getItem("pc-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      }
    } catch {
      // Ignora caso localStorage esteja bloqueado
    }
  }, []);

  // Alterna tema claro / escuro
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      localStorage.setItem("pc-theme", nextTheme);
    } catch {
      // Ignora erro de storage
    }
  };

  // Exibe notificação Toast
  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  };

  // Compartilhar ou copiar link
  const handleShare = async () => {
    const shareData = {
      title: document.title,
      text: "Sistemas, sites e aplicativos sob medida — Primeira Classe.",
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      showToast("Link copiado para a área de transferência!");
    } catch {
      showToast(`Copie o link: ${shareData.url}`);
    }
  };

  // Sombra na topbar e animação reveal
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const elements = document.querySelectorAll(".links-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );

    elements.forEach((el, index) => {
      el.style.animationDelay = `${Math.min(index, 5) * 60}ms`;
      observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="linksPage" data-theme={theme}>
      <a className="skip-link" href="#links">
        Pular para os links
      </a>

      {/* Brilhos decorativos */}
      <div className="ambient" aria-hidden="true">
        <span className="ambient__orb ambient__orb--a"></span>
        <span className="ambient__orb ambient__orb--b"></span>
        <span className="ambient__orb ambient__orb--c"></span>
      </div>

      {/* BARRA SUPERIOR */}
      <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
        <div className="topbar__inner">
          <a className="brand" href="#top" aria-label="Primeira Classe — voltar ao topo">
            <img
              className="brand__logo"
              src="/img/logo-icone.png"
              alt=""
              width={34}
              height={34}
            />
            <span className="brand__text">
              <strong>Primeira Classe</strong>
              <small>Desenvolvimento de Sistemas</small>
            </span>
          </a>

          <div className="topbar__actions">
            <button
              className="icon-btn"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
              title={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
            >
              <svg className="icon icon--sun" aria-hidden="true">
                <use href="#i-sun"></use>
              </svg>
              <svg className="icon icon--moon" aria-hidden="true">
                <use href="#i-moon"></use>
              </svg>
            </button>

            <button
              className="icon-btn"
              type="button"
              onClick={handleShare}
              aria-label="Compartilhar esta página"
              title="Compartilhar"
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-share"></use>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="page" id="top">
        {/* PERFIL */}
        <section className="profile links-reveal" aria-labelledby="profile-name">
          <div className="profile__avatar">
            <img
              src="/img/logo-icone.png"
              alt="Logo da Primeira Classe"
              width={118}
              height={118}
            />
            <span className="profile__badge" title="Perfil verificado">
              <svg className="icon" aria-hidden="true">
                <use href="#i-check"></use>
              </svg>
            </span>
          </div>

          <h1 className="profile__name" id="profile-name">
            Primeira Classe
          </h1>
          <p className="profile__handle">@primeiraclassedev</p>
          <p className="profile__bio">
            Desenvolvemos sistemas, sites e aplicativos sob medida para empresas que querem inovar,
            crescer e alcançar resultados de verdade.
          </p>

          <p className="status">
            <span className="status__dot" aria-hidden="true"></span>
            Disponível para novos projetos
          </p>

          <ul className="socials" aria-label="Redes sociais">
            <li>
              <a
                className="social"
                href="https://www.instagram.com/primeiraclassedev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Primeira Classe"
                title="Instagram"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-instagram"></use>
                </svg>
              </a>
            </li>
            <li>
              <a
                className="social"
                href="https://x.com/primeiraclassed"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X da Primeira Classe"
                title="X"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-twitter-x"></use>
                </svg>
              </a>
            </li>
           
            <li>
              <a
                className="social"
                href="https://github.com/primeiraclassedev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub da Primeira Classe"
                title="GitHub"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-github"></use>
                </svg>
              </a>
            </li>
            <li>
              <a
                className="social"
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn da Primeira Classe"
                title="LinkedIn"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-linkedin"></use>
                </svg>
              </a>
            </li>
            <li>
              <a
                className="social"
                href="https://wa.me/5586988978435"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Primeira Classe"
                title="WhatsApp"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-whatsapp"></use>
                </svg>
              </a>
            </li>
          </ul>
        </section>

        {/* LINKS */}
        <section className="links" id="links" aria-labelledby="links-title">
          <div className="section-label">
            <h2 className="section-label__title" id="links-title">
              Links
            </h2>
            <span className="section-label__line" aria-hidden="true"></span>
          </div>

          {/* Projeto Principal */}
          <div className="section-label">
            <h3 className="section-label__title">Projeto Principal</h3>
            <span className="section-label__line" aria-hidden="true"></span>
          </div>
          <div className="links__list">
            <a
              className="link-card link-card--media links-reveal"
              href="https://www.primeiraclasse.dev.br/findlog/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="link-card__photo"
                src="/img/findlog-logo-laranja.png"
                alt="FindLog"
                width={64}
                height={64}
                loading="lazy"
              />
              <span className="link-card__text">
                <span className="link-card__title">FindLog</span>
                <span className="link-card__desc">Gerenciamento de achados e perdidos</span>
              </span>
              <span className="link-card__arrow" aria-hidden="true">
                <svg className="icon">
                  <use href="#i-arrow"></use>
                </svg>
              </span>
            </a>
          </div>

          {/* Projetos */}
          <div className="section-label" style={{ marginTop: "28px" }}>
            <h3 className="section-label__title">Projetos</h3>
            <span className="section-label__line" aria-hidden="true"></span>
          </div>
          <div className="links__list">
            <a
              className="link-card link-card--media links-reveal"
              href="https://refeitoriodoifpi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="link-card__photo"
                src="/img/cardapio_ifpi.jpg"
                alt="Cardápio do refeitório do IFPI"
                width={64}
                height={64}
                loading="lazy"
              />
              <span className="link-card__text">
                <span className="link-card__title">Cardápio do IFPI</span>
                <span className="link-card__desc">Veja o cardápio online</span>
              </span>
              <span className="link-card__arrow" aria-hidden="true">
                <svg className="icon">
                  <use href="#i-arrow"></use>
                </svg>
              </span>
            </a>
          </div>

          {/* Contatos e Perfil */}
          <div className="section-label" style={{ marginTop: "28px" }}>
            <h3 className="section-label__title">Contatos e Perfil</h3>
            <span className="section-label__line" aria-hidden="true"></span>
          </div>
          <div className="links__list">
            <Link className="link-card link-card--featured links-reveal" href="/">
              <span className="link-card__icon" aria-hidden="true">
                <svg className="icon icon--brand">
                  <use href="#primeira_classe_icon"></use>
                </svg>
              </span>
              <span className="link-card__text">
                <span className="link-card__title">Site Primeira Classe</span>
                <span className="link-card__desc">Tecnologia que transforma negócios</span>
              </span>
              <span className="link-card__arrow" aria-hidden="true">
                <svg className="icon">
                  <use href="#i-arrow"></use>
                </svg>
              </span>
            </Link>

            <a
              className="link-card links-reveal"
              href="mailto:contato@primeiraclasse.dev.br"
            >
              <span className="link-card__icon" aria-hidden="true">
                <svg className="icon">
                  <use href="#i-mail"></use>
                </svg>
              </span>
              <span className="link-card__text">
                <span className="link-card__title">Fale por e-mail</span>
                <span className="link-card__desc">contato@primeiraclasse.dev.br</span>
              </span>
              <span className="link-card__arrow" aria-hidden="true">
                <svg className="icon">
                  <use href="#i-arrow"></use>
                </svg>
              </span>
            </a>
          </div>
        </section>

        {/* CTA */}
        <section className="cta links-reveal" aria-labelledby="cta-title">
          <span className="cta__glow" aria-hidden="true"></span>
          <p className="cta__eyebrow">Seu próximo projeto começa aqui</p>
          <h2 className="cta__title" id="cta-title">
            Sua ideia merece <span>primeira classe.</span>
          </h2>
          <p className="cta__text">
            Vamos transformar desafios em oportunidades através da tecnologia.
          </p>
          <a
            className="btn-links-primary"
            href="https://wa.me/5586988978435?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Primeira%20Classe%20e%20quero%20solicitar%20um%20or%C3%A7amento."
            target="_blank"
            rel="noopener noreferrer"
          >
            Solicite um orçamento
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow"></use>
            </svg>
          </a>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="footer">
        <div className="footer__brand">
          <img src="/img/logo-icone.png" alt="" width={30} height={30} loading="lazy" />
          <div>
            <strong>Primeira Classe</strong>
            <small>Desenvolvimento de Sistemas</small>
          </div>
        </div>

        <p className="footer__meta">
          Teresina — Piauí, Brasil ·{" "}
          <a href="mailto:contato@primeiraclasse.dev.br">contato@primeiraclasse.dev.br</a>
        </p>
        <p className="footer__copy">
          © {currentYear} Primeira Classe. Todos os direitos reservados.
        </p>

        <nav className="footer__links" aria-label="Links do rodapé">
          <a href="#links">Links</a>
          <span aria-hidden="true">·</span>
          <Link href="/">Site Oficial</Link>
          <span aria-hidden="true">·</span>
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
        </nav>
      </footer>

      {/* TOAST */}
      <div
        className={`toast ${toast.visible ? "is-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast.message}
      </div>

      {/* SPRITE SVG */}
      <svg className="sprite" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
        <symbol id="primeira_classe_icon" viewBox="0 0 512 512">
          <image href="/img/logo-icone.png" width="512" height="512" preserveAspectRatio="xMidYMid meet" />
        </symbol>

        <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        </symbol>

        <symbol id="i-share" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.6 10.7 6.8-4.4" />
          <path d="m8.6 13.3 6.8 4.4" />
        </symbol>

        <symbol id="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </symbol>

        <symbol id="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </symbol>

        <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12 4 4L19 6" />
        </symbol>

        <symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m2 6 10 7 10-7" />
        </symbol>

        <symbol id="i-instagram" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <path d="M17.5 6.5h.01" />
        </symbol>

        <symbol id="i-github" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </symbol>

        <symbol id="i-linkedin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </symbol>

        <symbol id="i-twitter-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </symbol>

  
        <symbol id="i-whatsapp" viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </symbol>
      </svg>
    </div>
  );
}