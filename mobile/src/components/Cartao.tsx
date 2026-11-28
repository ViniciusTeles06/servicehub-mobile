import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { cores, espaco, raio } from '../theme/cores';

interface Props {
  children: ReactNode;
  /** Se informado, o cartao vira clicavel. */
  aoPressionar?: () => void;
}

/** Caixa branca com borda, usada nos itens de lista e nos resumos. */
export function Cartao({ children, aoPressionar }: Props) {
  if (!aoPressionar) {
    return <View style={estilos.cartao}>{children}</View>;
  }
  return (
    <Pressable
      accessibilityRole="button"
      onPress={aoPressionar}
      style={({ pressed }) => [estilos.cartao, pressed && estilos.pressionado]}
    >
      {children}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    padding: espaco.lg,
    gap: espaco.xs,
    borderRadius: raio.lg,
    borderWidth: 1,
    borderColor: cores.linha,
    backgroundColor: cores.superficie,
  },
  pressionado: { backgroundColor: cores.marcaSuave },
});