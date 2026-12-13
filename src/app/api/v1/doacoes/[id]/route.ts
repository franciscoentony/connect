import { NextResponse, type NextRequest } from "next/server";
import { obterDoacaoVisivel, atualizarStatus } from "@/models/doacao";
import { exigirUsuario } from "@/lib/sessao";
import { responderErro } from "@/lib/erros";
import { lerJson, lerId } from "@/lib/requisicao";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const idDoacao = lerId(id);
    const sessao = await exigirUsuario();
    const doacao = await obterDoacaoVisivel(idDoacao, sessao);
    return NextResponse.json(doacao);
  } catch (error) {
    return responderErro(error);
  }
}

// confirmar ou cancelar: { "status": "confirmada" } ou { "status": "cancelada" }
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const idDoacao = lerId(id);
    const sessao = await exigirUsuario();
    const dados = await lerJson(request);
    const doacao = await atualizarStatus(idDoacao, sessao, dados.status);
    return NextResponse.json(doacao);
  } catch (error) {
    return responderErro(error);
  }
}
