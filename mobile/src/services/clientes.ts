import type {
  Cliente,
  ClienteDados,
  ClientesPorCidade,
  Endereco,
  EnderecoCep,
  EnderecoDados,
} from '../types/cliente';
import { api } from './api';
import type { Pagina } from './api';

interface FiltroClientes {
  /** Parte do nome. */
  nome?: string;
  pagina?: number;
  tamanho?: number;
}

// ----------------------------- Clientes -----------------------------

/** Lista paginada, ordenada por nome. */
export function listarClientes(filtro: FiltroClientes = {}) {
  return api.get<Pagina<Cliente>>('/api/clientes', {
    nome: filtro.nome,
    page: filtro.pagina ?? 0,
    size: filtro.tamanho ?? 20,
    sort: 'nome,asc',
  });
}

export function buscarCliente(id: number) {
  return api.get<Cliente>(`/api/clientes/${id}`);
}

export function criarCliente(dados: ClienteDados) {
  return api.post<Cliente>('/api/clientes', dados);
}

export function atualizarCliente(id: number, dados: ClienteDados) {
  return api.put<Cliente>(`/api/clientes/${id}`, dados);
}

/** O backend responde 409 se o cliente tiver agendamentos. */
export function excluirCliente(id: number) {
  return api.delete(`/api/clientes/${id}`);
}

// ----------------------------- Enderecos ----------------------------

/** Endereco de um CEP (o backend consulta o ViaCEP). Aceita com ou sem traco. */
export function buscarCep(cep: string) {
  return api.get<EnderecoCep>(`/api/cep/${cep.replace(/\D/g, '')}`);
}

/** Responde 404 se o cliente ainda nao tiver endereco. */
export function buscarEndereco(clienteId: number) {
  return api.get<Endereco>(`/api/clientes/${clienteId}/endereco`);
}

/** Cria ou atualiza o endereco do cliente a partir do CEP. */
export function salvarEndereco(clienteId: number, dados: EnderecoDados) {
  return api.put<Endereco>(`/api/clientes/${clienteId}/endereco`, dados);
}

export function removerEndereco(clienteId: number) {
  return api.delete(`/api/clientes/${clienteId}/endereco`);
}

/** Enderecos filtrados por cidade (parte do nome) e UF. */
export function listarEnderecos(cidade?: string, uf?: string, pagina = 0) {
  return api.get<Pagina<Endereco>>('/api/enderecos', { cidade, uf, page: pagina, size: 20 });
}

export function clientesPorCidade() {
  return api.get<ClientesPorCidade[]>('/api/enderecos/cidades');
}