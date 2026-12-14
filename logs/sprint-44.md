# Sprint 44 — Sem "Criar conta grátis"

Pedido: tirar o "Criar conta grátis" da tela de login.

## O que mudou
- `app/login/LoginForm.tsx` → link removido.
- `app/cadastro/page.tsx` → redireciona para `/login` (o endereço direto também não cria mais conta). `SignUpForm.tsx` continua no repositório.

## Banco
Não muda schema. O cadastro pela API do Supabase (chave pública) é uma configuração do projeto Supabase e não foi alterado.

## Verificação
`npx tsc --noEmit` e `npm run build` limpos.
