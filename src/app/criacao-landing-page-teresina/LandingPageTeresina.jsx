// Server Component: nenhuma interatividade depende de JavaScript.
// O FAQ usa <details>/<summary> nativos (acessível, indexável e sem hidratação).

import Image from "next/image";
import LpIcon, { WhatsAppIcon } from "./LpIcon";
import { faqs, getWhatsAppLink } from "./lp-data";
import { cacheLife } from "next/cache";
import Link from "next/link";

const MSG = {
  especialista:
    "Olá! Quero saber mais sobre os modelos de Landing Page e Página Institucional da Primeira Classe.",
  condicoes:
    "Olá! Gostaria de conhecer os planos de criação de página da Primeira Classe.",
  orcamento:
    "Olá! Quero solicitar um orçamento/diagnóstico para criar a página da minha empresa em Teresina.",
};

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const valueItems = [
  {
    icon: "search",
    title: "Posicionamento no Google",
    text: "Seja encontrado por quem já procura pelo seu serviço em Teresina.",
  },
  {
    icon: "filter",
    title: "Filtro de curiosos no WhatsApp",
    text: "A página explica o valor do seu trabalho antes do primeiro contato.",
  },
  {
    icon: "award",
    title: "Autoridade imediata",
    text: "Troque links amadores por uma vitrine profissional que gera confiança.",
  },
];

const pains = [
  {
    icon: "link",
    tag: "Gargalo 01",
    title: "Link na bio amador",
    text: "Listas genéricas de botões dispersam a atenção e passam insegurança para quem busca serviços de maior valor.",
  },
  {
    icon: "trendingDown",
    tag: "Gargalo 02",
    title: "Tráfego pago desperdiçado",
    text: "Mandar o clique do anúncio para o perfil faz o cliente se distrair com notificações e sugestões de concorrentes.",
  },
  {
    icon: "alert",
    tag: "Gargalo 03",
    title: "Invisível no Google",
    text: "Sem uma página própria bem estruturada, sua empresa fica fora do radar de quem pesquisa pelo seu serviço em Teresina.",
  },
];

const segments = [
  {
    icon: "activity",
    title: "Clínicas e profissionais da saúde",
    text: "Médicos, dentistas, psicólogos, fisioterapeutas e clínicas de estética que querem transformar visitantes em pacientes agendados, com ética e autoridade.",
  },
  {
    icon: "briefcase",
    title: "Escritórios e profissionais liberais",
    text: "Advogados, arquitetos, engenheiros, contadores e consultores que precisam transmitir credibilidade antes mesmo da primeira reunião.",
  },
  {
    icon: "store",
    title: "Pequenas e médias empresas",
    text: "Comércios, prestadores de serviço e negócios locais que querem profissionalizar o atendimento digital e vender mais na região.",
  },
];

const differentials = [
  {
    icon: "zap",
    title: "Carregamento ultrarrápido",
    text: "A maior parte dos acessos vem do celular. Priorizamos velocidade para o cliente não desistir antes de a página abrir.",
  },
  {
    icon: "mapPin",
    title: "SEO local estruturado",
    text: "Código limpo e semântico para o Google indexar seus serviços e mostrar sua empresa em Teresina e no Piauí.",
  },
  {
    icon: "pen",
    title: "Copywriting de conversão",
    text: "Cada seção responde dúvidas, gera confiança e conduz o visitante ao clique no WhatsApp.",
  },
  {
    icon: "wallet",
    title: "Previsibilidade financeira",
    text: "Modelos acessíveis e transparentes, sem comprometer o capital de giro da empresa.",
  },
];

const steps = [
  {
    step: "01",
    title: "Diagnóstico rápido",
    text: "Entendemos seu serviço, seu público em Teresina e o objetivo principal da página.",
  },
  {
    step: "02",
    title: "Estrutura e copy",
    text: "Organizamos argumentos comerciais, chamadas para ação e identidade visual.",
  },
  {
    step: "03",
    title: "Desenvolvimento",
    text: "Codificamos a página com design responsivo, alta velocidade e integração ao WhatsApp.",
  },
  {
    step: "04",
    title: "Publicação no ar",
    text: "Configuramos domínio, segurança e indexação no Google para você começar a divulgar.",
  },
];

function WhatsAppCta({ message, className = "", children }) {
  return (
    <a
      href={getWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`lp-btn ${className}`.trim()}
    >
      {children}
    </a>
  );
}

export default async function LandingPageTeresina() {
  const year = await getCurrentYear();
  return (
    <div className="lp-teresina-wrapper">
      <a href="#conteudo" className="lp-skip-link">
        Pular para o conteúdo
      </a>

      {/* HEADER MINIMALISTA — sem links de fuga */}
      <header className="lp-header">
        <div className="lp-container lp-header__inner">
          <Link
              href="/"
              className="lp-brand text-decoration-none"
              aria-label="Ir para a página inicial da Primeira Classe"
            >
              <Image
                src="/img/logo-icone.png"
                alt="Logotipo da Primeira Classe"
                width={36}
                height={36}
                priority
                className="lp-brand__logo"
              />
              <span className="lp-brand__text">
                <strong>Primeira Classe</strong>
                <small>Desenvolvimento de Sistemas</small>
              </span>
            </Link>

          <WhatsAppCta className="lp-btn--whatsapp lp-btn--sm">
            <WhatsAppIcon size={18} />
            <span className="lp-only-sm-up">Falar no WhatsApp</span>
            <span className="lp-only-xs">WhatsApp</span>
          </WhatsAppCta>
        </div>
      </header>

      <main id="conteudo">
        {/* 1. HERO */}
        <section className="lp-hero" aria-labelledby="lp-hero-title">
          <div className="lp-hero__bg" aria-hidden="true" />
          <div className="lp-container lp-hero__grid">
            <div className="lp-hero__content">
              <span className="lp-tag lp-tag--dark">
                <span className="lp-tag__dot" aria-hidden="true" />
                Presença digital profissional em Teresina e no Piauí
              </span>

              <h1 id="lp-hero-title" className="lp-hero__title">
                Transforme seguidores e buscas no Google em{" "}
                <span className="lp-gradient-text">clientes reais</span> para o seu
                negócio.
              </h1>

              <p className="lp-hero__lead">
                Criamos sua <strong>Landing Page</strong> ou{" "}
                <strong>Página Institucional</strong> de alta conversão, rápida no
                celular e integrada ao seu WhatsApp, sem pesar no caixa da empresa.
              </p>

              <div className="lp-hero__actions">
                <WhatsAppCta className="lp-btn--primary lp-btn--lg">
                  Solicitar diagnóstico gratuito
                  <LpIcon name="arrowRight" size={18} />
                </WhatsAppCta>
                <a href="#como-funciona" className="lp-btn lp-btn--ghost lp-btn--lg">
                  Entender como funciona
                </a>
              </div>

              <ul className="lp-trust" aria-label="Garantias">
                <li>
                  <LpIcon name="check" size={16} /> Entrega ágil
                </li>
                <li>
                  <LpIcon name="check" size={16} /> Otimizada para Google e Instagram
                </li>
                <li>
                  <LpIcon name="check" size={16} /> Suporte local em Teresina
                </li>
              </ul>
            </div>

            {/* Card de proposta de valor */}
            <aside className="lp-value-card" aria-label="Estrutura da página">
              <div className="lp-value-card__header">
                <span>Estrutura focada em conversão</span>
                <span className="lp-status">
                  <span className="lp-status__dot" aria-hidden="true" />
                  Ativa 24h
                </span>
              </div>

              <ul className="lp-value-card__list">
                {valueItems.map((item) => (
                  <li key={item.title}>
                    <span className="lp-value-card__icon">
                      <LpIcon name={item.icon} size={20} />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.text}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <WhatsAppCta
                message={MSG.especialista}
                className="lp-btn--whatsapp lp-btn--block"
              >
                <WhatsAppIcon size={18} />
                Conversar com um especialista
              </WhatsAppCta>
            </aside>
          </div>
        </section>

        {/* 2. DOR */}
        <section className="lp-section lp-section--light" aria-labelledby="lp-dor-title">
          <div className="lp-container">
            <header className="lp-section-header">
              <span className="lp-tag">O problema</span>
              <h2 id="lp-dor-title">
                Você posta, impulsiona anúncios, mas o WhatsApp só recebe curiosos?
              </h2>
              <p>
                Ter um perfil ativo é importante, mas depender só dele limita o
                crescimento e a credibilidade da empresa na hora do fechamento.
              </p>
            </header>

            <div className="lp-grid lp-grid--3">
              {pains.map((pain) => (
                <article key={pain.title} className="lp-card lp-card--pain">
                  <div className="lp-card__top">
                    <span className="lp-card__icon lp-card__icon--warn">
                      <LpIcon name={pain.icon} />
                    </span>
                    <span className="lp-card__eyebrow">{pain.tag}</span>
                  </div>
                  <h3>{pain.title}</h3>
                  <p>{pain.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. SEGMENTOS */}
        <section className="lp-section lp-section--dark" aria-labelledby="lp-seg-title">
          <div className="lp-section__glow" aria-hidden="true" />
          <div className="lp-container">
            <header className="lp-section-header lp-section-header--dark">
              <span className="lp-tag lp-tag--dark">Soluções sob medida</span>
              <h2 id="lp-seg-title">
                Projetada para quem movimenta o mercado de Teresina
              </h2>
              <p>
                Estruturamos comunicação e design de acordo com o perfil de decisão do
                seu cliente.
              </p>
            </header>

            <div className="lp-grid lp-grid--3">
              {segments.map((seg) => (
                <article key={seg.title} className="lp-card lp-card--dark">
                  <span className="lp-card__icon lp-card__icon--dark">
                    <LpIcon name={seg.icon} />
                  </span>
                  <h3>{seg.title}</h3>
                  <p>{seg.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. DIFERENCIAIS */}
        <section className="lp-section lp-section--gray" aria-labelledby="lp-dif-title">
          <div className="lp-container lp-split">
            <div className="lp-split__intro">
              <span className="lp-tag">Por que a Primeira Classe?</span>
              <h2 id="lp-dif-title" className="lp-h2">
                Engenharia de software aplicada às suas vendas
              </h2>
              <p className="lp-muted">
                Não entregamos modelos genéricos e lentos. Construímos páginas com
                tecnologia moderna, pensadas para performance, ranqueamento e
                conversão.
              </p>
              <WhatsAppCta message={MSG.condicoes} className="lp-btn--primary">
                Conhecer condições
                <LpIcon name="arrowRight" size={18} />
              </WhatsAppCta>
            </div>

            <div className="lp-grid lp-grid--2">
              {differentials.map((d) => (
                <article key={d.title} className="lp-card lp-card--feature">
                  <span className="lp-card__icon">
                    <LpIcon name={d.icon} />
                  </span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. COMO FUNCIONA */}
        <section
          id="como-funciona"
          className="lp-section lp-section--light"
          aria-labelledby="lp-steps-title"
        >
          <div className="lp-container">
            <header className="lp-section-header">
              <span className="lp-tag">Como funciona</span>
              <h2 id="lp-steps-title">Do alinhamento à publicação em 4 passos</h2>
              <p>Um processo direto ao ponto, sem burocracia.</p>
            </header>

            <ol className="lp-steps">
              {steps.map((item) => (
                <li key={item.step} className="lp-step">
                  <span className="lp-step__number" aria-hidden="true">
                    {item.step}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. FAQ */}
        <section className="lp-section lp-section--gray" aria-labelledby="lp-faq-title">
          <div className="lp-container lp-container--narrow">
            <header className="lp-section-header">
              <span className="lp-tag">Dúvidas frequentes</span>
              <h2 id="lp-faq-title">Perguntas que sempre recebemos</h2>
            </header>

            <div className="lp-faq">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="lp-faq__item" open={index === 0}>
                  <summary className="lp-faq__summary">
                    <h3 className="lp-faq__question">{faq.question}</h3>
                    <span className="lp-faq__chevron" aria-hidden="true">
                      <LpIcon name="chevronDown" size={18} />
                    </span>
                  </summary>
                  <div className="lp-faq__answer">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 7. CTA FINAL */}
        <section className="lp-section lp-section--cta" aria-labelledby="lp-cta-title">
          <div className="lp-container">
            <div className="lp-cta-box">
              <div className="lp-cta-box__content">
                <span className="lp-tag lp-tag--dark">Vamos conversar</span>
                <h2 id="lp-cta-title">
                  Pronto para elevar o nível digital do seu negócio{" "}
                  <span className="lp-gradient-text">em Teresina?</span>
                </h2>
                <p>
                  Fale agora com a equipe da Primeira Classe e descubra como colocar sua
                  Landing Page ou Página Institucional no ar com agilidade.
                </p>
              </div>
              <WhatsAppCta
                message={MSG.orcamento}
                className="lp-btn--whatsapp lp-btn--lg lp-cta-box__btn"
              >
                <WhatsAppIcon size={20} />
                Falar no WhatsApp
              </WhatsAppCta>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER ENXUTO */}
      <footer className="lp-footer">
        <div className="lp-container">
          <p className="lp-footer__brand">Primeira Classe — Desenvolvimento de Sistemas</p>
          <p>Teresina, Piauí · Engenharia de software, landing pages e soluções web</p>
            <p className="lp-footer__copy">
              © {year} Primeira Classe. Todos os direitos reservados.
            </p>
        </div>
      </footer>

      {/* CTA FLUTUANTE — apenas mobile/tablet */}
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="lp-float-whatsapp"
        aria-label="Falar com a Primeira Classe no WhatsApp"
      >
        <WhatsAppIcon size={26} />
      </a>
    </div>
  );
}
