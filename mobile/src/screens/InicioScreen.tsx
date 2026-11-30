import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Carregando, Cartao, EstadoVazio, MensagemErro, StatusBadge, Tela } from '../components';
import { useConsulta } from '../hooks/useConsulta';
import type { PropsAba } from '../navigation/tipos';
import { listarProximosAgendamentos, resumoStatusAgendamentos } from '../services/agendamentos';
import { formatarData, formatarMoeda } from '../services/formatar';
import { resumoFinanceiro } from '../services/pagamentos';
import { cores, espaco, raio } from '../theme/cores';
import type { Agendamento, ResumoStatus, StatusAgendamento } from '../types/agendamento';
import type { ResumoFinanceiro } from '../types/pagamento';

interface DadosInicio {
  financeiro: ResumoFinanceiro;
  contagemStatus: ResumoStatus[];
  agendamentos: Agendamento[];
}

const LINHAS_STATUS: [StatusAgendamento, StatusAgendamento][] = [
  ['AGENDADO', 'CONFIRMADO'],
  ['CONCLUIDO', 'CANCELADO'],
];

/** Monta a data local no formato AAAA-MM-DD sem passar por UTC (toISOString). */
function dataLocalHoje(): string {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

/** Horario local agora, no mesmo formato de inicio/fim ("2026-11-27T14:00:00"). */
function agoraLocal(): string {
  const agora = new Date();
  const hora = String(agora.getHours()).padStart(2, '0');
  const minuto = String(agora.getMinutes()).padStart(2, '0');
  const segundo = String(agora.getSeconds()).padStart(2, '0');
  return `${dataLocalHoje()}T${hora}:${minuto}:${segundo}`;
}

/** Extrai "HH:mm" de um texto no formato "2026-11-27T14:00:00". */
function formatarHorario(iso: string): string {
  if (!iso || iso.length < 16) return '';
  return iso.slice(11, 16);
}

function totalDoStatus(lista: ResumoStatus[], status: StatusAgendamento): number {
  return lista.find((item) => item.status === status)?.total ?? 0;
}

export function InicioScreen(_props: PropsAba<'Inicio'>) {
  const hoje = dataLocalHoje();

  const { dados, erro, carregando, atualizando, recarregar, atualizar } = useConsulta<DadosInicio>(
    async () => {
      const [financeiro, contagemStatus, paginaAgendamentos] = await Promise.all([
        resumoFinanceiro(hoje, hoje),
        resumoStatusAgendamentos(hoje, hoje),
        listarProximosAgendamentos(hoje),
      ]);

      const agora = agoraLocal();
    const proximos = paginaAgendamentos.conteudo
      .filter((item) => item.status !== 'CANCELADO' && item.fim > agora)
      .slice(0, 5);

    return {
      financeiro,
      contagemStatus,
      agendamentos: proximos,
    };
    },
    [hoje],
  );

  const totalDia = dados
    ? LINHAS_STATUS.flat().reduce((soma, status) => soma + totalDoStatus(dados.contagemStatus, status), 0)
    : 0;

  return (
    <Tela rolavel>
      <View style={estilos.cabecalho}>
        <View style={estilos.cabecalhoTextos}>
          <Text style={estilos.titulo}>Resumo de hoje</Text>
          <Text style={estilos.subtitulo}>{formatarData(hoje)}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Atualizar resumo"
          disabled={carregando || atualizando}
          onPress={atualizar}
          style={({ pressed }) => [
            estilos.botaoAtualizar,
            pressed && estilos.botaoAtualizarPressionado,
            (carregando || atualizando) && estilos.desabilitado,
          ]}
        >
          <Ionicons name="refresh" size={16} color={cores.marca} />
          <Text style={estilos.textoAtualizar}>{atualizando ? 'Atualizando...' : 'Atualizar'}</Text>
        </Pressable>
      </View>

      {carregando ? (
        <Carregando texto="Carregando resumo do dia..." />
      ) : erro && !dados ? (
        <MensagemErro mensagem={erro} aoTentarDeNovo={recarregar} />
      ) : dados ? (
        <>
          {erro ? <MensagemErro mensagem={erro} aoTentarDeNovo={recarregar} /> : null}

          <View style={estilos.secao}>
            <View style={estilos.cabecalhoSecao}>
              <Text style={estilos.tituloSecao}>Agendamentos do dia</Text>
              <Text style={estilos.detalheSecao}>
                {totalDia} {totalDia === 1 ? 'agendamento' : 'agendamentos'}
              </Text>
            </View>

            <View style={estilos.grade}>
              {LINHAS_STATUS.map((linha, indice) => (
                <View key={indice} style={estilos.linhaGrade}>
                  {linha.map((status) => (
                    <View key={status} style={estilos.celulaGrade}>
                      <Cartao>
                        <StatusBadge status={status} />
                        <Text style={estilos.valorStatus}>{totalDoStatus(dados.contagemStatus, status)}</Text>
                      </Cartao>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          </View>

          <View style={estilos.secao}>
            <Text style={estilos.tituloSecao}>Financeiro</Text>

            <View style={estilos.grade}>
              <View style={estilos.linhaGrade}>
                <View style={estilos.celulaGrade}>
                  <Cartao>
                    <Text style={estilos.rotuloMetrica}>Total recebido</Text>
                    <Text style={estilos.valorMetrica}>{formatarMoeda(dados.financeiro.totalRecebido)}</Text>
                    <Text style={estilos.legendaMetrica}>
                      {dados.financeiro.quantidadePagamentos}{' '}
                      {dados.financeiro.quantidadePagamentos === 1 ? 'pagamento hoje' : 'pagamentos hoje'}
                    </Text>
                  </Cartao>
                </View>

                <View style={estilos.celulaGrade}>
                  <Cartao>
                    <Text style={estilos.rotuloMetrica}>Saldo do dia</Text>
                    <Text
                      style={[
                        estilos.valorMetrica,
                        dados.financeiro.saldo < 0 ? estilos.valorPerigo : estilos.valorDestaque,
                      ]}
                    >
                      {formatarMoeda(dados.financeiro.saldo)}
                    </Text>
                    <Text style={estilos.legendaMetrica}>
                      Estornado: {formatarMoeda(dados.financeiro.totalEstornado)}
                    </Text>
                  </Cartao>
                </View>
              </View>

              <View style={estilos.linhaGrade}>
                <View style={estilos.celulaGrade}>
                  <Cartao>
                    <Text style={estilos.rotuloMetrica}>Pendentes (geral)</Text>
                    <Text style={estilos.valorMetrica}>{formatarMoeda(dados.financeiro.pendentesValor)}</Text>
                    <Text style={estilos.legendaMetrica}>
                      {dados.financeiro.pendentesQuantidade} em aberto no sistema
                    </Text>
                  </Cartao>
                </View>

                <View style={estilos.celulaGrade}>
                  <Cartao>
                    <Text style={estilos.rotuloMetrica}>Ticket médio</Text>
                    <Text style={estilos.valorMetrica}>{formatarMoeda(dados.financeiro.ticketMedio)}</Text>
                    <Text style={estilos.legendaMetrica}>Média por pagamento hoje</Text>
                  </Cartao>
                </View>
              </View>
            </View>
          </View>

          <View style={estilos.secao}>
            <Text style={estilos.tituloSecao}>Próximos agendamentos de hoje</Text>

            {dados.agendamentos.length === 0 ? (
              <EstadoVazio
                titulo="Nenhum agendamento para hoje"
                descricao="Quando houver atendimentos marcados para hoje, eles aparecerão aqui."
              />
            ) : (
              <View style={estilos.lista}>
                {dados.agendamentos.map((item) => (
                  <Cartao key={item.id}>
                    <View style={estilos.topoAgendamento}>
                      <View style={estilos.horarioLinha}>
                        <Ionicons name="time-outline" size={16} color={cores.marca} />
                        <Text style={estilos.horarioTexto}>
                          {formatarHorario(item.inicio)} – {formatarHorario(item.fim)}
                        </Text>
                      </View>
                      <StatusBadge status={item.status} />
                    </View>

                    <Text style={estilos.servicoNome}>{item.servicoNome}</Text>

                    <View style={estilos.detalheLinha}>
                      <Ionicons name="person-outline" size={14} color={cores.textoSuave} />
                      <Text style={estilos.detalheTexto}>{item.clienteNome}</Text>
                    </View>

                    <View style={estilos.detalheLinha}>
                      <Ionicons name="briefcase-outline" size={14} color={cores.textoSuave} />
                      <Text style={estilos.detalheTexto}>{item.profissionalNome}</Text>
                    </View>
                  </Cartao>
                ))}
              </View>
            )}
          </View>
        </>
      ) : null}
    </Tela>
  );
}

const estilos = StyleSheet.create({
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: espaco.md,
  },
  cabecalhoTextos: {
    flex: 1,
    gap: espaco.xs,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    color: cores.texto,
  },
  subtitulo: {
    fontSize: 14,
    color: cores.textoSuave,
  },
  botaoAtualizar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.xs,
    paddingHorizontal: espaco.md,
    paddingVertical: espaco.sm,
    borderRadius: raio.sm,
    borderWidth: 1,
    borderColor: cores.linha,
    backgroundColor: cores.superficie,
  },
  botaoAtualizarPressionado: {
    backgroundColor: cores.marcaSuave,
  },
  desabilitado: {
    opacity: 0.6,
  },
  textoAtualizar: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.marca,
  },
  secao: {
    gap: espaco.sm,
  },
  cabecalhoSecao: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: espaco.sm,
  },
  tituloSecao: {
    fontSize: 17,
    fontWeight: '700',
    color: cores.texto,
  },
  detalheSecao: {
    fontSize: 13,
    color: cores.textoSuave,
  },
  grade: {
    gap: espaco.md,
  },
  linhaGrade: {
    flexDirection: 'row',
    gap: espaco.md,
  },
  celulaGrade: {
    flex: 1,
  },
  valorStatus: {
    fontSize: 26,
    fontWeight: '700',
    color: cores.texto,
    marginTop: espaco.xs,
  },
  rotuloMetrica: {
    fontSize: 13,
    fontWeight: '600',
    color: cores.textoSuave,
  },
  valorMetrica: {
    fontSize: 18,
    fontWeight: '700',
    color: cores.texto,
  },
  valorDestaque: {
    color: cores.destaque,
  },
  valorPerigo: {
    color: cores.perigo,
  },
  legendaMetrica: {
    fontSize: 12,
    color: cores.textoSuave,
  },
  lista: {
    gap: espaco.md,
  },
  topoAgendamento: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: espaco.sm,
    marginBottom: espaco.xs,
  },
  horarioLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.xs,
  },
  horarioTexto: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.marca,
  },
  servicoNome: {
    fontSize: 16,
    fontWeight: '600',
    color: cores.texto,
    marginBottom: espaco.xs,
  },
  detalheLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.xs,
  },
  detalheTexto: {
    fontSize: 14,
    color: cores.textoSuave,
    flexShrink: 1,
  },
});