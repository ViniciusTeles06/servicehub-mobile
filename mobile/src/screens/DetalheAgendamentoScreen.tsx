import { Tela } from '../components';
import type { PropsPilha } from '../navigation/tipos';
import { EmConstrucao } from './EmConstrucao';

// Parte 3: detalhe do agendamento. O id chega pela navegacao (route.params).
export function DetalheAgendamentoScreen({ route }: PropsPilha<'DetalheAgendamento'>) {
  const { agendamentoId } = route.params;
  return (
    <Tela rolavel>
      <EmConstrucao parte="Parte 3 — Detalhe" descricao={`Agendamento recebido pela navegação: #${agendamentoId}`} />
    </Tela>
  );
}