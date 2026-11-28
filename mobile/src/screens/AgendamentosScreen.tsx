import { Botao, Tela } from '../components';
import type { PropsAba } from '../navigation/tipos';
import { EmConstrucao } from './EmConstrucao';

// Parte 3: lista com FlatList, filtro por status e abrir o detalhe.
export function AgendamentosScreen({ navigation }: PropsAba<'Agendamentos'>) {
  return (
    <Tela>
      <EmConstrucao parte="Parte 3 — Agendamentos" descricao="Lista com filtro por status. Tocar num item abre o detalhe." />
      {/* Exemplos de navegacao para quem for fazer a tela: */}
      <Botao titulo="Abrir detalhe (exemplo)" variante="secundario" aoPressionar={() => navigation.navigate('DetalheAgendamento', { agendamentoId: 1 })} />
      <Botao titulo="Novo agendamento" aoPressionar={() => navigation.navigate('NovoAgendamento')} />
    </Tela>
  );
}