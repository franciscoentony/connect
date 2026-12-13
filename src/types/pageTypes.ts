import type { ReactNode, ComponentProps } from "react";
import type { TipoUsuario } from "@/types/dominio";
import type { StatusDoChip } from "@/(components)/ui/Chip";
import { MouseEvent } from "react";
import { Button as HeroButton, type PressEvent } from "@heroui/react";

export interface LayoutRoot {
  children?: ReactNode;
}

export interface TypeCampaingCard {
  titulo: string;
  ong: string;
  cidade?: string;
  arrecadado?: number;
  meta?: number | null;
  status?: StatusDoChip;
  imagem?: string | null;
  href?: string;
}

// União de textos (e não enum): os componentes já são usados com
// variante="suave", tamanho="pequeno"... e um enum recusaria esses textos.
export type TamanhosButton = "medio" | "pequeno";

export type VariantesButton =
  "primario" | "secundario" | "suave" | "contorno" | "perigo";

// O HeroUI chama onPress com um PressEvent (não com o MouseEvent do onClick).
export interface TypeButton extends Omit<
  ComponentProps<typeof HeroButton>,
  "onClick"
> {
  onClick?: (evento: PressEvent) => void;
  // children?: ReactNode;
  variante?: VariantesButton;
  tamanho?: TamanhosButton;
  larguraTotal?: boolean;
  // onClick?: (evento: MouseEvent<HTMLButtonElement>) => void;
  // className: string;
}

export interface TipoBotaoAcao extends TypeButton {
  metodo: string;
  url: string;
  corpo?: unknown;
  confirmacao?: string;
}

export interface TipoBotaoEnviarFoto extends TypeButton {
  url: string;
  metodo?: string;
}

// ---------- dados que os componentes recebem ----------

// "Olá, {nome}!" do menu: o que o Header/Topbar precisam do usuário logado.
export interface UsuarioMenu {
  nome: string;
  tipo: TipoUsuario;
  foto_url?: string | null;
}

// Usuário completo da página "Meu perfil" (vem de buscarUsuarioPorId).
export interface UsuarioPerfil extends UsuarioMenu {
  email: string;
  cnpj?: string | null;
  descricao?: string | null;
  site?: string | null;
  contato?: string | null;
}

export interface Donatario {
  id_donatario: string;
  nome: string;
  contato: string | null;
}

export interface FotoDaCampanha {
  id_foto: string;
  url: string;
}

export interface MetodoDePagamento {
  id_metodo: string;
  nome: string;
}

// [texto, href] de um link do menu
export type LinkDoMenu = [texto: string, href: string];

// Props que o Next entrega às páginas de servidor (são Promises).
// ATENÇÃO: um parâmetro repetido na URL (?a=1&a=2) chega como lista; o código
// das páginas trata todos como texto.
export type SearchParams = Promise<Record<string, string | undefined>>;
export type ParamsComId = Promise<{ id: string }>;
