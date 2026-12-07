# Sprint 40 — mudança de hospedagem: link antigo redireciona

Pedido: o CRM passa a rodar na Hostinger (avante.aventurecomunicacao.com.br) e quem usar o link antigo da Vercel deve ser levado ao novo.

## O que mudou
- `lib/redirect-vercel.ts` (novo) → em `avantecrm.vercel.app`, leva ao mesmo caminho no endereço novo; `/api/` não redireciona.
- `middleware.ts` → aplica o redirecionamento antes da sessão.
- O projeto na Vercel não deve ser apagado nem pausado.

## Banco
Não muda schema.

## Verificação
`npx tsc --noEmit` e `npm run build`. Não testado no endereço da Vercel antes de publicar.
