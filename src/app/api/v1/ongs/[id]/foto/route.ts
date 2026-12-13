import { type NextRequest } from "next/server";
import { buscarFotoDaOng } from "@/models/foto";
import { responderErro } from "@/lib/erros";
import { lerId } from "@/lib/requisicao";
import { responderFoto } from "@/lib/imagem";

// Foto de perfil pública de uma ONG (devolve a imagem, não JSON).
// A URL pronta vem em "foto_url" no GET /api/v1/ongs/{id}.
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const idOng = lerId(id);
    const foto = await buscarFotoDaOng(idOng);
    return responderFoto(foto);
  } catch (error) {
    return responderErro(error);
  }
}
