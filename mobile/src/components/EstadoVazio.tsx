import { StyleSheet, Text, View } from 'react-native';

import { cores, espaco } from '../theme/cores';

interface Props {
  titulo: string;
  descricao?: string;
}

/** Mostrado quando uma lista nao tem itens. */
export function EstadoVazio({ titulo, descricao }: Props) {
  return (
    <View style={estilos.centro}>
      <Text style={estilos.titulo}>{titulo}</Text>
      {descricao ? <Text style={estilos.descricao}>{descricao}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  centro: { alignItems: 'center', gap: espaco.sm, paddingVertical: espaco.xl * 2, paddingHorizontal: espaco.xl },
  titulo: { fontSize: 17, fontWeight: '600', color: cores.texto, textAlign: 'center' },
  descricao: { fontSize: 15, color: cores.textoSuave, textAlign: 'center' },
});