/** Formatos do modulo de clientes do backend (/api/clientes e /api/cep). */

export interface Endereco {
  cep: string | null;
  logradouro: string | null;
  numero: string | null;
  complemento: string | null;
  bairro: string | null;
  cidade: string | null;
  uf: string | null;
}

export interface Cliente {
  id: number;
  nome: string;
  /** Somente digitos. */
  cpf: string;
  email: string | null;
  telefone: string | null;
  /** AAAA-MM-DD */
  dataNascimento: string | null;
  endereco: Endereco | null;
  observacoes: string | null;
  ativo: boolean;
  criadoEm: string;
  atualizadoEm: string;
}

/** Corpo do POST e do PUT. CPF, CEP e telefone podem ir com mascara. */
export interface ClienteDados {
  nome: string;
  cpf: string;
  email?: string;
  telefone?: string;
  /** AAAA-MM-DD */
  dataNascimento?: string;
  cep?: string;
  numero?: string;
  complemento?: string;
  /** So usados se o ViaCEP estiver fora do ar. */
  logradouro?: string;
  bairro?: string;
  cidade?: string;
  uf?: string;
  observacoes?: string;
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