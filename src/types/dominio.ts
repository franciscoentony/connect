export type TipoUsuario = "ong" | "doador";

export interface Sessao {
  id_usuario: string;
  tipo: TipoUsuario;
}

enum StatusCampanha {
  cancelada = "Cancelada",
  encerrdada = "Encerrada",
  ativa = "Ativa",
  rascunha = "Rascunho",
}

export interface CampanhaType {
  id_campanha: string;
  id_ong: string;
  titulo: string;
  meta?: number;
  status: StatusCampanha;
  descricao?: string;
  criado_em: Date;
  termina_em?: Date;
}

export interface LocalEntregaType {
  endereco: string;
  cidade: string;
}

export interface DadosDeLocal {
  endereco?: unknown;
  cidade?: unknown;
}
