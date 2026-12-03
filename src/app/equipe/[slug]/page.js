import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getActiveTeamMembers, getMemberBySlug } from "@/lib/teamService";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const revalidate = 60;

export async function generateStaticParams() {
  const members = await getActiveTeamMembers();
  return members.map((member) => ({
    slug: member.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const member = await getMemberBySlug(slug);

  if (!member) {
    return { title: "Membro não encontrado | Primeira Classe" };
  }

  const pageUrl = `https://primeiraclasse.dev.br/equipe/${member.slug}`;
  const title = `${member.nome_artistico} (${member.funcao}) | Equipe Primeira Classe`;
  const imageUrl = member.avatar_url?.startsWith("http")
    ? member.avatar_url
    : `https://primeiraclasse.dev.br${member.avatar_url}`;

  return {
    title,
    description: `${member.nome_completo} — ${member.funcao} na Primeira Classe Desenvolvimento de Sistemas. ${member.biografia_resumida}`,
    keywords: [
      member.nome_completo,
      member.nome_artistico,
      member.funcao,
      ...member.habilidadesTecnicas,
      ...member.habilidadesPessoais,
      "Primeira Classe",
      "Teresina",
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "profile",
      title,
      description: member.biografia_resumida,
      url: pageUrl,
      siteName: "Primeira Classe",
      locale: "pt_BR",
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 800,
          alt: `Foto de ${member.nome_artistico}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: member.biografia_resumida,
      images: [imageUrl],
    },
  };
}

async function MemberProfileContent({ paramsPromise }) {
  const { slug } = await paramsPromise;
  const member = await getMemberBySlug(slug);

  if (!member) {
    notFound();
  }

  const sameAsLinks = [
    member.instagram_url,
    member.github_url,
    member.linkedin_url,
  ].filter(Boolean);

  const imageUrl = member.avatar_url?.startsWith("http")
    ? member.avatar_url
    : `https://primeiraclasse.dev.br${member.avatar_url}`;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      "@id": `https://primeiraclasse.dev.br/#${member.slug}`,
      name: member.nome_completo,
      alternateName: member.nome_artistico,
      jobTitle: member.funcao,
      description: member.biografia_ampliada,
      email: member.email || undefined,
      image: imageUrl,
      url: `https://primeiraclasse.dev.br/equipe/${member.slug}`,
      knowsAbout: [...member.habilidadesTecnicas, ...member.habilidadesPessoais],
      worksFor: {
        "@id": "https://primeiraclasse.dev.br/#organization",
      },
      sameAs: sameAsLinks,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link href="/">Início</Link>
          </li>
          <li className="breadcrumb-item">
            <Link href="/#equipe">Equipe</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {member.nome_artistico}
          </li>
        </ol>
      </nav>

      <div className="row g-5 align-items-start bg-white p-4 p-md-5 rounded-4 shadow-sm border">
        {/* Coluna Esquerda: Foto e Redes */}
        <div className="col-lg-4 text-center">
          <img
            src={member.avatar_url || "/img/placeholder-user.webp"}
            alt={`Foto de ${member.nome_artistico}`}
            className="img-fluid rounded-4 shadow"
            style={{ maxHeight: "380px", objectFit: "cover", width: "100%" }}
          />

          <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
            {member.instagram_url && (
              <a
                href={member.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark btn-sm"
              >
                <i className="bi bi-instagram me-1"></i> Instagram
              </a>
            )}
            {member.github_url && (
              <a
                href={member.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark btn-sm"
              >
                <i className="bi bi-github me-1"></i> GitHub
              </a>
            )}
            {member.linkedin_url && (
              <a
                href={member.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark btn-sm"
              >
                <i className="bi bi-linkedin me-1"></i> LinkedIn
              </a>
            )}
            {member.email && (
              <a href={`mailto:${member.email}`} className="btn btn-outline-dark btn-sm">
                <i className="bi bi-envelope me-1"></i> E-mail
              </a>
            )}
          </div>
        </div>

        {/* Coluna Direita: Dados Profissionais e Competências */}
        <div className="col-lg-8">
          <span className="section-tag">{member.funcao}</span>
          <h1 className="fw-bold mb-1">{member.nome_completo}</h1>

          {member.frase_destaque && (
            <p className="fw-semibold mb-4" style={{ color: "#009E96" }}>
              &ldquo;{member.frase_destaque}&rdquo;
            </p>
          )}

          <p className="lead fs-6 text-secondary mb-4" style={{ whiteSpace: "pre-line" }}>
            {member.biografia_ampliada}
          </p>

          {/* Habilidades Técnicas (Hard Skills) */}
          {member.habilidadesTecnicas.length > 0 && (
            <div className="mb-4">
              <h2 className="h6 fw-bold text-uppercase text-muted mb-3">
                <i className="bi bi-code-slash me-2"></i>
                Habilidades Técnicas
              </h2>
              <div className="d-flex flex-wrap gap-2">
                {member.habilidadesTecnicas.map((skill) => (
                  <span
                    key={skill}
                    className="badge rounded-pill px-3 py-2"
                    style={{ backgroundColor: "rgba(0, 158, 150, 0.12)", color: "#005C72" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Habilidades Pessoais (Soft Skills) */}
          {member.habilidadesPessoais.length > 0 && (
            <div className="mb-4">
              <h2 className="h6 fw-bold text-uppercase text-muted mb-3">
                <i className="bi bi-people me-2"></i>
                Habilidades Pessoais
              </h2>
              <div className="d-flex flex-wrap gap-2">
                {member.habilidadesPessoais.map((skill) => (
                  <span
                    key={skill}
                    className="badge rounded-pill px-3 py-2"
                    style={{ backgroundColor: "rgba(12, 32, 54, 0.08)", color: "#0C2036" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="d-flex flex-wrap gap-3 pt-3 border-top">
            <Link href="/#contato" className="btn btn-primary-custom">
              Falar sobre um projeto <i className="bi bi-arrow-up-right"></i>
            </Link>
            <Link href="/#equipe" className="btn btn-outline-secondary">
              Voltar para a equipe
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default function MemberProfilePage({ params }) {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "130px", paddingBottom: "90px", minHeight: "80vh" }}>
        <div className="container">
          <Suspense
            fallback={
              <div className="text-center py-5">
                <div className="spinner-border text-secondary" role="status">
                  <span className="visually-hidden">Carregando perfil...</span>
                </div>
              </div>
            }
          >
            <MemberProfileContent paramsPromise={params} />
          </Suspense>
        </div>
      </main>

      <Footer />
    </>
  );
}