// Template compartilhado das páginas de serviço, no mesmo padrão visual e
// estrutural de /criacao-landing-page-teresina (Server Component, FAQ com
// <details>/<summary> nativos, classes lp-* de landing-teresina.css).
import Image from "next/image";
import Link from "next/link";
import LpIcon, { WhatsAppIcon } from "../app/criacao-landing-page-teresina/LpIcon";
import { cacheLife } from "next/cache";

const WHATSAPP_NUMBER = "5586988978435";

export function whatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function Cta({ message, className = "", children }) {
  return (
    <a href={whatsAppLink(message)} target="_blank" rel="noopener noreferrer" className={`lp-btn ${className}`.trim()}>
      {children}
    </a>
  );
}

export default async function ServicePage({ data }) {
  const year = await getCurrentYear();
  const d = data;
  return (
    <div className="lp-teresina-wrapper">
      <a href="#conteudo" className="lp-skip-link">Pular para o conteúdo</a>
      <header className="lp-header">
        <div className="lp-container lp-header__inner">
          <Link href="/" className="lp-brand text-decoration-none" aria-label="Ir para a página inicial da Primeira Classe">
            <Image src="/img/logo-icone.png" alt="Logotipo da Primeira Classe" width={36} height={36} priority className="lp-brand__logo" />
            <span className="lp-brand__text">
              <strong>Primeira Classe</strong>
              <small>Desenvolvimento de Sistemas</small>
            </span>
          </Link>
          <Cta message={d.messages.default} className="lp-btn--whatsapp lp-btn--sm">
            <WhatsAppIcon size={18} />
            <span className="lp-only-sm-up">{d.headerCta}</span>
            <span className="lp-only-xs">WhatsApp</span>
          </Cta>
        </div>
      </header>

      <main id="conteudo">
        <section className="lp-hero" aria-labelledby="lp-hero-title">
          <div className="lp-hero__bg" aria-hidden="true" />
          <div className="lp-container lp-hero__grid">
            <div className="lp-hero__content">
              <span className="lp-tag lp-tag--dark">
                <span className="lp-tag__dot" aria-hidden="true" />
                {d.hero.tag}
              </span>
              <h1 id="lp-hero-title" className="lp-hero__title">
                {d.hero.titleBefore} <span className="lp-gradient-text">{d.hero.titleHighlight}</span> {d.hero.titleAfter}
              </h1>
              <p className="lp-hero__lead">{d.hero.lead}</p>
              <div className="lp-hero__actions">
                <Cta message={d.messages.default} className="lp-btn--primary lp-btn--lg">
                  {d.hero.primaryCta}
                  <LpIcon name="arrowRight" size={18} />
                </Cta>
                <a href="#como-funciona" className="lp-btn lp-btn--ghost lp-btn--lg">{d.hero.secondaryCta}</a>
              </div>
              <ul className="lp-trust" aria-label="Garantias">
                {d.hero.trust.map((item) => (
                  <li key={item}><LpIcon name="check" size={16} /> {item}</li>
                ))}
              </ul>
            </div>
            <aside className="lp-value-card" aria-label={d.valueCard.title}>
              <div className="lp-value-card__header">
                <span>{d.valueCard.title}</span>
                <span className="lp-status">
                  <span className="lp-status__dot" aria-hidden="true" />
                  {d.valueCard.badge}
                </span>
              </div>
              <ul className="lp-value-card__list">
                {d.valueCard.items.map((item) => (
                  <li key={item.title}>
                    <span className="lp-value-card__icon"><LpIcon name={item.icon} size={20} /></span>
                    <div><strong>{item.title}</strong><span>{item.text}</span></div>
                  </li>
                ))}
              </ul>
              <Cta message={d.messages.specialist} className="lp-btn--whatsapp lp-btn--block">
                <WhatsAppIcon size={18} />
                {d.valueCard.cta}
              </Cta>
            </aside>
          </div>
        </section>

        <section className="lp-section lp-section--light" aria-labelledby="lp-dor-title">
          <div className="lp-container">
            <header className="lp-section-header">
              <span className="lp-tag">O problema</span>
              <h2 id="lp-dor-title">{d.pains.title}</h2>
              <p>{d.pains.intro}</p>
            </header>
            <div className="lp-grid lp-grid--3">
              {d.pains.items.map((pain) => (
                <article key={pain.title} className="lp-card lp-card--pain">
                  <div className="lp-card__top">
                    <span className="lp-card__icon lp-card__icon--warn"><LpIcon name={pain.icon} /></span>
                    <span className="lp-card__eyebrow">{pain.tag}</span>
                  </div>
                  <h3>{pain.title}</h3>
                  <p>{pain.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section lp-section--dark" aria-labelledby="lp-seg-title">
          <div className="lp-section__glow" aria-hidden="true" />
          <div className="lp-container">
            <header className="lp-section-header lp-section-header--dark">
              <span className="lp-tag lp-tag--dark">{d.solutions.tag}</span>
              <h2 id="lp-seg-title">{d.solutions.title}</h2>
              <p>{d.solutions.intro}</p>
            </header>
            <div className="lp-grid lp-grid--2">
              {d.solutions.items.map((item) => (
                <article key={item.title} className="lp-card lp-card--dark">
                  <span className="lp-card__icon lp-card__icon--dark"><LpIcon name={item.icon} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section lp-section--gray" aria-labelledby="lp-dif-title">
          <div className="lp-container lp-split">
            <div className="lp-split__intro">
              <span className="lp-tag">{d.differentials.tag}</span>
              <h2 id="lp-dif-title" className="lp-h2">{d.differentials.title}</h2>
              <p className="lp-muted">{d.differentials.intro}</p>
              <Cta message={d.messages.project} className="lp-btn--primary">
                {d.differentials.cta}
                <LpIcon name="arrowRight" size={18} />
              </Cta>
            </div>
            <div className="lp-grid lp-grid--2">
              {d.differentials.items.map((item) => (
                <article key={item.title} className="lp-card lp-card--feature">
                  <span className="lp-card__icon"><LpIcon name={item.icon} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="como-funciona" className="lp-section lp-section--light" aria-labelledby="lp-steps-title">
          <div className="lp-container">
            <header className="lp-section-header">
              <span className="lp-tag">Como funciona</span>
              <h2 id="lp-steps-title">{d.steps.title}</h2>
              <p>{d.steps.intro}</p>
            </header>
            <ol className="lp-steps">
              {d.steps.items.map((item) => (
                <li key={item.step} className="lp-step">
                  <span className="lp-step__number" aria-hidden="true">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lp-section lp-section--gray" aria-labelledby="lp-faq-title">
          <div className="lp-container lp-container--narrow">
            <header className="lp-section-header">
              <span className="lp-tag">Dúvidas frequentes</span>
              <h2 id="lp-faq-title">{d.faqTitle}</h2>
            </header>
            <div className="lp-faq">
              {d.faqs.map((faq, index) => (
                <details key={faq.question} className="lp-faq__item" open={index === 0}>
                  <summary className="lp-faq__summary">
                    <h3 className="lp-faq__question">{faq.question}</h3>
                    <span className="lp-faq__chevron" aria-hidden="true"><LpIcon name="chevronDown" size={18} /></span>
                  </summary>
                  <div className="lp-faq__answer"><p>{faq.answer}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section lp-section--cta" aria-labelledby="lp-cta-title">
          <div className="lp-container">
            <div className="lp-cta-box">
              <div className="lp-cta-box__content">
                <span className="lp-tag lp-tag--dark">Vamos conversar</span>
                <h2 id="lp-cta-title">{d.finalCta.title}</h2>
                <p>{d.finalCta.text}</p>
              </div>
              <Cta message={d.messages.final} className="lp-btn--whatsapp lp-btn--lg lp-cta-box__btn">
                <WhatsAppIcon size={20} />
                {d.finalCta.cta}
              </Cta>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-container">
          <p className="lp-footer__brand">Primeira Classe — Desenvolvimento de Sistemas</p>
          <p>{d.footerLine}</p>
          <p className="lp-footer__copy">© {year} Primeira Classe. Todos os direitos reservados.</p>
        </div>
      </footer>

      <a href={whatsAppLink(d.messages.default)} target="_blank" rel="noopener noreferrer" className="lp-float-whatsapp" aria-label="Falar com a Primeira Classe no WhatsApp">
        <WhatsAppIcon size={26} />
      </a>
    </div>
  );
}
