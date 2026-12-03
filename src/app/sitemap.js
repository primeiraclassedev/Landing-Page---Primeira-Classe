import { getActiveTeamMembers } from "@/lib/teamService";

export default async function sitemap() {
  const baseUrl = "https://primeiraclasse.dev.br";
  const members = await getActiveTeamMembers();
  const safeMembers = Array.isArray(members) ? members : [];

  // Usa a última atualização do banco como referência para a Home
  const latestUpdate =
    safeMembers.length > 0
      ? new Date(
          Math.max(
            ...safeMembers.map((m) =>
              m.updated_at ? new Date(m.updated_at).getTime() : 0
            )
          )
        )
      : new Date("2026-12-01T00:00:00Z");

  const memberUrls = safeMembers.map((member) => ({
    url: `${baseUrl}/equipe/${member.slug}`,
    lastModified: member.updated_at ? new Date(member.updated_at) : latestUpdate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/links`,
      lastModified: latestUpdate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...memberUrls,
  ];
}