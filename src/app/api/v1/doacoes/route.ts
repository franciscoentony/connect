import { NextResponse, type NextRequest } from "next/server";
import { listarDoacoesDoDoador } from "@/models/doacao";
import { exigirUsuario } from "@/lib/sessao";
import { responderErro } from "@/lib/erros";
import { lerPaginacao } from "@/lib/requisicao";

// "minhas doações": doações feitas pelo doador logado
export async function GET(request: NextRequest) {
  try {
    const sessao = await exigirUsuario("doador");
    const paginacao = lerPaginacao(request);
    const doacoes = await listarDoacoesDoDoador(sessao.id_usuario, paginacao);
    return NextResponse.json(doacoes);
  } catch (error) {
    return responderErro(error);
  }
}
