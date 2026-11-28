import { useCallback, useEffect, useRef, useState } from 'react';

import { mensagemDeErro } from '../services/api';

interface Estado<T> {
  dados: T | undefined;
  erro: string | undefined;
  /** Primeira carga (mostre <Carregando />). */
  carregando: boolean;
  /** Recarga puxando a lista para baixo (use no refreshing da FlatList). */
  atualizando: boolean;
}

/**
 * Busca dados da API cuidando de carregando, erro e recarga.
 *
 * Exemplo:
 *   const { dados, erro, carregando, recarregar } = useConsulta(
 *     () => listarClientes({ busca }),
 *     [busca],
 *   );
 *
 * @param buscar     funcao que chama a API
 * @param dependencias quando algum valor mudar, busca de novo (como no useEffect)
 */
export function useConsulta<T>(buscar: () => Promise<T>, dependencias: unknown[] = []) {
  const [estado, setEstado] = useState<Estado<T>>({
    dados: undefined,
    erro: undefined,
    carregando: true,
    atualizando: false,
  });

  // Evita que uma resposta antiga sobrescreva uma mais nova
  const ultimaBusca = useRef(0);
  const buscarRef = useRef(buscar);
  buscarRef.current = buscar;

  const executar = useCallback(async (modo: 'carregando' | 'atualizando') => {
    const id = ++ultimaBusca.current;
    setEstado((atual) => ({ ...atual, erro: undefined, [modo]: true }));
    try {
      const dados = await buscarRef.current();
      if (id === ultimaBusca.current) {
        setEstado({ dados, erro: undefined, carregando: false, atualizando: false });
      }
    } catch (erro) {
      if (id === ultimaBusca.current) {
        setEstado((atual) => ({ ...atual, erro: mensagemDeErro(erro), carregando: false, atualizando: false }));
      }
    }
  }, []);

  useEffect(() => {
    void executar('carregando');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencias);

  return {
    ...estado,
    /** Busca de novo mostrando o carregando (ex.: botao "Tentar novamente"). */
    recarregar: useCallback(() => executar('carregando'), [executar]),
    /** Busca de novo sem esconder a lista (ex.: puxar para atualizar). */
    atualizar: useCallback(() => executar('atualizando'), [executar]),
  };
}