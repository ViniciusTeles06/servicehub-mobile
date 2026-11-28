import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cores, espaco } from '../theme/cores';

interface Props {
  children: ReactNode;
  /** true para telas de formulario (rolam junto com o teclado). Listas com FlatList usam false. */
  rolavel?: boolean;
}

/** Fundo e margens padrao de toda tela. */
export function Tela({ children, rolavel = false }: Props) {
  return (
    <SafeAreaView style={estilos.area} edges={['left', 'right']}>
      {rolavel ? (
        <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={[estilos.conteudo, estilos.cheio]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  area: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { padding: espaco.lg, gap: espaco.md },
  cheio: { flex: 1 },
});