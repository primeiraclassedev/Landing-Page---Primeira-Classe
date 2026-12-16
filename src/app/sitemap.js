import { cacheLife } from "next/cache";
import { getActiveTeamMembers } from "@/lib/teamService";
import { getAllPosts } from "@/lib/blogService";

const BASE_URL = "https://primeiraclasse.dev.br";
const FALLBACK_DATE = new Date("2026-12-01T00:00:00Z");

function parseValidDate(dateValue, fallback = FALLBACK_DATE) {
  if (!dateValue) return fallback;
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

function getAbsoluteImageUrl(imagePath) {
  if (!imagePath) return `${BASE_URL}/img/banner_primeira_classe.jpg`;
  return imagePath.startsWith("http") ? imagePath : `${BASE_URL}${imagePath}`;
}

export default async function sitemap() {
  "use cache";
  cacheLife("hours");

  const members = await getActiveTeamMembers();
  const safeMembers = Array.isArray(members)
    ? members.filter((member) => Boolean(member?.slug))
    : [];

  const posts = getAllPosts();
  const safePosts = Array.isArray(posts)
    ? posts.filter((post) => Boolean(post?.slug))
    : [];

  // Considera tanto a atualização dos membros quanto a data dos artigos publicados
  const validTimestamps = [
    ...safeMembers.map((m) => (m.updated_at ? new Date(m.updated_at).getTime() : NaN)),
    ...safePosts.map((p) =>
      p.updatedAt || p.publishedAt ? new Date(p.updatedAt || p.publishedAt).getTime() : NaN
    ),
  ].filter((ts) => !Number.isNaN(ts) && ts > 0);

  const latestUpdate =
    validTimestamps.length > 0
      ? new Date(Math.max(...validTimestamps))
      : FALLBACK_DATE;

  const memberUrls = safeMembers.map((member) => ({
    url: `${BASE_URL}/equipe/${member.slug}`,
    lastModified: parseValidDate(member.updated_at, latestUpdate),
    changeFrequency: "monthly",
    priority: 0.8,
    images: [getAbsoluteImageUrl(member.avatar_url)],
  }));

  const postUrls = safePosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: parseValidDate(post.updatedAt || post.publishedAt, latestUpdate),
    changeFrequency: "monthly",
    priority: 0.85,
    images: [getAbsoluteImageUrl(post.coverImage)],
  }));

  return [
    {
      url: BASE_URL,
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${BASE_URL}/img/banner_primeira_classe.jpg`],
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/links`,
      lastModified: latestUpdate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/politica-de-privacidade`,
      lastModified: latestUpdate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/criacao-landing-page-teresina`,
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
      {
      url: `${BASE_URL}/desenvolvimento-de-sistemas-teresina`,
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
      {
      url: `${BASE_URL}/aplicativos-mobile-pwa-teresina`,
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/apis-e-performance-teresina`,
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...postUrls,
    ...memberUrls,
  ];
}