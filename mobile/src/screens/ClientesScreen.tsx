import { Botao, Tela } from '../components';
import type { PropsAba } from '../navigation/tipos';
import { EmConstrucao } from './EmConstrucao';

// Parte 5: lista de clientes com busca por nome (listarClientes({ nome }) -> GET /api/clientes?nome=).
export function ClientesScreen({ navigation }: PropsAba<'Clientes'>) {
  return (
    <Tela>
      <EmConstrucao parte="Parte 5 — Clientes" descricao="Lista com busca. Tocar num cliente abre a edição." />
      <Botao titulo="Novo cliente" aoPressionar={() => navigation.navigate('ClienteForm')} />
    </Tela>
  );
}