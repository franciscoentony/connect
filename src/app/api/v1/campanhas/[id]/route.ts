import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { obterCampanhaVisivel, atualizarCampanha } from "@/models/campanha";
import { exigirUsuario, lerSessao } from "@/lib/sessao";
import { responderErro } from "@/lib/erros";
import { lerJson, lerId } from "@/lib/requisicao";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const idCampanha = lerId(id);
    const sessao = await lerSessao(); // pode ser null: a rota é pública
    const campanha = await obterCampanhaVisivel(idCampanha, sessao);
    return NextResponse.json(campanha);
  } catch (error) {
    return responderErro(error);
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const idCampanha = lerId(id);
    const sessao = await exigirUsuario("ong");
    const dados = await lerJson(request);
    const campanha = await atualizarCampanha(
      idCampanha,
      sessao.id_usuario,
      dados,
    );
    return NextResponse.json(campanha);
  } catch (error) {
    return responderErro(error);
  }
}
