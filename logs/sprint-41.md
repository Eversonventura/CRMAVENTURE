# Sprint 41 — Preparar o Avante para o banco único do Aventure Hub

Data: 2026-12-10. Faz parte da unificação (U3). **Sem a variável nova, nada muda**: o Avante segue no banco próprio.

## O que muda (só com `NEXT_PUBLIC_SUPABASE_SCHEMA=avante_crm`)
- `lib/banco-unico.ts` (novo): schema, bucket de fotos e regra de senha temporária.
- `lib/supabase/{client,server,middleware,service}.ts`: as quatro conexões usam o schema escolhido.
- `lib/workspace-actions.ts`: convite e senha temporária.
  - Login que já existe (Hub/Desbrava): entra na conta com `provision_user`, sem e-mail e sem mexer na senha.
  - Login novo criado pelo Avante: marcado em `app_metadata.avante_crm` e colocado no CRM com `provision_user` (não há gatilho).
  - Senha temporária só para login marcado e nunca usado.
- `lib/access.ts`: primeira visita sem conta chama `accept_my_invites`.
- Fotos: bucket `avante-crm-avatars` (`ProfileManager.tsx`, `setMyPhoto`).
- `.env.example`, `CLAUDE.md`.

## Verificação
`tsc --noEmit` e `next build` com a variável vazia e preenchida. Não existem testes automáticos neste repositório. Nada foi testado contra o banco do Hub.

## Pendências da virada (fora desta sprint)
Migration 337 e cópia do dia no Hub; abrir `avante_crm` na API; variáveis na Hostinger (o dono digita as chaves); parar a rotina diária da Vercel; testar entrar, funil, lead de teste, convite.
