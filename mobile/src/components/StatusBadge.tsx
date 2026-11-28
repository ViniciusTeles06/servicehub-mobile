import { StyleSheet, Text, View } from 'react-native';

import type { StatusAgendamento } from '../types/agendamento';
import { ROTULO_STATUS_AGENDAMENTO } from '../types/agendamento';
import type { StatusPagamento } from '../types/pagamento';
import { espaco } from '../theme/cores';

type Status = StatusAgendamento | StatusPagamento;

const ROTULO_PAGAMENTO: Record<StatusPagamento, string> = {
  PENDENTE: 'Pendente',
  PAGO: 'Pago',
  ESTORNADO: 'Estornado',
  CANCELADO: 'Cancelado',
};

const CORES: Record<Status, { fundo: string; texto: string }> = {
  AGENDADO: { fundo: '#E8EEF8', texto: '#1347A1' },
  CONFIRMADO: { fundo: '#E6F2EC', texto: '#27644E' },
  CONCLUIDO: { fundo: '#EEF0EC', texto: '#3A403C' },
  CANCELADO: { fundo: '#FDECEA', texto: '#B42318' },
  PENDENTE: { fundo: '#FFF4DB', texto: '#8A5A00' },
  PAGO: { fundo: '#E6F2EC', texto: '#27644E' },
  ESTORNADO: { fundo: '#F3E8FD', texto: '#6B2FA3' },
};

function rotulo(status: Status): string {
  return status in ROTULO_STATUS_AGENDAMENTO
    ? ROTULO_STATUS_AGENDAMENTO[status as StatusAgendamento]
    : ROTULO_PAGAMENTO[status as StatusPagamento];
}

/** Selo colorido com o status de um agendamento ou pagamento. */
export function StatusBadge({ status }: { status: Status }) {
  const cor = CORES[status];
  return (
    <View style={[estilos.selo, { backgroundColor: cor.fundo }]}>
      <Text style={[estilos.texto, { color: cor.texto }]}>{rotulo(status)}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  selo: { alignSelf: 'flex-start', paddingHorizontal: espaco.sm, paddingVertical: 2, borderRadius: 999 },
  texto: { fontSize: 13, fontWeight: '600' },
});