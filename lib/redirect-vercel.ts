// Mudança de hospedagem (Vercel -> Hostinger): links antigos continuam abrindo no endereço novo.
// Só age no endereço antigo da Vercel. /api/ fica de fora: cron e webhooks não seguem redirecionamento.
export function destinoDoLinkAntigo(host: string | null, pathname: string, search = ""): string | null {
  if ((host ?? "").split(":")[0].toLowerCase() !== "avantecrm.vercel.app") return null;
  if (pathname.startsWith("/api/")) return null;
  return "https://avante.aventurecomunicacao.com.br" + pathname + search;
}
