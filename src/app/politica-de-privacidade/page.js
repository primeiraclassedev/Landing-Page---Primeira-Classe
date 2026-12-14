import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Política de Privacidade | Primeira Classe",
  description:
    "Saiba como a Primeira Classe Desenvolvimento de Sistemas coleta, utiliza, armazena e protege seus dados pessoais em conformidade com a LGPD.",
  alternates: {
    canonical: "https://www.primeiraclasse.dev.br/politica-de-privacidade",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "130px", paddingBottom: "90px", minHeight: "80vh" }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              {/* Breadcrumb */}
              <nav aria-label="breadcrumb" className="mb-4">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href="/">Início</Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Política de Privacidade
                  </li>
                </ol>
              </nav>

              <article className="bg-white p-4 p-md-5 rounded-4 shadow-sm border">
                <span className="section-tag">Transparência &amp; LGPD</span>
                <h1 className="fw-bold mb-2">Política de Privacidade</h1>
                <p className="text-muted small mb-4">
                  Última atualização: 08 de dezembro de 2026
                </p>

                <p className="text-secondary mb-4">
                  A <strong>Primeira Classe — Desenvolvimento de Sistemas</strong> (&ldquo;nós&rdquo;,
                  &ldquo;nosso&rdquo; ou &ldquo;Primeira Classe&rdquo;), sediada em Teresina — Piauí,
                  Brasil, valoriza a privacidade e a segurança dos dados pessoais de seus usuários,
                  clientes e visitantes. Esta Política de Privacidade descreve como coletamos,
                  utilizamos, armazenamos e protegemos suas informações ao acessar o site{" "}
                  <strong>primeiraclasse.dev.br</strong> e suas páginas vinculadas, em conformidade
                  com a Lei Geral de Proteção de Dados Pessoais (<strong>Lei nº 13.709/2018 — LGPD</strong>).
                </p>

                <hr className="my-4" />

                <section className="mb-4">
                  <h2 className="h5 fw-bold mb-3">1. Quais dados pessoais coletamos</h2>
                  <p className="text-secondary">
                    Coletamos apenas os dados estritamente necessários para a prestação de nossos
                    serviços e atendimento comercial:
                  </p>
                  <ul className="text-secondary">
                    <li className="mb-2">
                      <strong>Dados fornecidos voluntariamente:</strong> Nome completo, endereço de
                      e-mail, número de telefone/WhatsApp, nome da empresa e detalhes sobre o
                      projeto informados por meio do nosso formulário de contato ou canais diretos
                      de atendimento.
                    </li>
                    <li className="mb-2">
                      <strong>Dados de navegação e preferência:</strong> Endereço IP, tipo de
                      navegador, dispositivo, páginas acessadas, tempo de permanência e preferências
                      visuais (como a escolha entre tema claro ou escuro armazenada localmente no
                      seu navegador).
                    </li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h2 className="h5 fw-bold mb-3">2. Finalidade e base legal do tratamento</h2>
                  <p className="text-secondary">
                    Os dados coletados são tratados com base no <strong>consentimento do titular</strong>,
                    na <strong>execução de procedimentos preliminares relacionados a contrato</strong>{" "}
                    e no <strong>legítimo interesse</strong>, para as seguintes finalidades:
                  </p>
                  <ul className="text-secondary">
                    <li className="mb-2">
                      Responder a solicitações de orçamento, dúvidas técnicas e propostas
                      comerciais;
                    </li>
                    <li className="mb-2">
                      Viabilizar o desenvolvimento, suporte e manutenção de sistemas, sites e
                      aplicativos contratados;
                    </li>
                    <li className="mb-2">
                      Analisar métricas de desempenho e melhorar a experiência de navegação em
                      nossas páginas;
                    </li>
                    <li>
                      Cumprir obrigações legais, fiscais ou regulatórias aplicáveis.
                    </li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h2 className="h5 fw-bold mb-3">
                    3. Cookies, Armazenamento Local e Ferramentas de Terceiros
                  </h2>
                  <p className="text-secondary">
                    Nosso site pode utilizar cookies e tecnologias de armazenamento local
                    (<code>localStorage</code>) para lembrar suas preferências de interface e
                    medir estatísticas de acesso por meio de ferramentas como o{" "}
                    <strong>Google Tag Manager / Google Analytics</strong>.
                  </p>
                  <p className="text-secondary">
                    Você pode desativar ou limpar os cookies a qualquer momento diretamente nas
                    configurações do seu navegador, sem prejuízo ao acesso informativo do site.
                  </p>
                </section>

                <section className="mb-4">
                  <h2 className="h5 fw-bold mb-3">4. Compartilhamento e Segurança dos Dados</h2>
                  <p className="text-secondary">
                    A Primeira Classe <strong>não vende, aluga ou comercializa</strong> dados
                    pessoais sob nenhuma hipótese. O compartilhamento ocorre exclusivamente com
                    provedores de infraestrutura tecnológica essenciais para a operação do site e
                    comunicação (como serviços de hospedagem, banco de dados e plataformas de
                    atendimento), todos sujeitos a rigorosos padrões de segurança e confidencialidade.
                  </p>
                  <p className="text-secondary">
                    Adotamos medidas técnicas e administrativas adequadas — incluindo criptografia
                    em trânsito (HTTPS/SSL), controle de acesso restrito e políticas de segurança em
                    banco de dados — para proteger suas informações contra acessos não autorizados,
                    perda ou alteração.
                  </p>
                </section>

                <section className="mb-4">
                  <h2 className="h5 fw-bold mb-3">5. Retenção dos Dados</h2>
                  <p className="text-secondary">
                    Seus dados pessoais são mantidos apenas pelo tempo necessário para cumprir as
                    finalidades para as quais foram coletados, incluindo o atendimento comercial, a
                    execução contratual ou o cumprimento de prazos legais exigidos pela legislação
                    brasileira.
                  </p>
                </section>

                <section className="mb-4">
                  <h2 className="h5 fw-bold mb-3">6. Seus Direitos como Titular (LGPD)</h2>
                  <p className="text-secondary">
                    Nos termos do art. 18 da LGPD, você pode solicitar a qualquer momento:
                  </p>
                  <ul className="text-secondary">
                    <li className="mb-1">Confirmação da existência de tratamento e acesso aos seus dados;</li>
                    <li className="mb-1">Correção de dados incompletos, inexatos ou desatualizados;</li>
                    <li className="mb-1">
                      Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em
                      desconformidade com a lei;
                    </li>
                    <li>
                      Revogação do consentimento previamente fornecido.
                    </li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h2 className="h5 fw-bold mb-3">7. Contato e Encarregado de Dados</h2>
                  <p className="text-secondary mb-2">
                    Para exercer seus direitos ou esclarecer dúvidas sobre esta Política de
                    Privacidade, entre em contato conosco pelo canal oficial:
                  </p>
                  <div
                    className="p-3 rounded-3"
                    style={{ backgroundColor: "rgba(0, 158, 150, 0.08)", borderLeft: "4px solid #009E96" }}
                  >
                    <p className="mb-1 fw-semibold text-dark">
                      Primeira Classe — Desenvolvimento de Sistemas
                    </p>
                    <p className="mb-1 small text-secondary">
                      E-mail:{" "}
                      <a href="mailto:contato@primeiraclasse.dev.br" className="fw-medium">
                        contato@primeiraclasse.dev.br
                      </a>
                    </p>
                    <p className="mb-0 small text-secondary">Localização: Teresina — Piauí, Brasil</p>
                  </div>
                </section>

                <div className="d-flex flex-wrap gap-3 pt-4 border-top">
                  <Link href="/" className="btn btn-primary-custom">
                    Voltar para o início
                  </Link>
                  <Link href="/#contato" className="btn btn-outline-secondary">
                    Falar com a equipe
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}