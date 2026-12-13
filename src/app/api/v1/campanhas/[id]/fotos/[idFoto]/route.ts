import { NextResponse, type NextRequest } from "next/server";
import { buscarFotoDaCampanha, removerFotoDaCampanha } from "@/models/foto";
import { exigirUsuario, lerSessao } from "@/lib/sessao";
import { responderErro } from "@/lib/erros";
import { lerId } from "@/lib/requisicao";
import { responderFoto } from "@/lib/imagem";

// Devolve a imagem (não é JSON). Mesma regra de quem pode ver a campanha.
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string; idFoto: string }> },
) {
  try {
    const { id, idFoto } = await params;
    const idCampanha = lerId(id);
    const idDaFoto = lerId(idFoto);
    const sessao = await lerSessao();
    const foto = await buscarFotoDaCampanha(idCampanha, idDaFoto, sessao);
    return responderFoto(foto);
  } catch (error) {
    return responderErro(error);
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string; idFoto: string }> },
) {
  try {
    const sessao = await exigirUsuario("ong");
    const { id, idFoto } = await params;
    const idCampanha = lerId(id);
    const idDaFoto = lerId(idFoto);
    await removerFotoDaCampanha(idCampanha, idDaFoto, sessao.id_usuario);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return responderErro(error);
  }
}
