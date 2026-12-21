// Dados mockados dos 8 gráficos do Dashboard do Gestor (fase 6.2). Todos derivam do filtro (fatorFiltro e setores marcados) de forma
// determinística, para os gráficos mudarem ao filtrar sem backend. A separação SENAI × SESI entra na fase 6.3.
import { fatorFiltro, setoresDashboard, type FiltroDashboard, type Tendencia } from './dashboard'

/** Setores do Dashboard (a Supervisão não entra nos gráficos). */
export type SetorAtendimento = 'Financeiro' | 'Pedagógico' | 'Secretaria'
export const coresSetor: Record<SetorAtendimento, string> = { Financeiro: '#C13FB6', Pedagógico: '#FF7448', Secretaria: '#2FB04A' }
const setoresDoFiltro = (f: FiltroDashboard): SetorAtendimento[] => (f.setores.length ? (setoresDashboard as SetorAtendimento[]).filter((s) => f.setores.includes(s)) : (setoresDashboard as SetorAtendimento[]))
const escala = (f: FiltroDashboard) => Math.max(0.3, Math.min(fatorFiltro(f), 1.3))

/** 1. Evolução dos Tickets (seg a dom): aberto, fechado e resolvido pela IA. */
const diasSemana = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom']
const baseEvolucao = { aberto: [61, 42, 100, 74, 84, 26, 70], fechado: [15, 27, 78, 81, 86, 17, 22], ia: [20, 10, 53, 38, 65, 25, 95] }
export const seriesEvolucao = [
  { chave: 'aberto', rotulo: 'aberto', cor: '#1932D4' },
  { chave: 'fechado', rotulo: 'fechado', cor: '#D4263E' },
  { chave: 'ia', rotulo: 'resolvido pela IA', cor: '#7B4FE0' },
] as const
export function evolucaoTickets(f: FiltroDashboard) {
  const k = escala(f)
  return diasSemana.map((dia, i) => ({ dia, aberto: Math.round(baseEvolucao.aberto[i] * k), fechado: Math.round(baseEvolucao.fechado[i] * k), ia: Math.round(baseEvolucao.ia[i] * k) }))
}

/** 2. Tickets por Setor (donut com o total no centro). */
const baseSetor: Record<SetorAtendimento, number> = { Financeiro: 90, Pedagógico: 130, Secretaria: 94 }
export function ticketsPorSetor(f: FiltroDashboard) {
  const k = escala(f)
  const itens = setoresDoFiltro(f).map((s) => ({ nome: s, valor: Math.max(1, Math.round(baseSetor[s] * k)), cor: coresSetor[s] }))
  const total = itens.reduce((t, i) => t + i.valor, 0)
  return { total, itens: itens.map((i) => ({ ...i, percentual: (i.valor / total) * 100 })) }
}

/** 3. Resolução: EducaIA vs Operador (donut com o total no centro). */
export function resolucaoEducaia(f: FiltroDashboard) {
  const total = Math.max(2, Math.round(250 * fatorFiltro(f)))
  const educaia = Math.round(total * 0.5251)
  return { total, itens: [
    { nome: 'EducaIA', valor: educaia, percentual: 52.51, cor: '#1232C8' },
    { nome: 'Operador', valor: total - educaia, percentual: 47.49, cor: '#E5116D' },
  ] }
}

/** 4. Tempo Médio de Resolução (min) por setor: 1ª resposta do operador e resolução total. */
const baseTempo: Record<SetorAtendimento, [number, number]> = { Financeiro: [5, 30], Pedagógico: [10, 35], Secretaria: [2, 20] }
export const seriesTempo = [
  { chave: 'primeira', rotulo: '1º Resposta do Operador', cor: '#A9B3FA' },
  { chave: 'total', rotulo: 'Resolução Total', cor: '#3F51D9' },
] as const
export function tempoMedioResolucao(f: FiltroDashboard) {
  const k = 1 / Math.max(0.6, Math.min(escala(f), 1.2)) // mais volume, resposta um pouco mais lenta
  return setoresDoFiltro(f).map((s) => ({ setor: s, primeira: Math.round(baseTempo[s][0] * (k > 1 ? 1 : 1 + (1 - k))), total: Math.min(40, Math.round(baseTempo[s][1] * (k > 1 ? 1 : 1 + (1 - k) / 2))) }))
}

/** 5. Top Assuntos (ranking de 1 a 6 com barra de percentual). */
const baseAssuntos = [['Boletos', 62], ['Declaração de matrícula', 51], ['Histórico escolar', 44], ['Justificativa de falta', 37], ['Segunda via de contrato', 28], ['Renegociação de dívida', 19]] as const
export const topAssuntos = (f: FiltroDashboard) => {
  const ajuste = f.setores.length === 1 ? 0.8 : 1
  return baseAssuntos.map(([assunto, pct], i) => ({ posicao: i + 1, assunto, percentual: Math.max(5, Math.round(pct * ajuste)) }))
}

/** 6. Detalhamento por Setor (accordion). */
export type LinhaDetalhe = { assunto: string; volume: number; tendencia: Tendencia; variacao: string }
const baseDetalhe: Record<SetorAtendimento, [string, number, Tendencia, string][]> = {
  Financeiro: [['Boletos', 58, 'alta', '12%'], ['Renegociação de dívida', 31, 'estavel', '0%'], ['Segunda via de contrato', 22, 'baixa', '5%']],
  Pedagógico: [['Justificativa de falta', 47, 'alta', '9%'], ['Histórico escolar', 38, 'baixa', '4%'], ['Revisão de nota', 26, 'estavel', '0%']],
  Secretaria: [['Declaração de matrícula', 52, 'alta', '15%'], ['Trancamento de curso', 24, 'estavel', '0%'], ['Transferência de unidade', 17, 'baixa', '7%']],
}
export const detalhamentoPorSetor = (f: FiltroDashboard) => {
  const k = escala(f)
  return setoresDoFiltro(f).map((setor) => ({ setor, linhas: baseDetalhe[setor].map(([assunto, v, tendencia, variacao]): LinhaDetalhe => ({ assunto, volume: Math.max(1, Math.round(v * k)), tendencia, variacao })) }))
}

/** 7. Atendimentos Encerrados em Setor por Operadores (barras empilhadas por setor). */
const operadores = ['Leandro G.', 'André M.', 'Felipa S.', 'Eleonora D.']
const baseEncerrados: Record<SetorAtendimento, number[]> = { Financeiro: [90, 33, 54, 38], Pedagógico: [56, 64, 53, 24], Secretaria: [35, 15, 51, 86] }
export const encerradosPorOperador = (f: FiltroDashboard) => {
  const k = escala(f)
  const setores = setoresDoFiltro(f)
  return operadores.map((operador, i) => ({ operador, ...Object.fromEntries(setores.map((s) => [s, Math.max(1, Math.round(baseEncerrados[s][i] * k))])) }) as { operador: string } & Partial<Record<SetorAtendimento, number>>)
}
export const setoresVisiveis = setoresDoFiltro

/** 8. Assuntos Mais Atendidos por Operadores (barras agrupadas). */
export const coresOperador = ['#F2B84B', '#DD8244', '#A12C6B', '#F25A5F']
export const nomesOperadores = operadores
const baseAtendidos = [['Boleto', [78, 90, 45, 10]], ['Justificativa de falta', [22, 53, 14, 23]], ['Declaração', [13, 52, 76, 45]], ['Histórico', [32, 60, 83, 65]]] as const
export const assuntosAtendidosPorOperador = (f: FiltroDashboard) => {
  const k = escala(f)
  return baseAtendidos.map(([assunto, valores]) => ({ assunto, ...Object.fromEntries(operadores.map((o, i) => [o, Math.max(1, Math.round(valores[i] * Math.min(k, 1.2)))])) }) as { assunto: string } & Record<string, number | string>)
}
