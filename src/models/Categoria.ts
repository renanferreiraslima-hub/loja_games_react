import { type Produto } from "./Produto";

export interface Categoria {
  id: number;
  tipo: string;
  produto?: Produto[] | null;
}