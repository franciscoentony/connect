export type TipoUsuario = "ong" | "doador";

export interface Sessao {
  id_usuario: string;
  tipo: TipoUsuario;
}
