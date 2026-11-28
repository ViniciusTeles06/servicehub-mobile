import { StyleSheet, Text, View } from 'react-native';

import { cores, espaco, raio } from '../theme/cores';
import { Botao } from './Botao';

interface Props {
  mensagem: string;
  aoTentarDeNovo?: () => void;
}

/** Caixa de erro com botao opcional para repetir a acao. */
export function MensagemErro({ mensagem, aoTentarDeNovo }: Props) {
  return (
    <View style={estilos.caixa} accessibilityRole="alert">
      <Text style={estilos.texto}>{mensagem}</Text>
      {aoTentarDeNovo ? <Botao titulo="Tentar novamente" variante="secundario" aoPressionar={aoTentarDeNovo} /> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: { gap: espaco.md, padding: espaco.lg, borderRadius: raio.md, backgroundColor: cores.perigoSuave },
  texto: { fontSize: 15, color: cores.perigo },
});