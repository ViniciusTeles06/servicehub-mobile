import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { cores, espaco, raio } from '../theme/cores';

type Variante = 'primario' | 'secundario' | 'perigo';

interface Props {
  titulo: string;
  aoPressionar: () => void;
  variante?: Variante;
  carregando?: boolean;
  desabilitado?: boolean;
}

export function Botao({ titulo, aoPressionar, variante = 'primario', carregando = false, desabilitado = false }: Props) {
  const inativo = desabilitado || carregando;
  const corTexto = variante === 'secundario' ? cores.marca : '#FFFFFF';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inativo, busy: carregando }}
      onPress={aoPressionar}
      disabled={inativo}
      style={({ pressed }) => [
        estilos.base,
        estilos[variante],
        inativo && estilos.inativo,
        pressed && !inativo && estilos.pressionado,
      ]}
    >
      {carregando ? <ActivityIndicator color={corTexto} /> : <Text style={[estilos.texto, { color: corTexto }]}>{titulo}</Text>}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: espaco.lg,
    borderRadius: raio.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primario: { backgroundColor: cores.marca },
  secundario: { backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.marca },
  perigo: { backgroundColor: cores.perigo },
  inativo: { opacity: 0.5 },
  pressionado: { opacity: 0.85 },
  texto: { fontSize: 16, fontWeight: '600' },
});