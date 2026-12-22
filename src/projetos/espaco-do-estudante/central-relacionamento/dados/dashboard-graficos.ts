// Dados dos 8 gráficos e dos 4 indicadores do Dashboard do Gestor, agregados da base de tickets mockada (dashboard-base.ts) com o filtro:
// Unidade, Período (também define as faixas do eixo da Evolução e o período anterior da tendência), Setores e Entidade.
// SENAI × SESI: com Entidade = Todas (`comparando`) as séries principais são do SENAI e as cópias (chave + 'Sesi') são do SESI; com uma
// entidade só, as séries principais são dela.
import {
  assuntosDash, faixasDoIntervalo, horaAgora, filtrarTickets, intervaloAnterior, intervaloDoFiltro, operadoresDash, type EntidadeDash, type SetorDash, type TicketDash,
} from './dashboard-base'
import { rotuloPeriodo, setoresDashboard, type FiltroDashboard, type Indicador, type Tendencia } from './dashboard'

/** Setores do Dashboard (a Supervisão não entra nos gráficos). */
export type SetorAtendimento = SetorDash
export const coresSetor: Record<SetorAtendimento, string> = { Financeiro: '#C13FB6', Pedagógico: '#FF7448', Secretaria: '#2FB04A' }
const setoresDoFiltro = (f: FiltroDashboard): SetorAtendimento[] => (setoresDashboard as SetorAtendimento[]).filter((s) => f.setores.length === 0 || f.setores.includes(s))
export const setoresVisiveis = setoresDoFiltro

/** Comparação SENAI × SESI: só quando a Entidade do filtro é "Todas". */
export const comparando = (f: FiltroDashboard) => f.entidade === 'todas'
/** Entidade das séries principais: SENAI quando compara, senão a escolhida. */
const principal = (f: FiltroDashboard): EntidadeDash => (f.entidade === 'SESI' ? 'SESI' : 'SENAI')

// Cache de uma entrada: os 12 blocos do Dashboard pedem os mesmos recortes para o mesmo filtro.
let chaveCache = ''
let cache: { todos: TicketDash[]; anterior: TicketDash[] } | null = null
function recorte(f: FiltroDashboard) {
  const chave = JSON.stringify(f)
  if (chave !== chaveCache || !cache) {
    const i = intervaloDoFiltro(f)
    cache = { todos: filtrarTickets(f, i), anterior: filtrarTickets(f, intervaloAnterior(i)) }
    chaveCache = chave
  }
  return cache
}
const resolvido = (t: TicketDash) => t.desfecho === 'ia' || t.desfecho === 'operador'
const media = (v: number[]) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0)
const contar = <T>(l: T[], p: (x: T) => boolean) => l.reduce((n, x) => n + (p(x) ? 1 : 0), 0)
function tendencia(atual: number, anterior: number): { tendencia: Tendencia; variacao: string } {
  if (anterior === 0) return atual === 0 ? { tendencia: 'estavel', variacao: '0%' } : { tendencia: 'alta', variacao: '100%' }
  const v = ((atual - anterior) / anterior) * 100
  if (Math.abs(v) < 1) return { tendencia: 'estavel', variacao: '0%' }
  return { tendencia: v > 0 ? 'alta' : 'baixa', variacao: `${Math.round(Math.abs(v))}%` }
}

/** Os 4 cartões do topo: Tickets Resolvidos, Tempo Médio (1ª resposta), Atendimentos Em fila (agora) e Satisfação Média (CSAT). */
export function indicadores(f: FiltroDashboard): Indicador[] {
  const { todos, anterior } = recorte(f)
  const periodo = rotuloPeriodo(f)
  const res = contar(todos, resolvido), resAnt = contar(anterior, resolvido)
  const tempo = media(todos.filter(resolvido).map((t) => t.primeira)), tempoAnt = media(anterior.filter(resolvido).map((t) => t.primeira))
  const seg = Math.round(tempo * 60)
  const semFiltroPeriodo = filtrarTickets(f)
  const fila = contar(semFiltroPeriodo, (t) => t.d === 0 && t.desfecho === 'fila')
  // Fila de ontem no mesmo horário, com as mesmas chances da fila de hoje (dashboard-base: 40% das 4 últimas horas e 8% das anteriores).
  const ontem = semFiltroPeriodo.filter((t) => t.d === 1 && t.a + 24 <= horaAgora)
  const filaOntem = Math.round(contar(ontem, (t) => t.a + 24 >= horaAgora - 4) * 0.4 + contar(ontem, (t) => t.a + 24 < horaAgora - 4) * 0.08)
  const avaliados = todos.filter((t) => t.satisfeito !== undefined), avaliadosAnt = anterior.filter((t) => t.satisfeito !== undefined)
  const csat = avaliados.length ? Math.round((contar(avaliados, (t) => !!t.satisfeito) / avaliados.length) * 100) : 0
  const csatAnt = avaliadosAnt.length ? Math.round((contar(avaliadosAnt, (t) => !!t.satisfeito) / avaliadosAnt.length) * 100) : 0
  const tRes = tendencia(res, resAnt), tTempo = tendencia(tempo, tempoAnt), tFila = tendencia(fila, filaOntem), tCsat = tendencia(csat, csatAnt)
  return [
    { id: 'resolvidos', titulo: 'Atendimentos Resolvidos', apoio: periodo, valor: String(res), ...tRes, boa: tRes.tendencia !== 'baixa' },
    { id: 'tempo', titulo: 'Tempo Médio', apoio: `1ª resposta · ${periodo}`, valor: `${String(Math.floor(seg / 60)).padStart(2, '0')}:${String(seg % 60).padStart(2, '0')}`, unidade: 'min', ...tTempo, boa: tTempo.tendencia !== 'alta' },
    { id: 'fila', titulo: 'Atendimentos Em fila', apoio: 'Atendimentos aguardando atendimento hoje', valor: String(fila), ...tFila, boa: tFila.tendencia !== 'alta' },
    { id: 'csat', titulo: 'Satisfação Média', apoio: `CSAT · ${periodo}`, valor: `${csat}%`, ...tCsat, boa: tCsat.tendencia !== 'baixa' },
  ]
}

/** 1. Evolução dos Tickets: abertos, fechados pelo operador e resolvidos pela IA em cada faixa do período (cópia SESI quando compara). */
export const seriesEvolucao = [
  { chave: 'aberto', rotulo: 'aberto', cor: '#1932D4' },
  { chave: 'fechado', rotulo: 'fechado', cor: '#D4263E' },
  { chave: 'ia', rotulo: 'resolvido pela IA', cor: '#7B4FE0' },
] as const
export function evolucaoTickets(f: FiltroDashboard) {
  const { todos } = recorte(f)
  const p = principal(f)
  const cmp = comparando(f)
  return faixasDoIntervalo(intervaloDoFiltro(f)).map((fx) => {
    const da = todos.filter((t) => t.a >= fx.inicio && t.a < fx.fim)
    const serie = (e: EntidadeDash) => { const l = da.filter((t) => t.entidade === e); return { aberto: l.length, fechado: contar(l, (t) => t.desfecho === 'operador'), ia: contar(l, (t) => t.desfecho === 'ia') } }
    const s = serie(p)
    const sesi = cmp ? serie('SESI') : undefined
    return { dia: fx.rotulo, ...s, ...(sesi ? { abertoSesi: sesi.aberto, fechadoSesi: sesi.fechado, iaSesi: sesi.ia } : {}) }
  })
}

/** Item de donut: `valor` define o ângulo; `senai` e `sesi` (só comparando) são as contagens de cada entidade. */
export type ItemDonut = { nome: string; valor: number; percentual: number; cor: string; senai?: number; sesi?: number }
const comPercentual = (itens: Omit<ItemDonut, 'percentual'>[]) => {
  const total = itens.reduce((t, i) => t + i.valor, 0)
  return { total, itens: itens.map((i) => ({ ...i, percentual: total ? (i.valor / total) * 100 : 0 })) }
}

/** 2. Tickets por Setor (donut com o total no centro). */
export function ticketsPorSetor(f: FiltroDashboard) {
  const { todos } = recorte(f)
  const cmp = comparando(f)
  return comPercentual(setoresDoFiltro(f).map((s) => {
    const l = todos.filter((t) => t.setor === s)
    return { nome: s, valor: l.length, cor: coresSetor[s], ...(cmp ? { senai: contar(l, (t) => t.entidade === 'SENAI'), sesi: contar(l, (t) => t.entidade === 'SESI') } : {}) }
  }))
}

/** 3. Resolução: EducaIA vs Operador, entre os tickets resolvidos (donut com o total no centro). */
export function resolucaoEducaia(f: FiltroDashboard) {
  const l = recorte(f).todos.filter(resolvido)
  const cmp = comparando(f)
  const item = (nome: string, desfecho: 'ia' | 'operador', cor: string) => {
    const d = l.filter((t) => t.desfecho === desfecho)
    return { nome, valor: d.length, cor, ...(cmp ? { senai: contar(d, (t) => t.entidade === 'SENAI'), sesi: contar(d, (t) => t.entidade === 'SESI') } : {}) }
  }
  return comPercentual([item('EducaIA', 'ia', '#1232C8'), item('Operador', 'operador', '#E5116D')])
}

/** 4. Tempo Médio de Resolução (min) por setor: 1ª resposta do operador e resolução total, dos tickets resolvidos pelo operador. */
export const seriesTempo = [
  { chave: 'primeira', rotulo: '1º Resposta do Operador', cor: '#A9B3FA' },
  { chave: 'total', rotulo: 'Resolução Total', cor: '#3F51D9' },
] as const
export function tempoMedioResolucao(f: FiltroDashboard) {
  const l = recorte(f).todos.filter((t) => t.desfecho === 'operador')
  const p = principal(f)
  return setoresDoFiltro(f).map((s) => {
    const de = (e: EntidadeDash) => l.filter((t) => t.setor === s && t.entidade === e)
    const a = de(p), b = de('SESI')
    return { setor: s, primeira: Math.round(media(a.map((t) => t.primeira))), total: Math.round(media(a.map((t) => t.total))), primeiraSesi: Math.round(media(b.map((t) => t.primeira))), totalSesi: Math.round(media(b.map((t) => t.total))) }
  })
}

/** 5. Top Assuntos: os 6 assuntos com mais tickets; percentual sobre o total do recorte (comparando, o de cada entidade). */
export function topAssuntos(f: FiltroDashboard) {
  const { todos } = recorte(f)
  const p = principal(f)
  const totalP = contar(todos, (t) => t.entidade === p) || 1
  const totalSesi = contar(todos, (t) => t.entidade === 'SESI') || 1
  const assuntos = setoresDoFiltro(f).flatMap((s) => assuntosDash[s].map(([a]) => a))
  return assuntos.map((assunto) => ({ assunto, total: contar(todos, (t) => t.assunto === assunto), senai: contar(todos, (t) => t.assunto === assunto && t.entidade === p), sesi: contar(todos, (t) => t.assunto === assunto && t.entidade === 'SESI') }))
    .sort((a, b) => b.total - a.total).slice(0, 6)
    .map((a, i) => ({ posicao: i + 1, assunto: a.assunto, percentual: Math.round((a.senai / totalP) * 100), percentualSesi: Math.round((a.sesi / totalSesi) * 100) }))
}

/** 6. Detalhamento por Setor: os 3 assuntos com mais tickets de cada setor e a tendência em relação ao período anterior. */
export type LinhaDetalhe = { assunto: string; volume: number; volumeSenai: number; volumeSesi: number; tendencia: Tendencia; variacao: string }
export function detalhamentoPorSetor(f: FiltroDashboard) {
  const { todos, anterior } = recorte(f)
  return setoresDoFiltro(f).map((setor) => ({ setor, linhas: assuntosDash[setor].map(([assunto]): LinhaDetalhe => {
    const l = todos.filter((t) => t.assunto === assunto)
    return { assunto, volume: l.length, volumeSenai: contar(l, (t) => t.entidade === 'SENAI'), volumeSesi: contar(l, (t) => t.entidade === 'SESI'), ...tendencia(l.length, contar(anterior, (t) => t.assunto === assunto)) }
  }).sort((a, b) => b.volume - a.volume) }))
}

/** 7. Atendimentos Encerrados em Setor por Operadores: tickets resolvidos por cada operador, por setor (cópia SESI = setor + 'Sesi'). */
export function encerradosPorOperador(f: FiltroDashboard) {
  const l = recorte(f).todos.filter((t) => t.desfecho === 'operador')
  const p = principal(f)
  const cmp = comparando(f)
  const setores = setoresDoFiltro(f)
  return operadoresDash.slice(0, cmp ? 6 : 4).map((operador) => {
    const linha: Record<string, number | string> = { operador }
    setores.forEach((s) => {
      linha[s] = contar(l, (t) => t.operador === operador && t.setor === s && t.entidade === p)
      if (cmp) linha[`${s}Sesi`] = contar(l, (t) => t.operador === operador && t.setor === s && t.entidade === 'SESI')
    })
    return linha
  })
}

/** 8. Assuntos Mais Atendidos por Operadores: os 4 assuntos mais atendidos pelos operadores e quantos cada um atendeu (cópia SESI = nome + 'Sesi'). */
export const coresOperador = ['#F2B84B', '#DD8244', '#A12C6B', '#F25A5F']
export const nomesOperadores = operadoresDash.slice(0, 4)
export function assuntosAtendidosPorOperador(f: FiltroDashboard) {
  const l = recorte(f).todos.filter((t) => t.desfecho === 'operador' && t.operador && nomesOperadores.includes(t.operador))
  const p = principal(f)
  const assuntos = [...new Set(l.map((t) => t.assunto))].map((a) => ({ a, n: contar(l, (t) => t.assunto === a) })).sort((x, y) => y.n - x.n).slice(0, 4).map((x) => x.a)
  return assuntos.map((assunto) => {
    const linha: Record<string, number | string> = { assunto }
    nomesOperadores.forEach((o) => {
      linha[o] = contar(l, (t) => t.assunto === assunto && t.operador === o && t.entidade === p)
      linha[`${o}Sesi`] = contar(l, (t) => t.assunto === assunto && t.operador === o && t.entidade === 'SESI')
    })
    return linha
  })
}
