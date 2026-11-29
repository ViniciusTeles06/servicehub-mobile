import { API_URL, TEMPO_LIMITE_MS } from '../config/api';

/** Erro de um campo, no formato que o backend devolve. */
export interface CampoInvalido {
  campo: string;
  mensagem: string;
}

/** Pagina no formato padrao da API do grupo (PaginaResponse). */
export interface Pagina<T> {
  conteudo: T[];
  /** Comeca em 0. */
  pagina: number;
  tamanho: number;
  totalElementos: number;
  totalPaginas: number;
}

/** Erro padronizado: status HTTP, mensagem para o usuario e erros por campo. */
export class ApiErro extends Error {
  readonly status: number;
  readonly campos: CampoInvalido[];

  constructor(status: number, mensagem: string, campos: CampoInvalido[] = []) {
    super(mensagem);
    this.name = 'ApiErro';
    this.status = status;
    this.campos = campos;
  }

  /** Mensagem do campo informado, se o backend tiver apontado erro nele. */
  erroDoCampo(campo: string): string | undefined {
    return this.campos.find((c) => c.campo === campo)?.mensagem;
  }
}

type Metodo = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface Opcoes {
  metodo?: Metodo;
  corpo?: unknown;
  parametros?: Record<string, string | number | boolean | undefined | null>;
}

function montarUrl(caminho: string, parametros?: Opcoes['parametros']): string {
  const query = Object.entries(parametros ?? {})
    .filter(([, valor]) => valor !== undefined && valor !== null && valor !== '')
    .map(([chave, valor]) => `${encodeURIComponent(chave)}=${encodeURIComponent(String(valor))}`)
    .join('&');
  return `${API_URL}${caminho}${query ? `?${query}` : ''}`;
}

/**
 * Faz uma requisicao ao backend e devolve o JSON ja tipado.
 * Lanca ApiErro com uma mensagem pronta para mostrar na tela.
 */
export async function requisicao<T>(caminho: string, opcoes: Opcoes = {}): Promise<T> {
  const controle = new AbortController();
  const relogio = setTimeout(() => controle.abort(), TEMPO_LIMITE_MS);

  let resposta: Response;
  try {
    resposta = await fetch(montarUrl(caminho, opcoes.parametros), {
      method: opcoes.metodo ?? 'GET',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: opcoes.corpo === undefined ? undefined : JSON.stringify(opcoes.corpo),
      signal: controle.signal,
    });
  } catch {
    throw new ApiErro(0, 'Nao foi possivel falar com o servidor. Confira a internet e se o backend esta ligado.');
  } finally {
    clearTimeout(relogio);
  }

  if (resposta.status === 204) {
    return undefined as T;
  }

  const texto = await resposta.text();
  let dados: unknown;
  try {
    dados = texto ? JSON.parse(texto) : undefined;
  } catch {
    dados = undefined; // resposta sem JSON (ex.: pagina de erro do servidor)
  }

  if (!resposta.ok) {
    const erro = (dados ?? {}) as { mensagem?: string; campos?: CampoInvalido[] };
    throw new ApiErro(resposta.status, erro.mensagem ?? `Erro ${resposta.status} no servidor`, erro.campos ?? []);
  }
  return dados as T;
}

/** Atalhos para cada metodo HTTP. */
export const api = {
  get: <T>(caminho: string, parametros?: Opcoes['parametros']) => requisicao<T>(caminho, { parametros }),
  post: <T>(caminho: string, corpo: unknown) => requisicao<T>(caminho, { metodo: 'POST', corpo }),
  put: <T>(caminho: string, corpo: unknown) => requisicao<T>(caminho, { metodo: 'PUT', corpo }),
  patch: <T>(caminho: string, corpo?: unknown) => requisicao<T>(caminho, { metodo: 'PATCH', corpo }),
  delete: (caminho: string) => requisicao<void>(caminho, { metodo: 'DELETE' }),
};

/** Texto amigavel para qualquer erro (ApiErro ou inesperado). */
export function mensagemDeErro(erro: unknown): string {
  if (erro instanceof ApiErro) return erro.message;
  return 'Algo deu errado. Tente novamente.';
}