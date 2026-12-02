import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { teamMembers } from "@/data/team";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Gera todas as rotas de perfil estaticamente no build
export async function generateStaticParams() {
  return teamMembers.map((member) => ({
    slug: member.slug,
  }));
}

// SEO Dinâmico e Personalizado por Membro
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    return { title: "Membro não encontrado | Primeira Classe" };
  }

  const pageUrl = `https://primeiraclasse.dev.br/equipe/${member.slug}`;
  const title = `${member.displayName} (${member.role}) | Equipe Primeira Classe`;

  return {
    title,
    description: `${member.name} — ${member.jobTitle} na Primeira Classe Desenvolvimento de Sistemas. ${member.shortBio}`,
    keywords: [
      member.name,
      member.displayName,
      member.role,
      ...member.skills,
      "Primeira Classe",
      "Teresina",
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "profile",
      title,
      description: member.shortBio,
      url: pageUrl,
      siteName: "Primeira Classe",
      locale: "pt_BR",
      images: [
        {
          url: `https://primeiraclasse.dev.br${member.image}`,
          width: 800,
          height: 800,
          alt: `Foto de ${member.displayName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: member.shortBio,
      images: [`https://primeiraclasse.dev.br${member.image}`],
    },
  };
}

// Componente interno isolado no Suspense para resolver a Promise `params`
async function MemberProfileContent({ paramsPromise }) {
  const { slug } = await paramsPromise;
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  const sameAsLinks = Object.values(member.socials).filter(Boolean);

  // Schema.org ProfilePage + Person (vinculado à Organização via @id)
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      "@id": `https://primeiraclasse.dev.br/#${member.idHash}`,
      name: member.name,
      alternateName: member.displayName,
      jobTitle: member.jobTitle,
      description: member.fullBio,
      image: `https://primeiraclasse.dev.br${member.image}`,
      url: `https://primeiraclasse.dev.br/equipe/${member.slug}`,
      knowsAbout: member.skills,
      alumniOf: member.education.map((inst) => ({
        "@type": "CollegeOrUniversity",
        name: inst,
      })),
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
            {member.displayName}
          </li>
        </ol>
      </nav>

      <div className="row g-5 align-items-center bg-white p-4 p-md-5 rounded-4 shadow-sm border">
        <div className="col-lg-4 text-center">
          <img
            src={member.image}
            alt={`Foto de ${member.displayName}`}
            className="img-fluid rounded-4 shadow"
            style={{ maxHeight: "380px", objectFit: "cover", width: "100%" }}
          />

          <div className="d-flex justify-content-center gap-2 mt-4">
            {member.socials.instagram && (
              <a
                href={member.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark btn-sm"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram me-1"></i> Instagram
              </a>
            )}
            {member.socials.github && (
              <a
                href={member.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark btn-sm"
                aria-label="GitHub"
              >
                <i className="bi bi-github me-1"></i> GitHub
              </a>
            )}
            {member.socials.linkedin && (
              <a
                href={member.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark btn-sm"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin me-1"></i> LinkedIn
              </a>
            )}
          </div>
        </div>

        <div className="col-lg-8">
          <span className="section-tag">{member.role}</span>
          <h1 className="fw-bold mb-2">{member.name}</h1>
          <p className="text-muted fw-medium mb-4">{member.jobTitle}</p>

          <p className="lead fs-6 text-secondary mb-4">{member.fullBio}</p>

          <h2 className="h6 fw-bold text-uppercase text-muted mb-3">
            Especialidades &amp; Tecnologias
          </h2>
          <div className="d-flex flex-wrap gap-2 mb-4">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className="badge rounded-pill px-3 py-2"
                style={{ backgroundColor: "rgba(0, 158, 150, 0.12)", color: "#005C72" }}
              >
                {skill}
              </span>
            ))}
          </div>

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