"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const WHATSAPP_NUMBER = "5586988978435"; // Substitua pelo WhatsApp comercial oficial da Primeira Classe
const WHATSAPP_DEFAULT_MSG =
  "Olá! Vi a página de APIs & Performance da Primeira Classe e gostaria de solicitar uma avaliação técnica para integrar sistemas ou otimizar nossa aplicação.";

function getWhatsAppLink(customMessage) {
  const text = encodeURIComponent(customMessage || WHATSAPP_DEFAULT_MSG);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export default function ApisPerformanceClient() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "O que é integração via API e como ela elimina trabalho manual?",
      answer:
        "Uma API funciona como uma ponte segura que permite que dois ou mais sistemas conversem automaticamente. Quando uma venda acontece no seu site ou um agendamento é feito, os dados são enviados instantaneamente para o financeiro, CRM ou WhatsApp — sem que ninguém precise copiar e colar informações.",
    },
    {
      question: "Quais ferramentas e plataformas vocês conseguem conectar?",
      answer:
        "Desenvolvemos integrações sob medida entre sistemas web, bancos de dados, gateways de pagamento (Pix, cartão e boleto), API oficial do WhatsApp, ERPs, CRMs, plataformas de ensino, emissores de notas fiscais e planilhas corporativas.",
    },
    {
      question: "Por que a performance de um site ou sistema impacta tanto nas vendas?",
      answer:
        "Cada segundo extra de carregamento no celular aumenta drasticamente a desistência de clientes e encarece seus anúncios pagos. Além disso, o Google utiliza métricas de velocidade (Core Web Vitals) como critério de posicionamento. Otimizar a performance significa converter mais com o mesmo tráfego.",
    },
    {
      question: "Vocês atuam em aplicações ou sites que já estão no ar?",
      answer:
        "Sim. Realizamos diagnóstico de gargalos em aplicações existentes — analisando consultas lentas ao banco de dados, excesso de requisições, ausência de cache e configuração de servidor — para devolver velocidade e estabilidade sem precisar refazer tudo do zero.",
    },
    {
      question: "As integrações possuem monitoramento e segurança de dados?",
      answer:
        "Sim. Implementamos autenticação por tokens, criptografia em trânsito (HTTPS), tratamento de falhas com filas de reprocessamento e registros de auditoria (logs) em conformidade com a LGPD.",
    },
  ];

  return (
    <div className="api-teresina-wrapper bg-white text-dark">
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
        {/* BLOCO 1: HERO SECTION */}
        <section className="py-5 bg-light border-bottom">
          <div className="container py-lg-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill mb-3 fw-semibold">
                  APIs, Integrações &amp; Performance em Teresina e Piauí
                </span>

                <h1 className="display-5 fw-bold text-dark lh-sm mb-3">
                  Conecte seus sistemas e{" "}
                  <span className="text-primary">acelere suas aplicações</span> para operar sem
                  gargalos.
                </h1>

                <p className="lead text-secondary mb-4">
                  Integramos plataformas, automatizamos fluxos de dados via{" "}
                  <strong>APIs</strong> e otimizamos a <strong>performance</strong> de sites e
                  sistemas para entregar velocidade, estabilidade e eficiência operacional.
                </p>

                <div className="d-flex flex-column flex-sm-row gap-3 mb-3">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg fw-semibold px-4 py-3 shadow-sm"
                  >
                    Solicitar diagnóstico técnico
                  </a>
                  <a
                    href="#pilares-api-performance"
                    className="btn btn-outline-secondary btn-lg px-4 py-3"
                  >
                    Conhecer soluções
                  </a>
                </div>

                <p className="small text-muted mb-0">
                  ✓ Integração entre ferramentas &nbsp;•&nbsp; ✓ Otimização de velocidade e
                  banco de dados &nbsp;•&nbsp; ✓ Suporte especializado em Teresina
                </p>
              </div>

              {/* CARD DE IMPACTO OPERACIONAL */}
              <div className="col-lg-5">
                <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                  <div className="card-header bg-dark text-white py-3 px-4 d-flex align-items-center justify-content-between">
                    <span className="small fw-semibold">Eficiência e Velocidade Real</span>
                    <span className="badge bg-success">Alta Disponibilidade</span>
                  </div>
                  <div className="card-body p-4 bg-white">
                    <ul className="list-unstyled mb-4 d-flex flex-column gap-3">
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">1</span>
                        <div>
                          <strong className="d-block text-dark">
                            Fim da Digitação Duplicada
                          </strong>
                          <span className="small text-secondary">
                            Seus sistemas passam a trocar informações automaticamente em tempo
                            real, sem intervenção manual.
                          </span>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">2</span>
                        <div>
                          <strong className="d-block text-dark">
                            Carregamento Instantâneo
                          </strong>
                          <span className="small text-secondary">
                            Aplicações otimizadas respondem em milissegundos, retendo mais
                            visitantes e aumentando a produtividade interna.
                          </span>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">3</span>
                        <div>
                          <strong className="d-block text-dark">
                            Estabilidade para Crescer
                          </strong>
                          <span className="small text-secondary">
                            Infraestrutura preparada para suportar picos de acesso e aumento no
                            volume de transações sem quedas.
                          </span>
                        </div>
                      </li>
                    </ul>

                    <a
                      href={getWhatsAppLink(
                        "Olá! Quero entender como vocês podem integrar nossos sistemas ou melhorar a velocidade da nossa aplicação."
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

        {/* BLOCO 2: IDENTIFICAÇÃO DOS GARGALOS */}
        <section className="py-5">
          <div className="container py-lg-3">
            <div className="row justify-content-center text-center mb-5">
              <div className="col-lg-8">
                <h2 className="fw-bold mb-3">
                  Sistemas isolados e páginas lentas custam caro todos os dias
                </h2>
                <p className="text-secondary fs-5">
                  Mesmo sem aparecer diretamente no extrato bancário, a ineficiência técnica
                  consome horas da sua equipe e faz clientes desistirem antes de concluir uma
                  compra.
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
                    <h3 className="h5 fw-bold mb-2">Ilhas de Informação</h3>
                    <p className="text-secondary mb-0">
                      Vendas em um sistema, financeiro em outro e atendimento no WhatsApp sem
                      comunicação entre si — gerando atrasos e falhas humanas.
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
                    <h3 className="h5 fw-bold mb-2">Lentidão que Afasta Clientes</h3>
                    <p className="text-secondary mb-0">
                      Sites e sistemas que demoram segundos para responder derrubam sua taxa de
                      conversão no celular e prejudicam o posicionamento no Google.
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
                    <h3 className="h5 fw-bold mb-2">Instabilidade em Horários de Pico</h3>
                    <p className="text-secondary mb-0">
                      Consultas mal otimizadas no banco de dados e servidores mal configurados
                      causam travamentos justamente quando sua empresa mais vende.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 3: PILARES DE ATUAÇÃO (APIs + PERFORMANCE) */}
        <section id="pilares-api-performance" className="py-5 bg-dark text-white">
          <div className="container py-lg-3">
            <div className="row justify-content-center text-center mb-5">
              <div className="col-lg-8">
                <span className="text-info fw-semibold text-uppercase small">
                  Engenharia de Integração &amp; Velocidade
                </span>
                <h2 className="fw-bold mt-2 mb-3">
                  Como conectamos e aceleramos a operação da sua empresa
                </h2>
                <p className="text-light opacity-75">
                  Atuamos tanto na construção de novas APIs quanto na otimização profunda de
                  aplicações web e bancos de dados já em produção.
                </p>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Desenvolvimento de APIs REST
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Criação de APIs seguras, documentadas e escaláveis para alimentar sites,
                      aplicativos mobile, parceiros comerciais e painéis internos.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Integração de Plataformas
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Conexão automática entre ERPs, CRMs, gateways de pagamento (Pix/cartão),
                      WhatsApp, Webhooks e serviços em nuvem.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Otimização Web &amp; SEO Técnico
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Melhoria de Core Web Vitals, redução de tempo de carregamento, otimização
                      de imagens, bundle e renderização para ranquear melhor no Google.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Tuning de Banco de Dados
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Análise de consultas lentas (SQL/PostgreSQL), indexação estratégica,
                      camadas de cache e ajuste de infraestrutura para máxima estabilidade.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 4: EXEMPLOS PRÁTICOS DE APLICAÇÃO */}
        <section className="py-5">
          <div className="container py-lg-3">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <span className="text-primary fw-semibold text-uppercase small">
                  Resultados na Prática
                </span>
                <h2 className="fw-bold mt-2 mb-3">
                  O que muda quando sua arquitetura trabalha a seu favor
                </h2>
                <p className="text-secondary mb-4">
                  Empresas e profissionais de Teresina ganham tempo operacional, reduzem
                  falhas e oferecem uma experiência muito mais rápida ao cliente final.
                </p>
                <a
                  href={getWhatsAppLink(
                    "Olá! Gostaria de agendar uma análise técnica de integração ou performance."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary fw-semibold px-4 py-2"
                >
                  Agendar análise técnica
                </a>
              </div>

              <div className="col-lg-7">
                <div className="row g-4">
                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Cobranças e Confirmações Automáticas
                      </h3>
                      <p className="small text-secondary mb-0">
                        Integração direta com Pix e cartões: assim que o pagamento é aprovado,
                        o sistema libera o acesso ou envia o comprovante no WhatsApp.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Sincronização entre Site, CRM e Estoque
                      </h3>
                      <p className="small text-secondary mb-0">
                        Leads captados na sua landing page caem imediatamente no funil
                        comercial com alertas automáticos para o time de atendimento.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Aceleração de Sites e Portais Lentos
                      </h3>
                      <p className="small text-secondary mb-0">
                        Redução drástica do tempo de abertura em conexões 4G/5G, elevando a
                        nota de desempenho e evitando perda de visitantes qualificados.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Relatórios e Dashboards Unificados
                      </h3>
                      <p className="small text-secondary mb-0">
                        Consolidação automática de dados vindos de diferentes fontes em um
                        único painel gerencial confiável e atualizado em tempo real.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 5: METODOLOGIA DE DIAGNÓSTICO E EXECUÇÃO */}
        <section className="py-5 bg-light border-top border-bottom">
          <div className="container py-lg-3">
            <div className="text-center mb-5">
              <h2 className="fw-bold">Nosso processo técnico em 4 etapas</h2>
              <p className="text-secondary">
                Segurança e previsibilidade para evoluir sua infraestrutura sem parar sua
                operação.
              </p>
            </div>

            <div className="row g-4">
              {[
                {
                  step: "01",
                  title: "Auditoria e Mapeamento",
                  desc: "Analisamos os fluxos de dados atuais, documentações de APIs e métricas reais de velocidade e servidor.",
                },
                {
                  step: "02",
                  title: "Arquitetura da Solução",
                  desc: "Definimos o desenho técnico da integração ou o plano de otimização com foco em segurança e estabilidade.",
                },
                {
                  step: "03",
                  title: "Implementação e Testes",
                  desc: "Desenvolvemos os conectores, ajustamos consultas e validamos tudo em ambiente controlado antes de ir ao ar.",
                },
                {
                  step: "04",
                  title: "Deploy e Monitoramento",
                  desc: "Publicamos com zero interrupção e acompanhamos métricas de resposta e logs de operação.",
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
                  Dúvidas Frequentes sobre APIs &amp; Performance
                </h2>

                <div className="accordion" id="faqApisAccordion">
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
                  Pronto para integrar seus sistemas e ganhar máxima velocidade?
                </h2>
                <p className="lead opacity-90 mb-4">
                  Converse com a equipe técnica da <strong>Primeira Classe</strong> em Teresina
                  e descubra como eliminar gargalos operacionais na sua empresa.
                </p>
                <a
                  href={getWhatsAppLink(
                    "Olá! Quero conversar sobre integração de APIs ou otimização de performance com a Primeira Classe."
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
            Teresina, Piauí • Integração de APIs, Otimização de Performance e Engenharia de
            Software
          </p>
        </div>
      </footer>
    </div>
  );
}