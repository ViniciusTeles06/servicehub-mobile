/**
 * Endereco do backend. Vem do arquivo .env (EXPO_PUBLIC_API_URL).
 * No celular, use o IP do PC na rede Wi-Fi, nunca "localhost".
 */
export const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? 'http://192.168.0.10:8080').replace(/\/$/, '');

/** Tempo maximo de espera de cada requisicao, em milissegundos. */
export const TEMPO_LIMITE_MS = 10000;