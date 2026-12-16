"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const WHATSAPP_NUMBER = "5586988978435"; // Substitua pelo WhatsApp comercial oficial da Primeira Classe
const WHATSAPP_DEFAULT_MSG =
  "Olá! Vi a página de Aplicativos Mobile & PWA da Primeira Classe e quero entender qual a melhor solução para o meu negócio em Teresina.";

function getWhatsAppLink(customMessage) {
  const text = encodeURIComponent(customMessage || WHATSAPP_DEFAULT_MSG);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export default function AplicativosTeresinaClient() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "O que é um PWA (Progressive Web App) e como ele funciona no celular?",
      answer:
        "Um PWA é uma aplicação moderna que une o alcance da web com a experiência de um aplicativo nativo. Seu cliente acessa por um link direto e pode adicionar o ícone da sua marca na tela inicial do Android ou iPhone, navegando em tela cheia, com abertura instantânea e recursos avançados.",
    },
    {
      question: "Qual a vantagem do PWA em comparação a um aplicativo tradicional?",
      answer:
        "Com o PWA, sua empresa atende usuários de Android, iOS e desktop a partir de um único desenvolvimento — reduzindo significativamente o investimento inicial e o tempo de lançamento. Além disso, o cliente não precisa baixar arquivos pesados nem depender da burocracia das lojas para receber atualizações.",
    },
    {
      question: "Quais negócios em Teresina mais se beneficiam de um App ou PWA?",
      answer:
        "Comércios e operações de delivery que querem canal próprio de pedidos sem taxas por venda, clínicas e profissionais da saúde com agendamentos recorrentes, academias, instituições de ensino, programas de fidelidade e empresas com equipes externas que precisam registrar dados em campo.",
    },
    {
      question: "É possível integrar pagamentos, WhatsApp e painel de gestão?",
      answer:
        "Sim. Todos os nossos aplicativos e PWAs são conectados a um painel administrativo web completo para você gerenciar pedidos, usuários, agendamentos e métricas, além de integrações com Pix, cartão de crédito e mensagens automáticas no WhatsApp.",
    },
    {
      question: "Vocês oferecem suporte e evolução após o lançamento?",
      answer:
        "Sim. Acompanhamos a implantação, orientamos como incentivar seus clientes a instalarem o app e permanecemos disponíveis em Teresina para manter a infraestrutura estável e adicionar novos recursos conforme seu negócio cresce.",
    },
  ];

  return (
    <div className="app-teresina-wrapper bg-white text-dark">
      {/* HEADER MINIMALISTA COM LINK PARA A HOME */}
      <header className="sticky-top bg-white border-bottom py-3 shadow-sm">
        <div className="container d-flex justify-content-between align-items-center">
          <Link
            href="/"
            className="lp-brand text-decoration-none d-flex align-items-center gap-2"
            aria-label="Ir para a página inicial da Primeira Classe"
          >
            <Image
              src="/img/logo-icone.png"
              alt="Logotipo da Primeira Classe"
              width={36}
              height={36}
              priority
              className="lp-brand__logo rounded"
            />
            <span className="lp-brand__text d-flex flex-column lh-1">
              <strong className="fs-6 text-primary">Primeira Classe</strong>
              <small className="text-secondary" style={{ fontSize: "0.75rem" }}>
                Desenvolvimento de Sistemas
              </small>
            </span>
          </Link>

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
        {/* BLOCO 1: HERO SECTION (PROPOSTA DE VALOR + FOCO MOBILE-FIRST) */}
        <section className="py-5 bg-light border-bottom">
          <div className="container py-lg-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill mb-3 fw-semibold">
                  Aplicativos Mobile &amp; PWA em Teresina e Piauí
                </span>

                <h1 className="display-5 fw-bold text-dark lh-sm mb-3">
                  Coloque a sua empresa na{" "}
                  <span className="text-primary">tela inicial do celular</span> dos seus
                  clientes.
                </h1>

                <p className="lead text-secondary mb-4">
                  Soluções <strong>mobile-first</strong> e aplicativos sob medida que
                  conectam seu negócio aos clientes com praticidade, mobilidade e excelente
                  experiência — sem as barreiras de custo e demora dos modelos tradicionais.
                </p>

                <div className="d-flex flex-column flex-sm-row gap-3 mb-3">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg fw-semibold px-4 py-3 shadow-sm"
                  >
                    Solicitar diagnóstico para meu app
                  </a>
                  <a
                    href="#pwa-vantagens"
                    className="btn btn-outline-secondary btn-lg px-4 py-3"
                  >
                    Entender como funciona o PWA
                  </a>
                </div>

                <p className="small text-muted mb-0">
                  ✓ Compatível com Android, iOS e Desktop &nbsp;•&nbsp; ✓ Painel de gestão web
                  incluso &nbsp;•&nbsp; ✓ Atendimento local em Teresina
                </p>
              </div>

              {/* CARD DE EXPERIÊNCIA MOBILE */}
              <div className="col-lg-5">
                <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                  <div className="card-header bg-dark text-white py-3 px-4 d-flex align-items-center justify-content-between">
                    <span className="small fw-semibold">Experiência Mobile-First</span>
                    <span className="badge bg-success">Android &amp; iOS</span>
                  </div>
                  <div className="card-body p-4 bg-white">
                    <ul className="list-unstyled mb-4 d-flex flex-column gap-3">
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">1</span>
                        <div>
                          <strong className="d-block text-dark">
                            Acesso em 1 Toque na Tela Inicial
                          </strong>
                          <span className="small text-secondary">
                            Seu cliente abre seu catálogo, agendamentos ou área exclusiva sem
                            precisar buscar no Google toda vez.
                          </span>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">2</span>
                        <div>
                          <strong className="d-block text-dark">
                            Canal Próprio sem Taxas por Pedido
                          </strong>
                          <span className="small text-secondary">
                            Fidelize sua base e venda diretamente sem dividir sua margem com
                            plataformas intermediárias.
                          </span>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">3</span>
                        <div>
                          <strong className="d-block text-dark">
                            Rápido, Leve e Sempre Atualizado
                          </strong>
                          <span className="small text-secondary">
                            Carregamento instantâneo mesmo em redes móveis 4G/5G e
                            atualizações automáticas sem atrito.
                          </span>
                        </div>
                      </li>
                    </ul>

                    <a
                      href={getWhatsAppLink(
                        "Olá! Quero saber como funciona o desenvolvimento de um Aplicativo ou PWA para minha empresa."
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
                  Por que muitas empresas de Teresina perdem recompra e agilidade no celular?
                </h2>
                <p className="text-secondary fs-5">
                  Hoje a jornada do consumidor acontece quase inteira no smartphone, mas muitas
                  operações ainda oferecem experiências lentas ou dependem de terceiros.
                </p>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="card h-100 border-0 bg-light rounded-4 p-4">
                  <div className="card-body p-0">
                    <span className="badge bg-danger-subtle text-danger mb-3 px-3 py-2">
                      Desafio #1
                    </span>
                    <h3 className="h5 fw-bold mb-2">Dependência de Apps Terceiros</h3>
                    <p className="text-secondary mb-0">
                      Plataformas de marketplace e agendamento cobram comissões altas e ainda
                      exibem seus concorrentes lado a lado com a sua marca.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card h-100 border-0 bg-light rounded-4 p-4">
                  <div className="card-body p-0">
                    <span className="badge bg-danger-subtle text-danger mb-3 px-3 py-2">
                      Desafio #2
                    </span>
                    <h3 className="h5 fw-bold mb-2">Atrito na Experiência Mobile</h3>
                    <p className="text-secondary mb-0">
                      Formulários confusos, sites que não se adaptam ao toque e demora no
                      atendimento manual fazem o cliente desistir antes de concluir o pedido.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card h-100 border-0 bg-light rounded-4 p-4">
                  <div className="card-body p-0">
                    <span className="badge bg-danger-subtle text-danger mb-3 px-3 py-2">
                      Desafio #3
                    </span>
                    <h3 className="h5 fw-bold mb-2">Custo Alto dos Apps Tradicionais</h3>
                    <p className="text-secondary mb-0">
                      Desenvolver dois aplicativos separados (Android e iOS) do zero costuma
                      exigir investimentos elevados que não cabem na realidade de PMEs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 3: O QUE É PWA E POR QUE É A ESCOLHA INTELIGENTE (AEO/GEO) */}
        <section id="pwa-vantagens" className="py-5 bg-dark text-white">
          <div className="container py-lg-3">
            <div className="row justify-content-center text-center mb-5">
              <div className="col-lg-8">
                <span className="text-info fw-semibold text-uppercase small">
                  Tecnologia Progressive Web App
                </span>
                <h2 className="fw-bold mt-2 mb-3">
                  O melhor da web unido à praticidade de um aplicativo instalado
                </h2>
                <p className="text-light opacity-75">
                  Um <strong>Progressive Web App (PWA)</strong> entrega experiência fluida de
                  aplicativo diretamente pelo navegador, permitindo instalação na tela inicial
                  com uma fração do custo tradicional.
                </p>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Multiplataforma Real
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Um único desenvolvimento funciona perfeitamente em smartphones Android,
                      iPhones (iOS), tablets e computadores da sua equipe.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Instalação Sem Atrito
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      O cliente instala direto pelo link ou QR Code na loja/consultório, sem
                      precisar baixar dezenas de megabytes nem lembrar senhas de loja.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Notificações e Engajamento
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Envie lembretes de consulta, status de pedido, novidades e campanhas de
                      recompra diretamente para o celular do cliente.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Indexável no Google
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Diferente de apps fechados, um PWA também pode ser encontrado nas buscas
                      do Google em Teresina, ampliando sua aquisição orgânica.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 4: APLICAÇÕES PRÁTICAS POR SEGMENTO */}
        <section className="py-5">
          <div className="container py-lg-3">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <span className="text-primary fw-semibold text-uppercase small">
                  Casos de Uso Reais
                </span>
                <h2 className="fw-bold mt-2 mb-3">
                  Soluções mobile pensadas para o dia a dia do seu negócio
                </h2>
                <p className="text-secondary mb-4">
                  Desenvolvemos desde aplicativos voltados ao cliente final até ferramentas
                  mobile para equipes externas e operações internas.
                </p>
                <a
                  href={getWhatsAppLink(
                    "Olá! Tenho uma ideia de aplicativo/PWA para o meu segmento e gostaria de conversar."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary fw-semibold px-4 py-2"
                >
                  Validar minha ideia de app
                </a>
              </div>

              <div className="col-lg-7">
                <div className="row g-4">
                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Pedidos, Catálogos e Delivery Próprio
                      </h3>
                      <p className="small text-secondary mb-0">
                        Restaurantes, confeitarias, distribuidoras e lojas locais com cardápio
                        interativo, carrinho ágil, Pix e acompanhamento de pedidos.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Agendamento e Área do Paciente/Cliente
                      </h3>
                      <p className="small text-secondary mb-0">
                        Clínicas, consultórios, barbearias e estúdios com marcação de horários
                        em segundos, histórico e lembretes automáticos.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Clubes de Fidelidade e Assinaturas
                      </h3>
                      <p className="small text-secondary mb-0">
                        Programas de pontos, cashback, carteirinha digital e benefícios
                        exclusivos para aumentar a recorrência de compra.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Operação Externa e Equipes em Campo
                      </h3>
                      <p className="small text-secondary mb-0">
                        Checklists digitais, vistorias, ordens de serviço, leitura de QR Code e
                        registros rápidos pelo celular mesmo com internet instável.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 5: COMO FUNCIONA */}
        <section className="py-5 bg-light border-top border-bottom">
          <div className="container py-lg-3">
            <div className="text-center mb-5">
              <h2 className="fw-bold">Do conceito ao aplicativo no ar em 4 etapas</h2>
              <p className="text-secondary">
                Processo ágil e transparente para você lançar sua solução mobile com segurança.
              </p>
            </div>

            <div className="row g-4">
              {[
                {
                  step: "01",
                  title: "Imersão e Jornada Mobile",
                  desc: "Definimos as funcionalidades essenciais, o fluxo de navegação no celular e as integrações necessárias.",
                },
                {
                  step: "02",
                  title: "Design UI/UX Mobile-First",
                  desc: "Projetamos telas limpas, botões confortáveis para o toque e identidade visual alinhada à sua marca.",
                },
                {
                  step: "03",
                  title: "Desenvolvimento e Painel Web",
                  desc: "Codificamos o aplicativo/PWA e o painel administrativo para você gerenciar tudo com autonomia.",
                },
                {
                  step: "04",
                  title: "Publicação e Ativação",
                  desc: "Colocamos a aplicação no ar com certificado de segurança, testes reais em dispositivos e suporte local.",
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

        {/* BLOCO 6: FAQ (PERGUNTAS FREQUENTES — OTIMIZADO PARA AEO/GEO) */}
        <section className="py-5">
          <div className="container py-lg-3">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <h2 className="fw-bold text-center mb-4">
                  Dúvidas Frequentes sobre Aplicativos Mobile &amp; PWA
                </h2>

                <div className="accordion" id="faqAplicativosAccordion">
                  {faqs.map((faq, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div
                        className="accordion-item mb-3 border rounded-3 overflow-hidden"
                        key={index}
                      >
                        <h3 className="accordion-header">
                          <button
                            className={`accordion-button fw-semibold ${
                              !isOpen ? "collapsed" : ""
                            }`}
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
                  Pronto para levar sua empresa para o bolso dos seus clientes?
                </h2>
                <p className="lead opacity-90 mb-4">
                  Converse com a equipe da <strong>Primeira Classe</strong> em Teresina e
                  descubra como criar um Aplicativo Mobile ou PWA sob medida para o seu
                  negócio.
                </p>
                <a
                  href={getWhatsAppLink(
                    "Olá! Quero conversar sobre o desenvolvimento de um Aplicativo Mobile ou PWA para minha empresa."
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
            Teresina, Piauí • Aplicativos Mobile, PWA e Engenharia de Software Sob Medida
          </p>
        </div>
      </footer>
    </div>
  );
}