import { Tela } from '../components';
import type { PropsAba } from '../navigation/tipos';
import { EmConstrucao } from './EmConstrucao';

// Parte 6: perfil do usuario, login e sair.
export function PerfilScreen(_props: PropsAba<'Perfil'>) {
  return (
    <Tela rolavel>
      <EmConstrucao parte="Parte 6 — Perfil" descricao="Dados do usuário, login e sair." />
    </Tela>
  );
}