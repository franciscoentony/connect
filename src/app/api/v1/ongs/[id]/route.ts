import { NextResponse, type NextRequest } from "next/server";
import { buscarOngPublica } from "@/models/usuarios";
import { responderErro } from "@/lib/erros";
import { lerId } from "@/lib/requisicao";

// Página pública da ONG. As campanhas dela ficam em GET /api/v1/campanhas?ong={id}.
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const idOng = lerId(id);
    const ong = await buscarOngPublica(idOng);
    return NextResponse.json(ong);
  } catch (error) {
    return responderErro(error);
  }
}
