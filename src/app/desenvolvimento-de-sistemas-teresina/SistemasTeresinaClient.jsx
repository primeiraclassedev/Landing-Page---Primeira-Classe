"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const WHATSAPP_NUMBER = "5586988978435"; // Substitua pelo WhatsApp comercial oficial da Primeira Classe
const WHATSAPP_DEFAULT_MSG =
  "Olá! Vi a página de Desenvolvimento de Sistemas da Primeira Classe e gostaria de agendar um diagnóstico técnico para um projeto.";

function getWhatsAppLink(customMessage) {
  const text = encodeURIComponent(customMessage || WHATSAPP_DEFAULT_MSG);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export default function SistemasTeresinaClient() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question:
        "Quando vale a pena investir em um sistema sob medida em vez de um software pronto?",
      answer:
        "Um sistema sob medida é a escolha ideal quando ferramentas prontas engessam sua operação, exigem retrabalho em planilhas paralelas ou encarecem conforme sua equipe cresce. No desenvolvimento personalizado, cada tela, regra de negócio e relatório é projetado exatamente para o fluxo da sua empresa.",
    },
    {
      question: "Como funciona o levantamento de requisitos e a definição de escopo?",
      answer:
        "Conduzimos uma sessão de mapeamento operacional para entender seus processos, papéis de usuários e metas. Transformamos essas necessidades em um escopo claro com entregas por etapas, permitindo que você acompanhe a evolução real do sistema desde as primeiras semanas.",
    },
    {
      question: "Os sistemas seguem boas práticas de segurança e conformidade com a LGPD?",
      answer:
        "Sim. Estruturamos autenticação segura, controle de permissões por nível de acesso, proteção contra vulnerabilidades web comuns, registros de auditoria e rotinas de backup, garantindo integridade e privacidade para dados de clientes, pacientes ou alunos.",
    },
    {
      question: "Vocês integram o sistema com WhatsApp, pagamentos ou outras ferramentas?",
      answer:
        "Sim. Construímos integrações via API para conectar sua plataforma web a notificações automatizadas no WhatsApp, meios de pagamento, sistemas financeiros e bancos de dados legados, centralizando toda a operação em um único painel.",
    },
    {
      question: "Como funciona o suporte e a evolução após a entrega?",
      answer:
        "Por estarmos sediados em Teresina, oferecemos acompanhamento próximo para implantação, treinamento da equipe, monitoramento de infraestrutura e desenvolvimento contínuo de novas funcionalidades à medida que sua empresa escala.",
    },
  ];

  return (
    <div className="sys-teresina-wrapper bg-white text-dark">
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
            Agendar diagnóstico
          </a>
        </div>
      </header>

      <main>
        {/* BLOCO 1: HERO SECTION (PROPOSTA DE VALOR + DEFINIÇÃO AEO) */}
        <section className="py-5 bg-light border-bottom">
          <div className="container py-lg-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill mb-3 fw-semibold">
                  Engenharia de Software em Teresina e Piauí
                </span>

                <h1 className="display-5 fw-bold text-dark lh-sm mb-3">
                  Sistemas web sob medida para{" "}
                  <span className="text-primary">escalar sua operação</span> sem planilhas
                  improvisadas.
                </h1>

                <p className="lead text-secondary mb-4">
                  Projetamos e desenvolvemos plataformas web, painéis administrativos,
                  automações e APIs seguras para empresas e instituições de Teresina que
                  precisam de controle, velocidade e previsibilidade operacional.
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
                    href="#solucoes-sistemas"
                    className="btn btn-outline-secondary btn-lg px-4 py-3"
                  >
                    Ver tipos de sistemas
                  </a>
                </div>

                <p className="small text-muted mb-0">
                  ✓ Arquitetura moderna (Python, Django, React &amp; Next.js) &nbsp;•&nbsp; ✓
                  Adequação à LGPD &nbsp;•&nbsp; ✓ Atendimento local em Teresina
                </p>
              </div>

              {/* CARD DE ARQUITETURA E ENTREGÁVEIS */}
              <div className="col-lg-5">
                <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                  <div className="card-header bg-dark text-white py-3 px-4 d-flex align-items-center justify-content-between">
                    <span className="small fw-semibold">Software alinhado ao seu processo</span>
                    <span className="badge bg-primary">100% Sob Medida</span>
                  </div>
                  <div className="card-body p-4 bg-white">
                    <ul className="list-unstyled mb-4 d-flex flex-column gap-3">
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">1</span>
                        <div>
                          <strong className="d-block text-dark">
                            Centralização de Dados em Nuvem
                          </strong>
                          <span className="small text-secondary">
                            Abandone arquivos espalhados e tenha indicadores em tempo real em
                            um painel web seguro.
                          </span>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">2</span>
                        <div>
                          <strong className="d-block text-dark">
                            Automação de Tarefas Repetitivas
                          </strong>
                          <span className="small text-secondary">
                            Reduza falhas humanas conectando fluxos internos, relatórios e
                            notificações automáticas.
                          </span>
                        </div>
                      </li>
                      <li className="d-flex align-items-start gap-3">
                        <span className="badge bg-primary rounded-circle p-2 mt-1">3</span>
                        <div>
                          <strong className="d-block text-dark">
                            Escalabilidade sem Taxa por Usuário
                          </strong>
                          <span className="small text-secondary">
                            Expanda sua equipe e volume de atendimentos sem ficar refém de
                            licenças caras de softwares genéricos.
                          </span>
                        </div>
                      </li>
                    </ul>

                    <a
                      href={getWhatsAppLink(
                        "Olá! Quero conversar sobre o desenvolvimento de um sistema sob medida para minha empresa."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-success w-100 fw-semibold py-2"
                    >
                      Falar com um engenheiro de software
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 2: DIAGNÓSTICO DE GARGALOS OPERACIONAIS */}
        <section className="py-5">
          <div className="container py-lg-3">
            <div className="row justify-content-center text-center mb-5">
              <div className="col-lg-8">
                <h2 className="fw-bold mb-3">
                  Sinais de que sua operação já ultrapassou o limite das planilhas e softwares
                  genéricos
                </h2>
                <p className="text-secondary fs-5">
                  Quando a empresa cresce, ferramentas improvisadas deixam de ajudar e passam a
                  travar o faturamento e a qualidade do atendimento.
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
                    <h3 className="h5 fw-bold mb-2">Retrabalho e Dados Duplicados</h3>
                    <p className="text-secondary mb-0">
                      Sua equipe precisa digitar a mesma informação em três lugares diferentes,
                      aumentando o risco de erros cadastrais, financeiros ou de estoque.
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
                    <h3 className="h5 fw-bold mb-2">Softwares Prontos Engessados</h3>
                    <p className="text-secondary mb-0">
                      Você paga caro por sistemas de prateleira cheios de funções inúteis, mas
                      que não resolvem a regra de negócio principal da sua empresa.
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
                    <h3 className="h5 fw-bold mb-2">Falta de Visibilidade Gerencial</h3>
                    <p className="text-secondary mb-0">
                      Tomar decisões exige horas consolidando relatórios manuais em vez de
                      acompanhar métricas confiáveis em tempo real pelo computador ou celular.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 3: SOLUÇÕES QUE DESENVOLVEMOS (AEO + SEGMENTAÇÃO) */}
        <section id="solucoes-sistemas" className="py-5 bg-dark text-white">
          <div className="container py-lg-3">
            <div className="row justify-content-center text-center mb-5">
              <div className="col-lg-8">
                <span className="text-info fw-semibold text-uppercase small">
                  Arquitetura Sob Medida
                </span>
                <h2 className="fw-bold mt-2 mb-3">
                  O que desenvolvemos na Primeira Classe
                </h2>
                <p className="text-light opacity-75">
                  Construímos soluções web robustas, acessíveis de qualquer navegador e
                  adaptadas à realidade operacional de empresas e instituições em Teresina.
                </p>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Sistemas de Gestão (ERP / CRM)
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Controle de clientes, contratos, agendamentos, estoque, ordens de serviço
                      e fluxo financeiro moldados exatamente ao processo da sua equipe.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Portais e Plataformas Web
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Áreas restritas para clientes, alunos ou pacientes, portais institucionais
                      dinâmicos e sistemas de atendimento digital com alta disponibilidade.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Automação e Integração de APIs
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Conexão entre sistemas existentes, automação de rotinas administrativas,
                      disparos inteligentes e geração automática de documentos e relatórios.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 text-white rounded-4 p-4">
                  <div className="card-body p-0">
                    <h3 className="h5 fw-bold text-info mb-3">
                      Produtos Digitais e SaaS (MVP)
                    </h3>
                    <p className="text-light opacity-75 small mb-0">
                      Desenvolvimento estruturado de plataformas multiempresa (SaaS) desde a
                      modelagem de banco de dados até a publicação em produção.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 4: PILARES DE ENGENHARIA E CONFIABILIDADE */}
        <section className="py-5">
          <div className="container py-lg-3">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <span className="text-primary fw-semibold text-uppercase small">
                  Padrão de Engenharia
                </span>
                <h2 className="fw-bold mt-2 mb-3">
                  Tecnologia consolidada para sistemas que não podem parar
                </h2>
                <p className="text-secondary mb-4">
                  Unimos boas práticas de arquitetura de software, testes automatizados e
                  proximidade regional em Teresina para entregar sistemas fáceis de usar e
                  preparados para evoluir.
                </p>
                <a
                  href={getWhatsAppLink(
                    "Olá! Gostaria de apresentar uma ideia de sistema e entender como vocês trabalham."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary fw-semibold px-4 py-2"
                >
                  Conversar sobre meu projeto
                </a>
              </div>

              <div className="col-lg-7">
                <div className="row g-4">
                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Stack Moderna e Escalável
                      </h3>
                      <p className="small text-secondary mb-0">
                        Utilizamos tecnologias amplamente adotadas no mercado como{" "}
                        <strong>Python, Django, React, Next.js e PostgreSQL</strong>, evitando
                        dependência de ferramentas obsoletas.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Segurança e Conformidade LGPD
                      </h3>
                      <p className="small text-secondary mb-0">
                        Controle de acesso por perfil, proteção de dados sensíveis, backups
                        automatizados e rastreabilidade completa das operações.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Qualidade e Testes Automatizados
                      </h3>
                      <p className="small text-secondary mb-0">
                        Validamos regras de negócio com rotinas de teste antes da publicação,
                        garantindo estabilidade nas atualizações futuras.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="border rounded-4 p-4 h-100">
                      <h3 className="h6 fw-bold text-primary mb-2">
                        Proximidade e Suporte Local
                      </h3>
                      <p className="small text-secondary mb-0">
                        Comunicação direta com a equipe técnica em Teresina, sem intermediários
                        ou chamados intermináveis quando você precisa ajustar algo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCO 5: METODOLOGIA DE DESENVOLVIMENTO */}
        <section className="py-5 bg-light border-top border-bottom">
          <div className="container py-lg-3">
            <div className="text-center mb-5">
              <h2 className="fw-bold">Como tiramos seu sistema do papel com previsibilidade</h2>
              <p className="text-secondary">
                Um método estruturado em 4 fases para você acompanhar cada avanço com clareza.
              </p>
            </div>

            <div className="row g-4">
              {[
                {
                  step: "01",
                  title: "Levantamento de Requisitos",
                  desc: "Mapeamos seus fluxos operacionais, regras de negócio e prioridades antes de escrever a primeira linha de código.",
                },
                {
                  step: "02",
                  title: "Modelagem e Prototipação",
                  desc: "Estruturamos o banco de dados e desenhamos interfaces intuitivas focadas na produtividade da sua equipe.",
                },
                {
                  step: "03",
                  title: "Desenvolvimento Iterativo",
                  desc: "Construímos o sistema em ciclos organizados com entregas validáveis e testes rigorosos de qualidade.",
                },
                {
                  step: "04",
                  title: "Implantação e Evolução",
                  desc: "Configuramos servidores seguros, realizamos o treinamento dos usuários e acompanhamos a operação no dia a dia.",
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
                  Perguntas Frequentes sobre Sistemas Sob Medida
                </h2>

                <div className="accordion" id="faqSistemasAccordion">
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
                  Pronto para transformar seus processos em um sistema eficiente?
                </h2>
                <p className="lead opacity-90 mb-4">
                  Converse com a equipe de engenharia da <strong>Primeira Classe</strong> em
                  Teresina e receba uma avaliação técnica sem compromisso para o seu projeto.
                </p>
                <a
                  href={getWhatsAppLink(
                    "Olá! Quero agendar uma conversa técnica para desenvolver um sistema sob medida."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light btn-lg text-primary fw-bold px-5 py-3 shadow"
                >
                  Agendar diagnóstico pelo WhatsApp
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
            Teresina, Piauí • Engenharia de Software, Sistemas Web Sob Medida e Automações
          </p>
        </div>
      </footer>
    </div>
  );
}