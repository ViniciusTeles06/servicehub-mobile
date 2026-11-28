import type { FormaPagamento, Pagamento, RegistrarPagamento, ResumoFinanceiro, StatusPagamento } from '../types/pagamento';
import { api } from './api';
import type { Pagina } from './api';

interface FiltroPagamentos {
  status?: StatusPagamento;
  forma?: FormaPagamento;
  /** AAAA-MM-DD */
  de?: string;
  ate?: string;
  pagina?: number;
  tamanho?: number;
}

/** Lista paginada, mais recentes primeiro. */
export function listarPagamentos(filtro: FiltroPagamentos = {}) {
  return api.get<Pagina<Pagamento>>('/api/pagamentos', {
    status: filtro.status,
    forma: filtro.forma,
    de: filtro.de,
    ate: filtro.ate,
    page: filtro.pagina ?? 0,
    size: filtro.tamanho ?? 20,
    sort: 'criadoEm,desc',
  });
}

/** Resumo do financeiro. Sem datas, o backend usa o mes atual. */
export function resumoFinanceiro(de?: string, ate?: string) {
  return api.get<ResumoFinanceiro>('/api/pagamentos/resumo', { de, ate });
}

export function historicoDoAgendamento(agendamentoId: number) {
  return api.get<Pagamento[]>(`/api/pagamentos/agendamento/${agendamentoId}`);
}

export function registrarPagamento(dados: RegistrarPagamento) {
  return api.post<Pagamento>('/api/pagamentos', dados);
}

export function confirmarPagamento(id: number) {
  return api.patch<Pagamento>(`/api/pagamentos/${id}/confirmar`);
}

export function estornarPagamento(id: number, motivo: string) {
  return api.patch<Pagamento>(`/api/pagamentos/${id}/estornar`, { motivo });
}

export function cancelarPagamento(id: number) {
  return api.patch<Pagamento>(`/api/pagamentos/${id}/cancelar`);
}