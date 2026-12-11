// Banco único (Sprint 41): o CRM pode morar no schema `avante_crm` do banco do Aventure Hub, que tem os
// MESMOS logins do Hub e do Desbrava. Tudo aqui só vale quando NEXT_PUBLIC_SUPABASE_SCHEMA estiver preenchida;
// vazia, o Avante funciona exatamente como antes (schema `public`, banco próprio).
export const schemaDoCrm = (): string => process.env.NEXT_PUBLIC_SUPABASE_SCHEMA?.trim() || "public";
export const bancoUnico = (): boolean => schemaDoCrm() !== "public";

// Pasta de fotos de perfil: no banco único é o bucket do CRM criado no Hub.
export const bucketFotos = (): string => (bancoUnico() ? "avante-crm-avatars" : "avatars");

// Marca gravada em app_metadata dos logins criados por causa do Avante.
export const MARCA = "avante_crm";

type Login = { app_metadata?: Record<string, unknown> | null; last_sign_in_at?: string | null } | null | undefined;

// No banco único, o Avante só pode redefinir a senha de um login que ele mesmo criou e que nunca foi usado.
// Qualquer outro login (equipe do Hub, cliente do Desbrava) é recusado: um administrador de conta do Avante
// nunca pode assumir o acesso de alguém do Hub.
export function podeRedefinirSenha(u: Login): boolean {
  if (!u) return false;
  return u.app_metadata?.[MARCA] === true && !u.last_sign_in_at;
}
