import { NextResponse, type NextRequest } from "next/server";
import { desvincularDonatario } from "@/models/donatario";
import { exigirUsuario } from "@/lib/sessao";
import { responderErro } from "@/lib/erros";
import { lerId } from "@/lib/requisicao";

// desvincula o donatário da campanha
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string; idDonatario: string }> },
) {
  try {
    const sessao = await exigirUsuario("ong");
    const { id, idDonatario } = await params;
    const idCampanha = lerId(id);
    const idDoDonatario = lerId(idDonatario);
    await desvincularDonatario(idCampanha, idDoDonatario, sessao.id_usuario);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return responderErro(error);
  }
}
