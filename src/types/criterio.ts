export type CriterioDTO = {
  cha: string;
  descricao: string;
  tipo: "bug" | "sugestao" | "migracao";
  ambiente: string;
  atualizacoes: string;
  link: string;
  pasta: string;
  solucao: string;
  testes: string[];
};
