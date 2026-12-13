import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllPosts } from "@/lib/blogService";

const BASE_URL = "https://www.primeiraclasse.dev.br";

export const metadata = {
  title: "Blog & Conteúdos Técnicos | Primeira Classe",
  description:
    "Artigos sobre desenvolvimento de sistemas, engenharia de software, automação de processos, IA e transformação digital para empresas em Teresina e todo o Brasil.",
  keywords: [
    "Blog de Tecnologia",
    "Engenharia de Software",
    "Desenvolvimento de Sistemas",
    "Automação de Processos",
    "SEO Técnico",
    "Primeira Classe",
    "Teresina",
  ],
  alternates: {
    canonical: `${BASE_URL}/blog`,
  },
  openGraph: {
    type: "website",
    title: "Blog & Conteúdos Técnicos | Primeira Classe",
    description:
      "Insights práticos sobre arquitetura de software, automação empresarial e inovação digital.",
    url: `${BASE_URL}/blog`,
    siteName: "Primeira Classe",
    locale: "pt_BR",
    images: [
      {
        url: `${BASE_URL}/img/banner_primeira_classe.jpg`,
        width: 1200,
        height: 630,
        alt: "Blog Primeira Classe — Desenvolvimento de Sistemas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Conteúdos Técnicos | Primeira Classe",
    description:
      "Artigos sobre desenvolvimento de sistemas, engenharia de software e automação.",
    images: [`${BASE_URL}/img/banner_primeira_classe.jpg`],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${BASE_URL}/blog#blog`,
        url: `${BASE_URL}/blog`,
        name: "Blog Primeira Classe — Desenvolvimento de Sistemas",
        description:
          "Artigos técnicos e estratégicos sobre desenvolvimento web, sistemas sob medida, segurança LGPD e inteligência artificial.",
        inLanguage: "pt-BR",
        publisher: {
          "@id": `${BASE_URL}/#organization`,
        },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: `${BASE_URL}/blog/${post.slug}`,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          image: post.coverImage.startsWith("http")
            ? post.coverImage
            : `${BASE_URL}${post.coverImage}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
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
            name: "Blog",
            item: `${BASE_URL}/blog`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <Navbar />

      <main style={{ paddingTop: "130px", paddingBottom: "90px", minHeight: "80vh" }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="blog-breadcrumb is-centered mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/">
                  <i className="bi bi-house-door" aria-hidden="true"></i>
                  Início
                </Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Blog
              </li>
            </ol>
          </nav>

          <div className="text-center mb-5">
            <span className="section-tag">Conteúdo &amp; Autoridade</span>
            <h1 className="fw-bold mt-2">
              Insights de Tecnologia e <span className="gradient-text">Engenharia</span>
            </h1>
            <p className="text-secondary mx-auto" style={{ maxWidth: "600px" }}>
              Artigos práticos sobre arquitetura de software, automação empresarial e inovação
              digital produzidos pela equipe da Primeira Classe.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-5 text-muted">
              Nenhum artigo publicado ainda. Em breve novos conteúdos!
            </div>
          ) : (
            <div className="row g-4">
              {posts.map((post) => (
                <div className="col-md-6 col-lg-4" key={post.slug}>
                  <article className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                    <Link href={`/blog/${post.slug}`}>
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="card-img-top"
                        style={{ height: "200px", objectFit: "cover" }}
                        loading="lazy"
                      />
                    </Link>

                    <div className="card-body d-flex flex-column p-4">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span
                          className="badge rounded-pill px-3 py-1"
                          style={{
                            backgroundColor: "rgba(0, 158, 150, 0.12)",
                            color: "#005C72",
                          }}
                        >
                          {post.category}
                        </span>
                        <small className="text-muted">{post.readingTime} min de leitura</small>
                      </div>

                      <h2 className="h5 fw-bold mb-2">
                        <Link href={`/blog/${post.slug}`} className="text-dark text-decoration-none">
                          {post.title}
                        </Link>
                      </h2>

                      <p className="text-secondary small flex-grow-1">{post.excerpt}</p>

                      <div className="d-flex justify-content-between align-items-center pt-3 mt-3 border-top">
                        <time dateTime={post.publishedAt} className="text-muted small">
                          {new Date(`${post.publishedAt}T12:00:00Z`).toLocaleDateString("pt-BR")}
                        </time>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="fw-semibold text-decoration-none"
                          style={{ color: "#009E96" }}
                        >
                          Ler artigo <i className="bi bi-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}