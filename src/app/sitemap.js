import { getActiveTeamMembers } from "@/lib/teamService";

export default async function sitemap() {
  const baseUrl = "https://primeiraclasse.dev.br";
  const members = await getActiveTeamMembers();

  const memberUrls = members.map((member) => ({
    url: `${baseUrl}/equipe/${member.slug}`,
    lastModified: new Date(member.updated_at || Date.now()),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...memberUrls,
  ];
}