# Sprint 45 — Tela de nova senha

Pedido: depois de criar a senha nova, pedir o login; "Powered by Aventure" nas telas de senha.

## O que mudou
- `app/auth/definir-senha/SetPasswordForm.tsx` → salva a senha, encerra a sessão do link e vai para `/login?senha=ok`; botão "Salvar senha".
- `app/auth/definir-senha/page.tsx` → rodapé "Powered by Aventure".
- `app/login/page.tsx` → aviso "Senha salva. Entre com a nova senha."

## Banco
Não muda.

## Verificação
`npx tsc --noEmit` e `npm run build` limpos.
