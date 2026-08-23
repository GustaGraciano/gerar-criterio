import Dexie from "dexie";
import type { Table } from "dexie";

export interface CriterioSalvo {
  id?: number;
  cha: string;
  descricao: string;
  tipo: "bug" | "sugestao" | "migracao";
  ambiente: string;
  atualizacoes: string;
  link: string;
  pasta: string;
  solucao: string;
  testes: string;
  criterio: string;
  criadoEm: Date;
}

export class AppDB extends Dexie {
  criterios!: Table<CriterioSalvo>;

  constructor() {
    super("criterioDB");

    this.version(2).stores({
      criterios: "++id, cha, criadoEm"
    });
  }
}

export const db = new AppDB();
