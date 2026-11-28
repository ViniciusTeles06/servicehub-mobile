import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

/** Abas de baixo: as 4 areas principais do app. */
export type AbasParams = {
  Inicio: undefined;
  Agendamentos: undefined;
  Clientes: undefined;
  Perfil: undefined;
};

/** Pilha principal: as abas e as telas que abrem por cima delas. */
export type PilhaParams = {
  Abas: NavigatorScreenParams<AbasParams>;
  DetalheAgendamento: { agendamentoId: number };
  NovoAgendamento: undefined;
  /** Sem clienteId = novo cliente; com clienteId = editar. */
  ClienteForm: { clienteId?: number } | undefined;
};

/** Props de uma tela da pilha. Ex.: PropsPilha<'DetalheAgendamento'> */
export type PropsPilha<T extends keyof PilhaParams> = NativeStackScreenProps<PilhaParams, T>;

/** Props de uma aba. Ela tambem consegue abrir telas da pilha (navigation.navigate). */
export type PropsAba<T extends keyof AbasParams> = CompositeScreenProps<
  BottomTabScreenProps<AbasParams, T>,
  NativeStackScreenProps<PilhaParams>
>;