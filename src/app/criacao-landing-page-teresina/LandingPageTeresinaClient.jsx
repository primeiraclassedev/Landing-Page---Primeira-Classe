"use client";

import React, { useState } from "react";

const WHATSAPP_NUMBER = "5586988978435"; // Substitua pelo WhatsApp comercial da Primeira Classe
const WHATSAPP_DEFAULT_MSG =
  "Olá! Vi a página da Primeira Classe e quero saber como funciona para criar uma Landing Page ou Página Institucional para o meu negócio em Teresina.";

function getWhatsAppLink(customMessage) {
  const text = encodeURIComponent(customMessage || WHATSAPP_DEFAULT_MSG);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export default function LandingPageTeresinaClient() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Qual a diferença entre uma Landing Page e uma Página Institucional?",
      answer:
        "A Landing Page é uma página estratégica focada em um serviço ou oferta específica, criada para conduzir o visitante diretamente ao seu WhatsApp sem distrações. Já a Página Institucional apresenta a visão completa da sua empresa, história, equipe e múltiplas áreas de atuação. Nós ajudamos você a escolher o formato ideal para o seu momento.",
    },
    {
      question: "Já tenho Instagram. Por que preciso de uma página própria?",
      answer:
        "O Instagram é uma vitrine de relacionamento, mas você opera em 'terreno alugado' e disputa atenção com notificações e concorrentes a cada segundo. Uma página própria consolida sua credibilidade, multiplica o retorno dos seus anúncios pagos e faz sua empresa aparecer no Google quando clientes de Teresina buscam pelo seu serviço.",
    },
    {
      question: "Preciso ter todos os textos e imagens prontos antes de começar?",
      answer:
        "Não se preocupe com isso. Conduzimos um diagnóstico rápido sobre o seu negócio e cuidamos da estruturação persuasiva dos textos (copywriting) e da organização visual para transmitir profissionalismo desde o primeiro acesso.",
    },
    {
      question: "Como funciona o investimento e o prazo de entrega?",
      answer:
        "Trabalhamos com condições pensadas para proteger o fluxo de caixa de pequenas e médias empresas e profissionais liberais, com planos acessíveis e entrega ágil. Clique no botão de WhatsApp para receber uma proposta alinhada ao objetivo do seu negócio.",
    },
  ];

  return (
    <div className="lp-teresina-wrapper bg-white text-dark">
      {/* HEADER MINIMALISTA SEM FUGAS DE NAVEGAÇÃO */}
      <header className="sticky-top bg-white border-bottom py-3 shadow-sm">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <img
              src="/img/logo-icone.png"
              alt="Logo Primeira Classe"
              width={32}
              height={32}
              className="rounded"
            />
            <span className="fw-bold fs-5 text-primary">Primeira Classe</span>
            <span className="badge bg-light text-secondary border d-none d-md-inline-block">
              Desenvolvimento de Sistemas
            </span>
          </div>

          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success btn-sm fw-semibold px-3 py-2 rounded-pill"
          >
            Falar no WhatsApp
          </a>
        </div>
      </header>

      <main>
        {/* BLOCO 1: HERO SECTION */}
        <section className="py-5 bg-light border-bottom">
          <div className="container py-lg-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill mb-3 fw-semibold">
                  Presença Digital Profissional em Teresina e Piauí
                </span>

                <h1 className="display-5 fw-bold text-dark lh-sm mb-3">
                  Transforme seguidores e buscas no Google em{" "}
                  <span className="text-primary">clientes reais</span> para o seu negócio.
                </h1>

                <p className="lead text-secondary mb-4">
                  Criamos sua <strong>Landing Page</strong> ou{" "}
                  <strong>Página Institucional</strong> de alta conversão, ultrarrápida no
                  celular e integrada ao seu WhatsApp — sem pesar no caixa da sua empresa.
                </p>

                <div className="d-flex flex-column flex-sm-row gap-3 mb-3">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg fw-semibold px-4 py-3 shadow-sm"
                  >
                    Solicitar diagnóstico gratuito
                  </a>
                  <a
                    href="#como-funciona"
                    className="btn btn-outline-secondary btn-lg px-4 py-3"
                  >
                    Entender como funciona
                  </a>
                </div>

                <p className="small text-muted mb-0">
                  ✓ Entrega ágil &nbsp;•&nbsp; ✓ Otimizada para Google e Instagram &nbsp;•&nbsp; ✓ Suporte local em Teresina
                </p>
              </div>

              {/* CARD DE PROPOSTA DE VALOR */}
              <div className="col-lg-5">
                <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                  <div className="card-header bg-dark text-white py-3 px-4 d-flex align-items-center justify-content-between">
                    <span className="small fw-semibold">Estrutura focada em conversão</span>
                    <span className="badge bg-success">Ativo 24h</span>
                  </div>
                  <div className="card-body p-4 bg-white">
                    <ul className="list-unstyled mb-4 d-flex flex-column gap-3">
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">1</span>
                        <div>
                          <strong className="d-block text-dark">Posicionamento no Google</strong>
                          <span className="small text-secondary">
                            Seja encontrado por quem já está procurando pelo seu serviço em Teresina.
                          </span>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">2</span>
                        <div>
                          <strong className="d-block text-dark">Filtro de Curiosos no WhatsApp</strong>
                          <span className="small text-secondary">
                            Sua página explica o valor do seu trabalho antes mesmo do primeiro contato.
                          </span>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">3</span>
                        <div>
                          <strong className="d-block text-dark">Autoridade Imediata</strong>
                          <span className="small text-secondary">
                            Substitua links amadores por uma vitrine profissional que gera confiança.
                          </span>
                        </div>
                      </li>
                    </ul>

                    <a
                      href={getWhatsAppLink(
                        "Olá! Quero saber mais sobre os modelos de Landing Page e Página Institucional da Primeira Classe."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-success w-100 fw-semibold py-2"
                    >
                      Conversar com um especialista
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 2: IDENTIFICAÇÃO DA DOR */}
        <section className="py-5">
          <div className="container py-lg-3">
            <div className="row justify-content-center text-center mb-5">
              <div className="col-lg-8">
                <h2 className="fw-bold mb-3">
                  Você posta no Instagram, impulsiona anúncios, mas o WhatsApp só recebe curiosos?
                </h2>
                <p className="text-secondary fs-5">
                  Ter um perfil ativo nas redes sociais é importante, mas depender apenas dele
                  limita o crescimento e a credibilidade da sua empresa na hora do fechamento.
                </p>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="card h-100 border-0 bg-light rounded-4 p-4">
                  <div className="card-body p-0">
                    <span className="badge bg-danger-subtle text-danger mb-3 px-3 py-2">
                      Gargalo #1
                    </span>
                    <h3 className="h5 fw-bold mb-2">Link na Bio Amador</h3>
                    <p className="text-secondary mb-0">
                      Listas genéricas de botões dispersam a atenção do cliente e passam
                      insegurança para quem busca serviços de maior valor agregado.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card h-100 border-0 bg-light rounded-4 p-4">
                  <div className="card-body p-0">
                    <span className="badge bg-danger-subtle text-danger mb-3 px-3 py-2">
                      Gargalo #2
                    </span>
                    <h3 className="h5 fw-bold mb-2">Tráfego Pago Desperdiçado</h3>
                    <p className="text-secondary mb-0">
                      Enviar cliques de anúncios direto para o perfil do Instagram faz o
                      cliente se distrair com notificações e sugestões de concorrentes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card h-100 border-0 bg-light rounded-4 p-4">
                  <div className="card-body p-0">
                    <span className="badge bg-danger-subtle text-danger mb-3 px-3 py-2">
                      Gargalo #3
                    </span>
                    <h3 className="h5 fw-bold mb-2">Invisibilidade no Google</h3>
                    <p className="text-secondary mb-0">
                      Sem uma página própria bem estruturada, sua empresa fica fora do radar
                      de quem pesquisa ativamente pelo seu serviço em Teresina.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 3: SEGMENTAÇÃO PARA O PÚBLICO-ALVO DE TERESINA */}
        <section className="py-5 bg-dark text-white">
          <div className="container py-lg-3">
            <div className="row justify-content-center text-center mb-5">
              <div className="col-lg-8">
                <span className="text-info fw-semibold text-uppercase small">
                  Soluções sob medida
                </span>
                <h2 className="fw-bold mt-2 mb-3">
                  Projetada para quem movimenta o mercado de Teresina
                </h2>
                <p className="text-light opacity-75">
                  Estruturamos a comunicação e o design de acordo com o perfil de decisão do seu cliente.
                </p>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Clínicas e Profissionais da Saúde
                    </h3>
                    <p className="text-light opacity-75 mb-0">
                      Médicos, dentistas, psicólogos, fisioterapeutas e clínicas de estética
                      que desejam transformar visitantes em pacientes agendados com ética e autoridade.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Escritórios e Profissionais Liberais
                    </h3>
                    <p className="text-light opacity-75 mb-0">
                      Advogados, arquitetos, engenheiros, contadores e consultores que precisam
                      transmitir credibilidade imediata antes mesmo da primeira reunião.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Pequenas e Médias Empresas
                    </h3>
                    <p className="text-light opacity-75 mb-0">
                      Comércios, prestadores de serviço e negócios locais que buscam
                      profissionalizar o atendimento digital e escalar suas vendas na região.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 4: DIFERENCIAIS DA PRIMEIRA CLASSE */}
        <section className="py-5">
          <div className="container py-lg-3">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <span className="text-primary fw-semibold text-uppercase small">
                  Por que a Primeira Classe?
                </span>
                <h2 className="fw-bold mt-2 mb-3">
                  Engenharia de software aplicada às suas vendas
                </h2>
                <p className="text-secondary mb-4">
                  Não entregamos modelos genéricos e lentos. Construímos páginas com tecnologia
                  moderna de mercado, pensadas para performance, ranqueamento e conversão.
                </p>
                <a
                  href={getWhatsAppLink(
                    "Olá! Gostaria de conhecer os planos de criação de página da Primeira Classe."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary fw-semibold px-4 py-2"
                >
                  Conhecer condições
                </a>
              </div>

              <div className="col-lg-7">
                <div className="row g-4">
                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Carregamento Ultrarrápido
                      </h3>
                      <p className="small text-secondary mb-0">
                        Mais de 90% dos acessos vêm do celular. Desenvolvemos com foco total
                        em velocidade para o cliente não desistir antes da página abrir.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        SEO Local Estruturado
                      </h3>
                      <p className="small text-secondary mb-0">
                        Código limpo e otimizado para que o Google indexe seus serviços e
                        mostre sua empresa para clientes em Teresina e no Piauí.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Copywriting de Conversão
                      </h3>
                      <p className="small text-secondary mb-0">
                        Cada seção é organizada para responder dúvidas, gerar confiança e
                        conduzir o visitante ao clique no WhatsApp.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Previsibilidade Financeira
                      </h3>
                      <p className="small text-secondary mb-0">
                        Modelos acessíveis e transparentes para você ter uma presença digital
                        de alto nível sem comprometer o capital de giro da empresa.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 5: COMO FUNCIONA */}
        <section id="como-funciona" className="py-5 bg-light border-top border-bottom">
          <div className="container py-lg-3">
            <div className="text-center mb-5">
              <h2 className="fw-bold">Do alinhamento à publicação em 4 passos simples</h2>
              <p className="text-secondary">
                Um processo direto ao ponto para você não perder tempo com burocracia.
              </p>
            </div>

            <div className="row g-4">
              {[
                {
                  step: "01",
                  title: "Diagnóstico Rápido",
                  desc: "Entendemos seu serviço, seu público em Teresina e o objetivo principal da página.",
                },
                {
                  step: "02",
                  title: "Estrutura e Copy",
                  desc: "Organizamos os argumentos comerciais, chamadas para ação e identidade visual.",
                },
                {
                  step: "03",
                  title: "Desenvolvimento",
                  desc: "Codificamos sua página com design responsivo, alta velocidade e integração ao WhatsApp.",
                },
                {
                  step: "04",
                  title: "Publicação no Ar",
                  desc: "Configuramos domínio, segurança e indexação no Google para você começar a divulgar.",
                },
              ].map((item) => (
                <div className="col-md-6 col-lg-3" key={item.step}>
                  <div className="bg-white rounded-4 p-4 h-100 shadow-sm border">
                    <span className="display-6 fw-bold text-primary opacity-25 d-block mb-2">
                      {item.step}
                    </span>
                    <h3 className="h5 fw-bold mb-2">{item.title}</h3>
                    <p className="small text-secondary mb-0">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BLOCO 6: FAQ */}
        <section className="py-5">
          <div className="container py-lg-3">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <h2 className="fw-bold text-center mb-4">Dúvidas Frequentes</h2>

                <div className="accordion" id="faqAccordion">
                  {faqs.map((faq, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div className="accordion-item mb-3 border rounded-3 overflow-hidden" key={index}>
                        <h3 className="accordion-header">
                          <button
                            className={`accordion-button fw-semibold ${!isOpen ? "collapsed" : ""}`}
                            type="button"
                            onClick={() => toggleFaq(index)}
                            aria-expanded={isOpen}
                          >
                            {faq.question}
                          </button>
                        </h3>
                        <div className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}>
                          <div className="accordion-body text-secondary">{faq.answer}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 7: CTA FINAL */}
        <section className="py-5 bg-primary text-white text-center">
          <div className="container py-lg-4">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <h2 className="display-6 fw-bold mb-3">
                  Pronto para elevar o nível digital do seu negócio em Teresina?
                </h2>
                <p className="lead opacity-90 mb-4">
                  Converse agora com a equipe da <strong>Primeira Classe</strong> e descubra
                  como colocar sua Landing Page ou Página Institucional no ar com agilidade.
                </p>
                <a
                  href={getWhatsAppLink(
                    "Olá! Quero solicitar um orçamento/diagnóstico para criar a página da minha empresa."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light btn-lg text-primary fw-bold px-5 py-3 shadow"
                >
                  Falar com a Primeira Classe no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER ENXUTO */}
      <footer className="py-4 bg-dark text-white-50 text-center small">
        <div className="container">
          <p className="mb-1 text-white fw-semibold">
            Primeira Classe — Desenvolvimento de Sistemas
          </p>
          <p className="mb-0">
            Teresina, Piauí • Engenharia de Software, Landing Pages e Soluções Web
          </p>
        </div>
      </footer>
    </div>
  );
}