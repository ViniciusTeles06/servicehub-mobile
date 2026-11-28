import type { Cliente, ClienteDados, EnderecoCep } from '../types/cliente';
import { api } from './api';
import type { Pagina } from './api';

interface FiltroClientes {
  /** Parte do nome, e-mail ou CPF. */
  busca?: string;
  cidade?: string;
  /** true = so ativos, false = so inativos, vazio = todos. */
  ativo?: boolean;
  pagina?: number;
  tamanho?: number;
}

/** Lista paginada, ordenada por nome. */
export function listarClientes(filtro: FiltroClientes = {}) {
  return api.get<Pagina<Cliente>>('/api/clientes', {
    busca: filtro.busca,
    cidade: filtro.cidade,
    ativo: filtro.ativo,
    page: filtro.pagina ?? 0,
    size: filtro.tamanho ?? 20,
    sort: 'nome,asc',
  });
}

export function buscarCliente(id: number) {
  return api.get<Cliente>(`/api/clientes/${id}`);
}

/** Cadastra; o backend completa o endereco pelo CEP. */
export function criarCliente(dados: ClienteDados) {
  return api.post<Cliente>('/api/clientes', dados);
}

export function atualizarCliente(id: number, dados: ClienteDados) {
  return api.put<Cliente>(`/api/clientes/${id}`, dados);
}

export function alterarSituacaoCliente(id: number, ativo: boolean) {
  return api.patch<Cliente>(`/api/clientes/${id}/situacao`, { ativo });
}

export function excluirCliente(id: number) {
  return api.delete(`/api/clientes/${id}`);
}

/** Endereco de um CEP (o backend consulta o ViaCEP). Aceita com ou sem traco. */
export function buscarCep(cep: string) {
  return api.get<EnderecoCep>(`/api/cep/${cep.replace(/\D/g, '')}`);
}