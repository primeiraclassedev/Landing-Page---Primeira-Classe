import { supabase } from "./supabase";

// Formata o retorno relacional do Supabase para um objeto limpo
function formatMember(member) {
  if (!member) return null;

  const allSkills = (member.member_skills || [])
    .map((item) => item.skills)
    .filter(Boolean);

  return {
    ...member,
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
  const { data, error } = await supabase
    .from("team_members")
    .select(`
      *,
      member_skills (
        skills (
          id,
          nome,
          tipo
        )
      )
    `)
    .eq("ativo", true)
    .order("ordem_exibicao", { ascending: true });

  if (error) {
    console.error("Erro ao buscar equipe no Supabase:", error.message);
    return [];
  }

  return data.map(formatMember);
}

// 2. Busca um único membro pelo slug (para a página de perfil individual)
export async function getMemberBySlug(slug) {
  const { data, error } = await supabase
    .from("team_members")
    .select(`
      *,
      member_skills (
        skills (
          id,
          nome,
          tipo
        )
      )
    `)
    .eq("slug", slug)
    .eq("ativo", true)
    .single();

  if (error || !data) {
    return null;
  }

  return formatMember(data);
}