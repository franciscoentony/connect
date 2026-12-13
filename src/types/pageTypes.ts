import type { ReactNode, ComponentProps } from "react";
import { MouseEvent } from "react";
import { Button as HeroButton } from "@heroui/react";

export interface LayoutRoot {
  children?: ReactNode;
}

export enum StatusCampanha {
  pendente = "Pendente",
  confirmada = "Confirmada",
  cancelada = "Cancelada",
  rascunho = "Rascunho",
  ativa = "Ativa",
  encerrada = "Encerrada",
}

export interface TypeCampaingCard {
  titulo: string;
  ong: string;
  cidade: string;
  arrecadado: number;
  meta: number;
  status: StatusCampanha;
  imagem: string;
  href: string;
}

export enum TamanhosButton {
  medio = "medio",
  pequeno = "pequeno",
}

export enum VariantesButton {
  primario = "primario",
  secundario = "secundario",
  suave = "suave",
  contorno = "contorno",
  perigo = "perigo",
}

export interface TypeButton extends ComponentProps<typeof HeroButton> {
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
  corpo: unknown;
  confirmacao?: string;
}

export interface TipoBotaoEnviarFoto extends TypeButton {
  url: string;
  metodo?: string;
}
