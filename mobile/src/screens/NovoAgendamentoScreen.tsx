import { Tela } from '../components';
import type { PropsPilha } from '../navigation/tipos';
import { EmConstrucao } from './EmConstrucao';

// Parte 4: formulario com validacao (cliente, profissional, servico, data e hora).
export function NovoAgendamentoScreen(_props: PropsPilha<'NovoAgendamento'>) {
  return (
    <Tela rolavel>
      <EmConstrucao parte="Parte 4 — Novo agendamento" descricao="Formulário com validação. Ao salvar, volta para a lista." />
    </Tela>
  );
}