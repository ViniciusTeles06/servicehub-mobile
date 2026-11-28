import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

import { cores, espaco, raio } from '../theme/cores';

interface Props extends TextInputProps {
  rotulo: string;
  erro?: string;
  dica?: string;
}

/** Campo de formulario com rotulo, dica e mensagem de erro. */
export function Campo({ rotulo, erro, dica, style, ...resto }: Props) {
  return (
    <View style={estilos.bloco}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput
        accessibilityLabel={rotulo}
        placeholderTextColor={cores.textoSuave}
        style={[estilos.entrada, erro ? estilos.entradaErro : null, style]}
        {...resto}
      />
      {erro ? <Text style={estilos.erro}>{erro}</Text> : dica ? <Text style={estilos.dica}>{dica}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  bloco: { gap: espaco.xs },
  rotulo: { fontSize: 14, fontWeight: '600', color: cores.texto },
  entrada: {
    minHeight: 48,
    paddingHorizontal: espaco.md,
    borderWidth: 1,
    borderColor: cores.linha,
    borderRadius: raio.md,
    backgroundColor: cores.superficie,
    fontSize: 16,
    color: cores.texto,
  },
  entradaErro: { borderColor: cores.perigo },
  erro: { fontSize: 13, color: cores.perigo },
  dica: { fontSize: 13, color: cores.textoSuave },
});