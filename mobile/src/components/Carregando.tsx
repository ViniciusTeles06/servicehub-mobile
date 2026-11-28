import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { cores, espaco } from '../theme/cores';

export function Carregando({ texto = 'Carregando...' }: { texto?: string }) {
  return (
    <View style={estilos.centro} accessibilityRole="progressbar">
      <ActivityIndicator size="large" color={cores.marca} />
      <Text style={estilos.texto}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: espaco.md, padding: espaco.xl },
  texto: { fontSize: 15, color: cores.textoSuave },
});