import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ClienteFormScreen } from '../screens/ClienteFormScreen';
import { DetalheAgendamentoScreen } from '../screens/DetalheAgendamentoScreen';
import { NovoAgendamentoScreen } from '../screens/NovoAgendamentoScreen';
import { cores } from '../theme/cores';
import { Abas } from './Abas';
import type { PilhaParams } from './tipos';

const Pilha = createNativeStackNavigator<PilhaParams>();

const tema = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, primary: cores.marca, background: cores.fundo, text: cores.texto },
};

/** Pilha principal: as abas embaixo e as telas que abrem por cima, com botao de voltar. */
export function Rotas() {
  return (
    <NavigationContainer theme={tema}>
      <Pilha.Navigator screenOptions={{ headerTintColor: cores.marca, headerBackTitle: 'Voltar' }}>
        <Pilha.Screen name="Abas" component={Abas} options={{ headerShown: false }} />
        <Pilha.Screen name="DetalheAgendamento" component={DetalheAgendamentoScreen} options={{ title: 'Agendamento' }} />
        <Pilha.Screen name="NovoAgendamento" component={NovoAgendamentoScreen} options={{ title: 'Novo agendamento' }} />
        <Pilha.Screen
          name="ClienteForm"
          component={ClienteFormScreen}
          options={({ route }) => ({ title: route.params?.clienteId ? 'Editar cliente' : 'Novo cliente' })}
        />
      </Pilha.Navigator>
    </NavigationContainer>
  );
}