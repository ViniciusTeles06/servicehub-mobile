/** Formatos do modulo de pagamentos do backend (/api/pagamentos). */

export type FormaPagamento = 'PIX' | 'CARTAO_CREDITO' | 'CARTAO_DEBITO' | 'DINHEIRO';

export type StatusPagamento = 'PENDENTE' | 'PAGO' | 'ESTORNADO' | 'CANCELADO';

export const ROTULO_FORMA: Record<FormaPagamento, string> = {
  PIX: 'Pix',
  CARTAO_CREDITO: 'Cartão de crédito',
  CARTAO_DEBITO: 'Cartão de débito',
  DINHEIRO: 'Dinheiro',
};

export interface Pagamento {
  id: number;
  agendamentoId: number;
    clienteId: number;
  clienteNome: string;
  valor: number;
  forma: FormaPagamento;
  status: StatusPagamento;
  observacao: string | null;
  pagoEm: string | null;
  estornadoEm: string | null;
  motivoEstorno: string | null;
  criadoEm: string;
  atualizadoEm: string;
}

/** Corpo do POST /api/pagamentos. */
export interface RegistrarPagamento {
  agendamentoId: number;
  valor: number;
  forma: FormaPagamento;
  /** true = ja recebido; false = fica pendente. */
  jaPago?: boolean;
  observacao?: string;
}

/** Resposta do GET /api/pagamentos/resumo. */
export interface ResumoFinanceiro {
  /** AAAA-MM-DD */
  de: string;
  ate: string;
  /** Tudo que entrou no periodo, inclusive o que depois foi estornado. */
  totalRecebido: number;
  totalEstornado: number;
  /** O que realmente ficou: recebido - estornado. */
  saldo: number;
  quantidadePagamentos: number;
  ticketMedio: number;
  pendentesQuantidade: number;
  pendentesValor: number;
  porForma: { forma: FormaPagamento; quantidade: number; total: number }[];
  porDia: { dia: string; total: number }[];
}