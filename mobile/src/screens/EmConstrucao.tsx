import { StyleSheet, Text } from 'react-native';

import { Cartao } from '../components';
import { cores } from '../theme/cores';

interface Props {
  parte: string;
  descricao: string;
}

/** Aviso temporario enquanto a tela nao e feita. Apague quando implementar a sua. */
export function EmConstrucao({ parte, descricao }: Props) {
  return (
    <Cartao>
      <Text style={estilos.parte}>{parte}</Text>
      <Text style={estilos.descricao}>{descricao}</Text>
    </Cartao>
  );
}

const estilos = StyleSheet.create({
  parte: { fontSize: 13, fontWeight: '600', color: cores.marca },
  descricao: { fontSize: 15, color: cores.texto },
});