import { NextResponse } from "next/server";
import { listarMetodos } from "@/models/doacao";
import { responderErro } from "@/lib/erros";

export async function GET() {
  try {
    const metodos = await listarMetodos();
    return NextResponse.json(metodos);
  } catch (error) {
    return responderErro(error);
  }
}
