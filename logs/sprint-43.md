# Sprint 43 — Logo e nome do Avante CRM

Pedido: usar as novas logos do Avante no sistema e no ícone da aba.

## O que mudou
- `components/Logo.tsx` → logo "avante crm" rosa (`public/avante-logo.png`) e versão curta "a!crm" (`public/avante-curto.png`); alturas ajustadas no menu (`AppSidebar`).
- `app/icon.png`, `public/apple-touch-icon.png`, `public/icons/*` → "a!crm" branco em fundo rosa.
- Nome "CRM Aventure" → "Avante CRM" (aba, atalho do celular e remetente padrão de e-mail).
- `docs/marca/` → versões preta, branca e rosa das logos. Os arquivos antigos `public/logo*.svg` continuam no repositório.

- Correção pós-publicação: a logo esticava no painel do login (coluna flex) → `self-start`. `middleware.ts` deixa o `manifest.webmanifest` sem login (antes redirecionava e o atalho do Android não pegava nome e ícone).

- Ajuste pedido: no login a logo saiu do painel da esquerda e fica menor, acima de "Entrar no CRM".

## Banco
Não muda schema.

## Verificação
`npx tsc --noEmit` e `npm run build` limpos. Telas com login não foram conferidas.
