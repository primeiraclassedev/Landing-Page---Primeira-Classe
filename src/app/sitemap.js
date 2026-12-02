import { teamMembers } from "@/data/team";

export default function sitemap() {
  const baseUrl = "https://primeiraclasse.dev.br";

  const memberUrls = teamMembers.map((member) => ({
    url: `${baseUrl}/equipe/${member.slug}`,
    lastModified: new Date(),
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