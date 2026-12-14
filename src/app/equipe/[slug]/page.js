import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getActiveTeamMembers, getMemberBySlug } from "@/lib/teamService";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BASE_URL = "https://www.primeiraclasse.dev.br";

function getAbsoluteAvatarUrl(avatarUrl) {
  if (!avatarUrl) return `${BASE_URL}/img/banner_primeira_classe.jpg`;
  return avatarUrl.startsWith("http") ? avatarUrl : `${BASE_URL}${avatarUrl}`;
}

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
    return {
      title: "Membro não encontrado",
      robots: { index: false, follow: false },
    };
  }

  const pageUrl = `${BASE_URL}/equipe/${member.slug}`;
  // O layout.js já aplica o template "%s | Primeira Classe"
  const pageTitle = `${member.nome_artistico} — ${member.funcao}`;
  const fullSocialTitle = `${member.nome_artistico} (${member.funcao}) | Primeira Classe`;
  const imageUrl = getAbsoluteAvatarUrl(member.avatar_url);

  const nameParts = member.nome_completo.trim().split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : "";

  return {
    title: pageTitle,
    description: `${member.nome_completo} — ${member.funcao} na Primeira Classe Desenvolvimento de Sistemas. ${member.biografia_resumida}`,
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "profile",
      firstName,
      lastName,
      username: member.slug,
      title: fullSocialTitle,
      description: member.biografia_resumida,
      url: pageUrl,
      siteName: "Primeira Classe",
      locale: "pt_BR",
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 800,
          alt: `Foto de ${member.nome_artistico} - ${member.funcao} na Primeira Classe`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@primeiraclassedev",
      title: fullSocialTitle,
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

  const pageUrl = `${BASE_URL}/equipe/${member.slug}`;
  const imageUrl = getAbsoluteAvatarUrl(member.avatar_url);

  const socialItems = [
    member.instagram_url && {
      href: member.instagram_url,
      icon: "bi-instagram",
      label: `Instagram de ${member.nome_artistico}`,
    },
    member.github_url && {
      href: member.github_url,
      icon: "bi-github",
      label: `GitHub de ${member.nome_artistico}`,
    },
    member.linkedin_url && {
      href: member.linkedin_url,
      icon: "bi-linkedin",
      label: `LinkedIn de ${member.nome_artistico}`,
    },
  ].filter(Boolean);

  const sameAsLinks = socialItems.map((item) => item.href);

  // Dados Estruturados: ProfilePage + Person + BreadcrumbList
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: `${member.nome_artistico} (${member.funcao}) | Primeira Classe`,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${BASE_URL}/#website` },
        dateModified: member.updated_at || undefined,
        mainEntity: {
          "@type": "Person",
          // IMPORTANTE: Use esse mesmo @id no layout.js para unificar as entidades
          "@id": `${BASE_URL}/#${member.slug}`,
          name: member.nome_completo,
          alternateName: member.nome_artistico,
          jobTitle: member.funcao,
          description: member.biografia_ampliada || member.biografia_resumida,
          email: member.email || undefined,
          image: {
            "@type": "ImageObject",
            url: imageUrl,
          },
          url: pageUrl,
          knowsAbout: [
            ...(member.habilidadesTecnicas || []),
            ...(member.habilidadesPessoais || []),
          ],
          worksFor: {
            "@id": `${BASE_URL}/#organization`,
          },
          sameAs: sameAsLinks,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: BASE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Equipe",
            item: `${BASE_URL}/#equipe`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: member.nome_artistico,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <article className="member-profile-card">
        <div className="row g-0">
          {/* Coluna Esquerda: Identidade Visual, Foto Padronizada e Redes */}
          <aside className="col-lg-4 member-aside">
            <div className="member-avatar-frame">
              <img
                src={member.avatar_url || "/img/logo_dois_primeira_classe.jpg"}
                alt={`Foto de ${member.nome_artistico}, ${member.funcao} na Primeira Classe`}
                width={400}
                height={400}
                loading="eager"
                className="member-avatar-img"
              />
            </div>

            <h2 className="member-aside-name">{member.nome_artistico}</h2>
            <span className="member-aside-role">{member.funcao}</span>

            {(socialItems.length > 0 || member.email) && (
              <div className="member-social-block">
                <span className="member-social-label">Conecte-se</span>

                {socialItems.length > 0 && (
                  <div className="social-links justify-content-center">
                    {socialItems.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                      >
                        <i className={`bi ${item.icon}`}></i>
                      </a>
                    ))}
                  </div>
                )}

                {member.email && (
                  <a href={`mailto:${member.email}`} className="member-email-link">
                    <i className="bi bi-envelope"></i>
                    <span>{member.email}</span>
                  </a>
                )}
              </div>
            )}
          </aside>

          {/* Coluna Direita: Trajetória Profissional e Competências */}
          <div className="col-lg-8 member-content">
            <span className="section-tag mb-3">{member.funcao}</span>
            <h1 className="member-full-name">{member.nome_completo}</h1>

            {member.frase_destaque && (
              <blockquote className="member-quote">
                <i className="bi bi-quote" aria-hidden="true"></i>
                <p>&ldquo;{member.frase_destaque}&rdquo;</p>
              </blockquote>
            )}

            {member.biografia_ampliada && (
              <div className="member-section-block">
                <h2 className="member-section-heading">
                  <span className="member-section-icon">
                    <i className="bi bi-person-vcard"></i>
                  </span>
                  Sobre
                </h2>
                <p className="member-bio">{member.biografia_ampliada}</p>
              </div>
            )}

            {((member.habilidadesTecnicas?.length > 0) ||
              (member.habilidadesPessoais?.length > 0)) && (
              <div className="member-skills-wrapper">
                {member.habilidadesTecnicas?.length > 0 && (
                  <div>
                    <h2 className="member-section-heading">
                      <span className="member-section-icon">
                        <i className="bi bi-code-slash"></i>
                      </span>
                      Habilidades Técnicas
                    </h2>
                    <div className="member-skill-list">
                      {member.habilidadesTecnicas.map((skill) => (
                        <span
                          key={skill}
                          className="member-skill-badge member-skill-badge--tech"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {member.habilidadesPessoais?.length > 0 && (
                  <div>
                    <h2 className="member-section-heading">
                      <span className="member-section-icon">
                        <i className="bi bi-people"></i>
                      </span>
                      Habilidades Pessoais
                    </h2>
                    <div className="member-skill-list">
                      {member.habilidadesPessoais.map((skill) => (
                        <span
                          key={skill}
                          className="member-skill-badge member-skill-badge--soft"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </>
  );
}

export default function MemberProfilePage({ params }) {
  return (
    <>
      <Navbar />

      <main className="member-page-main">
        <section className="member-hero-band">
          <div className="hero-background"></div>
          <div className="container">
            <span className="section-tag hero-tag mb-0">
              <span className="tag-dot"></span>
              Equipe Primeira Classe
            </span>
          </div>
          <div className="hero-bottom-line"></div>
        </section>

        <section className="member-profile-section">
          <div className="container">
            <Suspense
              fallback={
                <div className="member-profile-card p-5 text-center">
                  <div className="spinner-border text-secondary" role="status">
                    <span className="visually-hidden">Carregando perfil...</span>
                  </div>
                </div>
              }
            >
              <MemberProfileContent paramsPromise={params} />
            </Suspense>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}