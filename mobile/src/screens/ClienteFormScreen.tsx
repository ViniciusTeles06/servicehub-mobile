import { Tela } from '../components';
import type { PropsPilha } from '../navigation/tipos';
import { EmConstrucao } from './EmConstrucao';

// Parte 5: formulario de cliente. O CEP preenche o endereco (GET /api/cep/{cep}, ViaCEP).
export function ClienteFormScreen({ route }: PropsPilha<'ClienteForm'>) {
  const clienteId = route.params?.clienteId;
  return (
    <Tela rolavel>
      <EmConstrucao
        parte="Parte 5 — Formulário de cliente"
        descricao={clienteId ? `Editando o cliente #${clienteId}` : 'Cadastro de novo cliente'}
      />
    </Tela>
  );
}