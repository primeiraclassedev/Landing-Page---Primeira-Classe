import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "./supabase";

const MEMBER_SELECT_QUERY = `
  id,
  slug,
  nome_completo,
  nome_artistico,
  funcao,
  frase_destaque,
  biografia_resumida,
  biografia_ampliada,
  email,
  linkedin_url,
  github_url,
  instagram_url,
  avatar_url,
  updated_at,
  member_skills (
    skills (
      id,
      nome,
      tipo
    )
  )
`;

// Formata o retorno relacional do Supabase para um objeto limpo
function formatMember(member) {
  if (!member) return null;

  const allSkills = (member.member_skills || [])
    .map((item) => item.skills)
    .filter(Boolean);

  return {
    id: member.id,
    slug: member.slug,
    nome_completo: member.nome_completo,
    nome_artistico: member.nome_artistico,
    funcao: member.funcao,
    frase_destaque: member.frase_destaque,
    biografia_resumida: member.biografia_resumida,
    biografia_ampliada: member.biografia_ampliada,
    email: member.email,
    linkedin_url: member.linkedin_url,
    github_url: member.github_url,
    instagram_url: member.instagram_url,
    avatar_url: member.avatar_url,
    updated_at: member.updated_at,
    habilidadesTecnicas: allSkills
      .filter((s) => s.tipo === "tecnica")
      .map((s) => s.nome),
    habilidadesPessoais: allSkills
      .filter((s) => s.tipo === "pessoal")
      .map((s) => s.nome),
  };
}

// 1. Busca todos os membros ativos ordenados (para a Home e Sitemap)
export async function getActiveTeamMembers() {
  "use cache";
  cacheLife("minutes");
  cacheTag("team-members");

  const { data, error } = await supabase
    .from("team_members")
    .select(MEMBER_SELECT_QUERY)
    .eq("ativo", true)
    .order("ordem_exibicao", { ascending: true });

  if (error) {
    console.error("Erro ao buscar equipe no Supabase:", error.message);
    return [];
  }

  return (data || []).map(formatMember);
}

// 2. Busca um único membro pelo slug (para a página de perfil individual)
export async function getMemberBySlug(slug) {
  "use cache";
  cacheLife("minutes");
  cacheTag(`team-member-${slug}`);

  if (!slug) return null;

  const { data, error } = await supabase
    .from("team_members")
    .select(MEMBER_SELECT_QUERY)
    .eq("slug", slug)
    .eq("ativo", true)
    .maybeSingle();

  if (error) {
    console.error(`Erro ao buscar membro (${slug}):`, error.message);
    return null;
  }

  return formatMember(data);
}