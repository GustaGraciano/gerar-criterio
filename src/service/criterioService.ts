import { api } from "../api/axios";
import type { CriterioDTO } from "../types/criterio";

export const gerarCriterio = async (dados: CriterioDTO) => {
  const response = await api.post("/chat", dados);
  return response.data.resposta;
};