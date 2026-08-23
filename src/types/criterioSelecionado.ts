export type CriterioSelecionado = {
    id?: number;
    cha: string;
    descricao: string;
    tipo?: "bug" | "sugestao" | "migracao";
    ambiente?: string;
    atualizacoes: string;
    link: string;
    pasta: string;
    solucao: string;
    testes: string;
    criterio: string;
};
