import { redirect } from "next/navigation";

// Cadastro aberto desligado a pedido do dono (Sprint 44): só o Hub cria contas.
// Convites seguem pelo link do e-mail (/auth/callback) ou por senha temporária.
export default function CadastroPage() {
  redirect("/login");
}
