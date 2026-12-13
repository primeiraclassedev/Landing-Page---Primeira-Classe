import { cacheLife } from "next/cache";
import { getActiveTeamMembers } from "@/lib/teamService";

const BASE_URL = "https://www.primeiraclasse.dev.br";
const FALLBACK_DATE = new Date("2026-12-01T00:00:00Z");

function parseValidDate(dateValue, fallback = FALLBACK_DATE) {
  if (!dateValue) return fallback;
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

function getAbsoluteImageUrl(avatarUrl) {
  if (!avatarUrl) return `${BASE_URL}/img/banner_primeira_classe.jpg`;
  return avatarUrl.startsWith("http") ? avatarUrl : `${BASE_URL}${avatarUrl}`;
}

export default async function sitemap() {
  "use cache";
  cacheLife("hours");

  const members = await getActiveTeamMembers();
  const safeMembers = Array.isArray(members)
    ? members.filter((member) => Boolean(member?.slug))
    : [];

  const validTimestamps = safeMembers
    .map((m) => (m.updated_at ? new Date(m.updated_at).getTime() : NaN))
    .filter((ts) => !Number.isNaN(ts) && ts > 0);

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

  return [
    {
      url: BASE_URL,
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${BASE_URL}/img/banner_primeira_classe.jpg`],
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
    ...memberUrls,
  ];
}