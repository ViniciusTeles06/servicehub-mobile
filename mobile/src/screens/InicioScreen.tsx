import { Tela } from '../components';
import type { PropsAba } from '../navigation/tipos';
import { EmConstrucao } from './EmConstrucao';

// Parte 2: resumo do dia e do financeiro (GET /api/pagamentos/resumo).
export function InicioScreen(_props: PropsAba<'Inicio'>) {
  return (
    <Tela rolavel>
      <EmConstrucao parte="Parte 2 — Início" descricao="Resumo do dia e cards do financeiro." />
    </Tela>
  );
}