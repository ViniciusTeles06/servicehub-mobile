import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { ComponentProps } from 'react';

import { AgendamentosScreen } from '../screens/AgendamentosScreen';
import { ClientesScreen } from '../screens/ClientesScreen';
import { InicioScreen } from '../screens/InicioScreen';
import { PerfilScreen } from '../screens/PerfilScreen';
import { cores } from '../theme/cores';
import type { AbasParams } from './tipos';

type NomeIcone = ComponentProps<typeof Ionicons>['name'];

const ICONES: Record<keyof AbasParams, [NomeIcone, NomeIcone]> = {
  Inicio: ['home', 'home-outline'],
  Agendamentos: ['calendar', 'calendar-outline'],
  Clientes: ['people', 'people-outline'],
  Perfil: ['person-circle', 'person-circle-outline'],
};

const Tab = createBottomTabNavigator<AbasParams>();

export function Abas() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: cores.marca,
        tabBarInactiveTintColor: cores.textoSuave,
        headerTitleStyle: { color: cores.texto },
        tabBarIcon: ({ focused, color, size }) => {
          const [ativo, inativo] = ICONES[route.name];
          return <Ionicons name={focused ? ativo : inativo} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Inicio" component={InicioScreen} options={{ title: 'Início' }} />
      <Tab.Screen name="Agendamentos" component={AgendamentosScreen} />
      <Tab.Screen name="Clientes" component={ClientesScreen} />
      <Tab.Screen name="Perfil" component={PerfilScreen} />
    </Tab.Navigator>
  );
}