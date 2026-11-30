import type { Agendamento, ResumoStatus } from '../types/agendamento';
import { api } from './api';
import type { Pagina } from './api';


export function resumoStatusAgendamentos(de: string, ate: string) {
  return api.get<ResumoStatus[]>('/api/agendamentos/relatorio/status', { de, ate });
}


export function listarProximosAgendamentos(data: string, tamanho = 50) {
  return api.get<Pagina<Agendamento>>('/api/agendamentos', {
    de: data,
    ate: data,
    sort: 'inicio,asc',
    size: tamanho,
  });
}