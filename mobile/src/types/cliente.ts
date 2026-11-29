/** Formatos dos modulos de clientes (/api/clientes) e enderecos (/api/cep, /api/enderecos). */

export interface Cliente {
  id: number;
  nome: string;
  email: string;
  telefone: string | null;
}

/** Corpo do POST e do PUT de /api/clientes. */
export interface ClienteDados {
  nome: string;
  email: string;
  telefone?: string;
}

/** Endereco salvo de um cliente (GET/PUT /api/clientes/{id}/endereco). */
export interface Endereco {
  id: number;
  clienteId: number;
  clienteNome: string;
  /** Somente digitos. */
  cep: string;
  logradouro: string | null;
  numero: string | null;
  complemento: string | null;
  bairro: string | null;
  cidade: string;
  uf: string;
  criadoEm: string;
  atualizadoEm: string;
}

/** Corpo do PUT. O backend completa rua, bairro, cidade e UF pelo CEP. */
export interface EnderecoDados {
  /** Com ou sem traco. */
  cep: string;
  numero?: string;
  complemento?: string;
  /** So usados se o ViaCEP estiver fora do ar. */
  logradouro?: string;
  bairro?: string;
  cidade?: string;
  uf?: string;
}

/** Resposta do GET /api/cep/{cep}. */
export interface EnderecoCep {
  cep: string;
  logradouro: string | null;
  complemento: string | null;
  bairro: string | null;
  cidade: string;
  uf: string;
}

/** Item do GET /api/enderecos/cidades. */
export interface ClientesPorCidade {
  cidade: string;
  uf: string;
  total: number;
}