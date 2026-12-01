import { NextResponse, type NextRequest } from "next/server";
import { criarUsuario } from "@/models/usuarios";
import { responderErro } from "@/lib/erros";
import { lerJson } from "@/lib/requisicao";

// cadastro
export async function POST(request: NextRequest) {
  try {
    const dados = await lerJson(request);
    const usuario = await criarUsuario(dados);
    return NextResponse.json(usuario, { status: 201 });
  } catch (error) {
    return responderErro(error);
  }
}
