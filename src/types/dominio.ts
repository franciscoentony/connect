export type TipoUsuario = "ong" | "doador";

export interface Sessao {
  id_usuario: string;
  tipo: TipoUsuario;
}

// Mesmos textos que ficam no banco (minúsculos).
export type StatusDaCampanha = "rascunho" | "ativa" | "encerrada" | "cancelada";

export interface CampanhaType {
  id_campanha: string;
  id_ong: string;
  titulo: string;
  meta: string | null; // NUMERIC chega do pg como texto
  status: StatusDaCampanha;
  descricao: string | null;
  criado_em: Date;
  termina_em: string | null; // "AAAA-MM-DD" (o SELECT usa to_char)
}

export type StatusDaDoacao = "pendente" | "confirmada" | "cancelada";

// Linha que o SELECT_DOACAO devolve (models/doacao.ts).
export interface LinhaDoacao {
  id_doacao: string;
  id_doador: string;
  doador_nome: string;
  id_campanha: string;
  campanha_titulo: string;
  id_ong: string;
  id_metodo: string | null;
  metodo_nome: string | null;
  tipo: "dinheiro" | "item";
  valor: string | null;
  descricao: string | null;
  data: Date;
  status: StatusDaDoacao;
}

// Linha que o SELECT_CAMPANHA devolve (campos do JOIN e das subconsultas).
export interface LinhaCampanha extends CampanhaType {
  ong_nome: string;
  arrecadado: string;
  id_foto_capa: string | null;
  capa_url?: string | null;
}

// Corpo JSON que chega nas rotas. Os valores são unknown: cada função valida o
// que usa. (Na prática o corpo pode ser null; as funções usam "dados?.campo".)
export type DadosJson = Record<string, unknown>;

// Campanha como as listas a recebem (sem o id da foto: vira capa_url).
export type CampanhaDaLista = Omit<LinhaCampanha, "id_foto_capa">;

export interface PaginacaoParams {
  limite: number;
  pagina: number;
}

// O que lerFoto devolve.
export interface FotoRecebida {
  conteudo: Buffer<ArrayBuffer>;
  tipo: string;
}

export interface LocalEntregaType {
  endereco: string;
  cidade: string;
}

export interface DadosDeLocal {
  endereco?: unknown;
  cidade?: unknown;
}
