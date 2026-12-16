import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SolutionsBanner from "@/components/SolutionsBanner";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { getActiveTeamMembers } from "@/lib/teamService";

import Link from "next/link";
import { teamMembers } from "@/data/team";

export default async function HomePage() {
  const activeTeamMembers = await getActiveTeamMembers();

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        {/* NOSSAS SOLUÇÕES */}
        <SolutionsBanner />

        {/* SERVIÇOS */}
        <section className="services-section section-padding" id="servicos">
          <div className="container">
            <Reveal className="section-header text-center">
              <span className="section-tag">O que fazemos</span>
              <h2>
                Tecnologia sob medida
                <span className="gradient-text-light"> para o seu negócio.</span>
              </h2>
              <p>
                Transformamos ideias em produtos digitais eficientes, intuitivos e preparados para o
                futuro.
              </p>
            </Reveal>

            <div className="row g-4 mt-4">
              <div className="col-md-6 col-xl-3">
                <Reveal>
                  <article className="service-card">
                    <div className="service-icon">
                      <i className="bi bi-window-stack"></i>
                    </div>
                    <span className="service-number">01</span>
                    <h3>Desenvolvimento de Sistemas</h3>
                    <p>
                      Criamos sistemas web personalizados, SaaS, CRMs, ERPs e painéis
                      administrativos para automatizar processos e melhorar a gestão.
                    </p>
                    <a href="/desenvolvimento-de-sistemas-teresina" className="service-link">
                      Quero desenvolver
                      <i className="bi bi-arrow-up-right"></i>
                    </a>
                  </article>
                </Reveal>
              </div>

              <div className="col-md-6 col-xl-3">
                <Reveal>
                  <article className="service-card">
                    <div className="service-icon">
                      <i className="bi bi-globe2"></i>
                    </div>
                    <span className="service-number">02</span>
                    <h3>Sites &amp; Landing Pages</h3>
                    <p>
                      Desenvolvemos sites institucionais modernos, responsivos e landing pages
                      estratégicas para fortalecer sua marca e converter visitantes.
                    </p>
                    <a href="/criacao-landing-page-teresina" className="service-link">
                      Quero meu site
                      <i className="bi bi-arrow-up-right"></i>
                    </a>
                  </article>
                </Reveal>
              </div>

              <div className="col-md-6 col-xl-3">
                <Reveal>
                  <article className="service-card">
                    <div className="service-icon">
                      <i className="bi bi-phone"></i>
                    </div>
                    <span className="service-number">03</span>
                    <h3>Aplicativos Mobile &amp; PWA</h3>
                    <p>
                      Soluções mobile-first e aplicativos que conectam sua empresa aos clientes com
                      praticidade, mobilidade e excelente experiência.
                    </p>
                    <a href="/aplicativos-mobile-pwa-teresina" className="service-link">
                      Quero um aplicativo
                      <i className="bi bi-arrow-up-right"></i>
                    </a>
                  </article>
                </Reveal>
              </div>

              <div className="col-md-6 col-xl-3">
                <Reveal>
                  <article className="service-card">
                    <div className="service-icon">
                      <i className="bi bi-diagram-3"></i>
                    </div>
                    <span className="service-number">04</span>
                    <h3>APIs &amp; Performance</h3>
                    <p>
                      Integramos plataformas, conectamos sistemas e otimizamos aplicações para
                      oferecer velocidade, estabilidade e eficiência.
                    </p>
                    <a href="/apis-e-performance-teresina" className="service-link">
                      Quero integrar
                      <i className="bi bi-arrow-up-right"></i>
                    </a>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section className="differentials-section section-padding" id="diferenciais">
          <div className="container">
            <div className="row align-items-center gy-5">
              <div className="col-lg-5">
                <Reveal className="differentials-content">
                  <span className="section-tag">Por que Primeira Classe?</span>
                  <h2>
                    Não entregamos apenas código.
                    <span className="gradient-text-light"> Entregamos soluções.</span>
                  </h2>
                  <p>
                    Cada projeto é uma oportunidade de resolver problemas reais. Unimos estratégia,
                    design e engenharia de software para criar experiências digitais que fazem a
                    diferença.
                  </p>
                  <a href="#contato" className="btn btn-primary-custom mt-3">
                    Vamos conversar
                    <i className="bi bi-arrow-up-right"></i>
                  </a>
                </Reveal>
              </div>

              <div className="col-lg-7">
                <div className="differentials-grid">
                  <Reveal>
                    <article className="differential-item">
                      <div className="differential-icon">
                        <i className="bi bi-kanban"></i>
                      </div>
                      <div>
                        <h3>Metodologias Ágeis</h3>
                        <p>
                          Desenvolvimento organizado, entregas incrementais e acompanhamento
                          contínuo de cada etapa.
                        </p>
                      </div>
                    </article>
                  </Reveal>

                  <Reveal>
                    <article className="differential-item">
                      <div className="differential-icon">
                        <i className="bi bi-phone"></i>
                      </div>
                      <div>
                        <h3>UX/UI Mobile-First</h3>
                        <p>
                          Interfaces intuitivas, acessíveis e pensadas para oferecer uma
                          experiência consistente em qualquer dispositivo.
                        </p>
                      </div>
                    </article>
                  </Reveal>

                  <Reveal>
                    <article className="differential-item">
                      <div className="differential-icon">
                        <i className="bi bi-shield-lock"></i>
                      </div>
                      <div>
                        <h3>Código Limpo &amp; Seguro</h3>
                        <p>
                          Arquitetura organizada, boas práticas de desenvolvimento e atenção à
                          segurança das aplicações.
                        </p>
                      </div>
                    </article>
                  </Reveal>

                  <Reveal>
                    <article className="differential-item">
                      <div className="differential-icon">
                        <i className="bi bi-headset"></i>
                      </div>
                      <div>
                        <h3>Suporte Contínuo</h3>
                        <p>
                          Acompanhamento técnico, melhorias evolutivas e suporte para manter sua
                          solução funcionando.
                        </p>
                      </div>
                    </article>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* EQUIPE (Alimentada pelo Supabase) */}
        <section className="team-section section-padding" id="equipe">
          <div className="container">
            <Reveal className="section-header text-center">
              <span className="section-tag">Quem somos</span>
              <h2>
                As pessoas por trás
                <span className="gradient-text-light"> da tecnologia.</span>
              </h2>
              <p>
                Uma equipe de especialistas apaixonados por tecnologia, inovação e desenvolvimento
                de soluções.
              </p>
            </Reveal>

            <div className="row g-4 mt-4">
              {activeTeamMembers.map((member) => (
                <div className="col-md-6 col-lg-3" key={member.id}>
                  <Reveal>
                    <article className="team-card">
                      <div className="team-image-wrapper">
                        <Link href={`/equipe/${member.slug}`}>
                          <img
                            src={member.avatar_url || "/img/placeholder-user.webp"}
                            alt={`Foto de ${member.nome_artistico}`}
                            className="team-image"
                            loading="lazy"
                          />
                          <div className="team-image-overlay"></div>
                        </Link>

                        <div className="team-social">
                          {member.instagram_url && (
                            <a
                              href={member.instagram_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Instagram de ${member.nome_artistico}`}
                            >
                              <i className="bi bi-instagram"></i>
                            </a>
                          )}
                          {member.github_url && (
                            <a
                              href={member.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`GitHub de ${member.nome_artistico}`}
                            >
                              <i className="bi bi-github"></i>
                            </a>
                          )}
                          {member.linkedin_url && (
                            <a
                              href={member.linkedin_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`LinkedIn de ${member.nome_artistico}`}
                            >
                              <i className="bi bi-linkedin"></i>
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="team-info" id={member.slug}>
                        <span className="team-role">{member.funcao}</span>
                        <h3>
                          <Link href={`/equipe/${member.slug}`} className="text-dark">
                            {member.nome_artistico}
                          </Link>
                        </h3>
                        <p>{member.biografia_resumida}</p>

                        <Link
                          href={`/equipe/${member.slug}`}
                          className="service-link mt-3 d-inline-flex"
                        >
                          Ver perfil completo <i className="bi bi-arrow-up-right"></i>
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* CTA INTERMEDIÁRIO */}
        <section className="cta-section">
          <div className="container">
            <Reveal className="cta-box">
              <div className="cta-content">
                <span className="section-tag cta-tag">Seu próximo projeto começa aqui</span>
                <h2>
                  Sua ideia merece
                  <span className="gradient-text"> primeira classe.</span>
                </h2>
                <p>Vamos transformar desafios em oportunidades através da tecnologia.</p>
              </div>

              <a href="#contato" className="btn btn-primary-custom btn-lg">
                Iniciar meu projeto
                <i className="bi bi-arrow-up-right"></i>
              </a>
            </Reveal>
          </div>
        </section>

        {/* CONTATO */}
        <section className="contact-section section-padding" id="contato">
          <div className="container">
            <Reveal className="section-header text-center">
              <span className="section-tag">Fale conosco</span>
              <h2>
                Vamos tirar sua ideia
                <span className="gradient-text-light"> do papel?</span>
              </h2>
              <p>
                Conte-nos sobre seu projeto. Estamos prontos para encontrar a melhor solução para
                você.
              </p>
            </Reveal>

            <div className="row g-4 mt-4">
              <div className="col-lg-7">
                <Reveal className="contact-form-card">
                  <ContactForm />
                </Reveal>
              </div>

              <div className="col-lg-5">
                <Reveal className="contact-info-card">
                  <span className="section-tag contact-tag">Informações de contato</span>
                  <h3>Estamos prontos para conversar.</h3>
                  <p>
                    Entre em contato diretamente com nossa equipe e descubra como podemos ajudar
                    seu negócio.
                  </p>

                  <div className="contact-info-list">
                    <div className="contact-info-item">
                      <div className="contact-info-icon">
                        <i className="bi bi-envelope"></i>
                      </div>
                      <div>
                        <span>E-mail</span>
                        <a href="mailto:contato@primeiraclasse.dev.br">
                          contato@primeiraclasse.dev.br
                        </a>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <div className="contact-info-icon">
                        <i className="bi bi-whatsapp"></i>
                      </div>
                      <div>
                        <span>WhatsApp</span>
                        <a
                          href="https://wa.me/5586988978435"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Fale com nossa equipe
                        </a>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <div className="contact-info-icon">
                        <i className="bi bi-geo-alt"></i>
                      </div>
                      <div>
                        <span>Localização</span>
                        <p>Teresina - Piauí, Brasil</p>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <div className="contact-info-icon">
                        <i className="bi bi-clock"></i>
                      </div>
                      <div>
                        <span>Atendimento</span>
                        <p>
                          Segunda a sexta-feira
                          <br />
                          Horário comercial
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="contact-social">
                    <span>Conecte-se conosco</span>
                    <div className="social-links">
                      <a
                        href="https://www.linkedin.com/company/primeira-classe-dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn da Primeira Classe"
                      >
                        <i className="bi bi-linkedin"></i>
                      </a>
                      <a
                        href="https://github.com/primeiraclassedev"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub da Primeira Classe"
                      >
                        <i className="bi bi-github"></i>
                      </a>
                      <a
                        href="https://instagram.com/primeiraclassedev"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram da Primeira Classe"
                      >
                        <i className="bi bi-instagram"></i>
                      </a>
                      <a
                        href="https://x.com/primeiraclassed"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X da Primeira Classe"
                      >
                        <i className="bi bi-twitter-x"></i>
                      </a>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}