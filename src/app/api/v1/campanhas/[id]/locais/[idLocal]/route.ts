import { NextResponse, type NextRequest } from "next/server";
import { removerLocal } from "@/models/campanha";
import { exigirUsuario } from "@/lib/sessao";
import { responderErro } from "@/lib/erros";
import { lerId } from "@/lib/requisicao";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string; idLocal: string }> },
) {
  try {
    const sessao = await exigirUsuario("ong");
    const { id, idLocal } = await params;
    const idCampanha = lerId(id);
    const idDoLocal = lerId(idLocal);
    await removerLocal(idCampanha, idDoLocal, sessao.id_usuario);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return responderErro(error);
  }
}
