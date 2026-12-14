import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/blogService";
import { getMemberBySlug } from "@/lib/teamService";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BASE_URL = "https://www.primeiraclasse.dev.br";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Artigo não encontrado | Primeira Classe",
      robots: { index: false, follow: false },
    };
  }

  const author = post.authorSlug ? await getMemberBySlug(post.authorSlug) : null;
  const pageUrl = `${BASE_URL}/blog/${post.slug}`;
  const imageUrl = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${BASE_URL}${post.coverImage}`;

  return {
    title: `${post.title} | Blog Primeira Classe`,
    description: post.excerpt,
    keywords: [...post.tags, post.category, "Primeira Classe", "Teresina", "Piauí"],
    authors: author
      ? [{ name: author.nome_completo, url: `${BASE_URL}/equipe/${author.slug}` }]
      : [{ name: "Primeira Classe", url: BASE_URL }],
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: pageUrl,
      siteName: "Primeira Classe",
      locale: "pt_BR",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      section: post.category,
      authors: author ? [`${BASE_URL}/equipe/${author.slug}`] : [BASE_URL],
      tags: post.tags,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

async function BlogPostContent({ paramsPromise }) {
  const { slug } = await paramsPromise;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const author = post.authorSlug ? await getMemberBySlug(post.authorSlug) : null;
  const pageUrl = `${BASE_URL}/blog/${post.slug}`;
  const imageUrl = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${BASE_URL}${post.coverImage}`;

  // Grafo Semântico completo (BlogPosting + BreadcrumbList)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        headline: post.title,
        description: post.excerpt,
        image: {
          "@type": "ImageObject",
          url: imageUrl,
          width: 1200,
          height: 630,
        },
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        articleSection: post.category,
        keywords: post.tags.join(", "),
        wordCount: post.wordCount,
        timeRequired: `PT${post.readingTime}M`,
        inLanguage: "pt-BR",
        isPartOf: {
          "@id": `${BASE_URL}/blog#blog`,
        },
        author: author
          ? {
              "@type": "Person",
              "@id": `${BASE_URL}/#${author.slug}`,
              name: author.nome_completo,
              alternateName: author.nome_artistico,
              jobTitle: author.funcao,
              url: `${BASE_URL}/equipe/${author.slug}`,
            }
          : {
              "@type": "Organization",
              "@id": `${BASE_URL}/#organization`,
              name: "Primeira Classe — Desenvolvimento de Sistemas",
            },
        publisher: {
          "@id": `${BASE_URL}/#organization`,
        },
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
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <nav aria-label="breadcrumb" className="blog-breadcrumb mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/">
                  <i className="bi bi-house-door" aria-hidden="true"></i>
                  Início
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/blog">
                  <i className="bi bi-journal-text" aria-hidden="true"></i>
                  Blog
                </Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {post.category}
              </li>
            </ol>
          </nav>

          <article className="bg-white p-4 p-md-5 rounded-4 shadow-sm border">
            <header className="mb-4">
              <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                <span className="section-tag mb-0">{post.category}</span>
                <span className="text-muted small">
                  <time dateTime={post.publishedAt}>
                    {new Date(`${post.publishedAt}T12:00:00Z`).toLocaleDateString("pt-BR")}
                  </time>{" "}
                  · {post.readingTime} min de leitura
                </span>
              </div>

              <h1 className="fw-bold mb-3">{post.title}</h1>
              <p className="lead fs-6 text-secondary">{post.excerpt}</p>
            </header>

            {post.coverImage && (
              <img
                src={post.coverImage}
                alt={post.title}
                className="img-fluid rounded-4 mb-4 w-100"
                style={{ maxHeight: "420px", objectFit: "cover" }}
              />
            )}

            {/* Conteúdo do Markdown renderizado */}
            <div className="blog-content text-secondary" style={{ lineHeight: "1.8" }}>
              <MDXRemote source={post.content} />
            </div>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="d-flex flex-wrap gap-2 mt-5 pt-4 border-top">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="badge rounded-pill px-3 py-2 bg-light text-dark border"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Cartão de Autoridade E-E-A-T (vinculado ao Supabase) */}
            {author && (
              <div
                className="d-flex align-items-center gap-3 p-4 rounded-4 mt-4"
                style={{ backgroundColor: "rgba(0, 158, 150, 0.06)" }}
              >
                <img
                  src={author.avatar_url || "/img/placeholder-user.webp"}
                  alt={`Foto de ${author.nome_artistico}`}
                  className="rounded-circle object-fit-cover"
                  style={{ width: "64px", height: "64px" }}
                />
                <div>
                  <small className="text-uppercase fw-bold text-muted d-block">
                    Escrito por
                  </small>
                  <Link
                    href={`/equipe/${author.slug}`}
                    className="fw-bold text-dark text-decoration-none fs-6"
                  >
                    {author.nome_artistico}
                  </Link>
                  <span className="text-muted small d-block">{author.funcao}</span>
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    </>
  );
}

export default function BlogPostPage({ params }) {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "130px", paddingBottom: "90px", minHeight: "80vh" }}>
        <div className="container">
          <Suspense
            fallback={
              <div className="text-center py-5">
                <div className="spinner-border text-secondary" role="status">
                  <span className="visually-hidden">Carregando artigo...</span>
                </div>
              </div>
            }
          >
            <BlogPostContent paramsPromise={params} />
          </Suspense>
        </div>
      </main>

      <Footer />
    </>
  );
}