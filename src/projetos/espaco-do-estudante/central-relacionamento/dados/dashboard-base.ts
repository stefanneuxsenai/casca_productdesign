// Base de tickets mockada do Dashboard do Gestor: um ano de tickets gerados de forma determinística (semente fixa), cada um com dia, hora,
// setor, entidade, unidade, assunto, operador, desfecho (IA, operador, em fila ou em atendimento), tempos e avaliação. Os gráficos e os
// indicadores filtram esta base pelo filtro (unidade, período, setores e entidade) e agregam, então cada filtro muda os números de verdade.
// O "agora" é a data e a hora em que o protótipo abriu (o seletor de datas do Customizado usa o calendário real).
import type { FiltroDashboard } from './dashboard'

export type SetorDash = 'Financeiro' | 'Pedagógico' | 'Secretaria'
export type EntidadeDash = 'SENAI' | 'SESI'
export type Desfecho = 'ia' | 'operador' | 'fila' | 'atendimento'
export type TicketDash = {
  /** Horas desde 00:00 de hoje (negativo = dias anteriores). */
  a: number
  /** Dias atrás (0 = hoje). */
  d: number
  setor: SetorDash
  entidade: EntidadeDash
  unidade: string
  assunto: string
  operador?: string
  desfecho: Desfecho
  /** Minutos até a primeira resposta e até a resolução. */
  primeira: number
  total: number
  /** Avaliação positiva (CSAT), quando o estudante avaliou. */
  satisfeito?: boolean
}

export const operadoresDash = ['Leandro G.', 'André M.', 'Felipa S.', 'Eleonora D.', 'Marcos P.', 'Juliana R.']
const setoresDoOperador: Record<string, SetorDash[]> = {
  'Leandro G.': ['Financeiro', 'Pedagógico'], 'André M.': ['Pedagógico', 'Secretaria'], 'Felipa S.': ['Financeiro', 'Secretaria'],
  'Eleonora D.': ['Secretaria', 'Pedagógico'], 'Marcos P.': ['Pedagógico'], 'Juliana R.': ['Financeiro', 'Secretaria', 'Pedagógico'],
}
const pesoOperador: Record<string, number> = { 'Leandro G.': 1.3, 'André M.': 0.9, 'Felipa S.': 1.1, 'Eleonora D.': 1, 'Marcos P.': 0.8, 'Juliana R.': 1.05 }
/** Assuntos de cada setor com peso e tendência ao longo do ano (para alguns subirem e outros caírem). */
export const assuntosDash: Record<SetorDash, [string, number, number][]> = {
  Financeiro: [['Boletos', 5, 0.8], ['Renegociação de dívida', 2.5, 0], ['Segunda via de contrato', 2, -0.6]],
  Pedagógico: [['Justificativa de falta', 4, 0.6], ['Histórico escolar', 3.5, -0.5], ['Revisão de nota', 2.5, 0.1]],
  Secretaria: [['Declaração de matrícula', 5, 0.9], ['Trancamento de curso', 2, 0], ['Transferência de unidade', 1.5, -0.6]],
}
const unidadesDash: [string, number, number][] = [['Florianópolis - Centro', 0.4, 0.6], ['Joinville', 0.27, 0.5], ['Blumenau', 0.2, 0.66], ['Chapecó', 0.13, 0.55]]
const pesoSetor: [SetorDash, number][] = [['Financeiro', 0.29], ['Pedagógico', 0.41], ['Secretaria', 0.3]]
const tempoBase: Record<SetorDash, [number, number]> = { Financeiro: [5, 30], Pedagógico: [10, 35], Secretaria: [2, 20] }
const iaSetor: Record<SetorDash, number> = { Financeiro: 0.55, Pedagógico: 0.45, Secretaria: 0.6 }

// Gerador pseudoaleatório com semente (mulberry32): a base é a mesma a cada abertura.
function gerador(semente: number) {
  let s = semente >>> 0
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
function sortear<T>(r: () => number, itens: [T, number][]): T {
  const total = itens.reduce((t, [, p]) => t + p, 0)
  let x = r() * total
  for (const [v, p] of itens) { x -= p; if (x <= 0) return v }
  return itens[itens.length - 1][0]
}

const agora = new Date()
export const horaAgora = agora.getHours()
export const hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate())
export const DIAS_BASE = 366
/** Data (meia-noite) de `d` dias atrás. */
export const dataDoDia = (d: number) => new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - d)
const fatorSemana = [0.25, 1.15, 1.05, 1.2, 1, 1.1, 0.4] // dom..sab
const pesoHora = Array.from({ length: 24 }, (_, h) => (h < 7 ? 0.08 : h < 9 ? 0.7 : h < 12 ? 1.3 : h < 14 ? 0.9 : h < 18 ? 1.2 : h < 22 ? 0.6 : 0.15))

function gerarBase(): TicketDash[] {
  const r = gerador(20261218)
  const lista: TicketDash[] = []
  for (let d = DIAS_BASE - 1; d >= 0; d--) {
    const data = dataDoDia(d)
    const progresso = 1 - d / DIAS_BASE // 0 há um ano, 1 hoje
    const n = Math.round(34 * fatorSemana[data.getDay()] * (1 + 0.22 * Math.sin(d / 9)) * (0.8 + 0.4 * r()))
    for (let i = 0; i < n; i++) {
      const h = sortear(r, pesoHora.map((p, hh) => [hh, p] as [number, number]))
      if (d === 0 && h > horaAgora) continue // hoje, só até agora
      const unidade = sortear(r, unidadesDash.map(([u, p]) => [u, p] as [string, number]))
      const setor = sortear(r, pesoSetor)
      const parteSenai = (unidadesDash.find((u) => u[0] === unidade)?.[2] ?? 0.58) - (setor === 'Pedagógico' ? 0.1 : 0)
      const entidade: EntidadeDash = r() < parteSenai ? 'SENAI' : 'SESI'
      const assunto = sortear(r, assuntosDash[setor].map(([a, p, inc]) => [a, p * Math.max(0.2, 1 + inc * (progresso - 0.5))] as [string, number]))
      let desfecho: Desfecho
      const x = r()
      if (d === 0 && x < (h >= horaAgora - 4 ? 0.6 : 0.18)) desfecho = x < (h >= horaAgora - 4 ? 0.4 : 0.08) ? 'fila' : 'atendimento'
      else if (d === 1 && x < 0.06) desfecho = 'atendimento'
      else desfecho = r() < iaSetor[setor] - (entidade === 'SESI' ? 0.05 : 0) ? 'ia' : 'operador'
      const candidatos = operadoresDash.filter((o) => setoresDoOperador[o].includes(setor))
      const operador = desfecho === 'operador' || desfecho === 'atendimento' ? sortear(r, candidatos.map((o) => [o, pesoOperador[o]] as [string, number])) : undefined
      const [p, t] = tempoBase[setor]
      const fe = entidade === 'SESI' ? 0.82 : 1
      const primeira = desfecho === 'ia' ? 0.1 + r() * 0.5 : p * fe * (0.5 + r())
      const total = desfecho === 'ia' ? 1 + r() * 4 : t * (entidade === 'SESI' ? 0.88 : 1) * (0.6 + 0.8 * r())
      const resolvido = desfecho === 'ia' || desfecho === 'operador'
      const satisfeito = resolvido && r() < 0.7 ? r() < (desfecho === 'ia' ? 0.82 : 0.88) : undefined
      lista.push({ a: -d * 24 + h, d, setor, entidade, unidade, assunto, operador, desfecho, primeira, total, satisfeito })
    }
  }
  return lista
}
export const baseTickets = gerarBase()

/** Intervalo do período em horas desde 00:00 de hoje: [inicio, fim). */
export type Intervalo = { inicio: number; fim: number }
const diasEntre = (iso: string) => Math.round((hoje.getTime() - new Date(`${iso}T00:00:00`).getTime()) / 86400000)
export function intervaloDoFiltro(f: FiltroDashboard): Intervalo {
  const fimHoje = horaAgora + 1
  switch (f.periodo) {
    case 'hoje': return { inicio: 0, fim: fimHoje }
    case 'ontem': return { inicio: -24, fim: 0 }
    case '24h': return { inicio: fimHoje - 24, fim: fimHoje }
    case 'semana-passada': {
      const desdeSegunda = (hoje.getDay() + 6) % 7
      return { inicio: -(desdeSegunda + 7) * 24, fim: -desdeSegunda * 24 }
    }
    case 'customizado': {
      if (f.de && f.ate) return { inicio: -diasEntre(f.de) * 24, fim: Math.min(fimHoje, -(diasEntre(f.ate) - 1) * 24) }
      return { inicio: -6 * 24, fim: fimHoje }
    }
    default: {
      const dias = Number(f.periodo.replace('d', '')) || 7
      return { inicio: -(dias - 1) * 24, fim: fimHoje }
    }
  }
}
/** Período anterior, com o mesmo tamanho (para a tendência). */
export const intervaloAnterior = (i: Intervalo): Intervalo => ({ inicio: i.inicio - (i.fim - i.inicio), fim: i.inicio })

/** Tickets da base que batem com unidade, setores e entidade do filtro (e, se dado, com o intervalo e a entidade forçada). */
export function filtrarTickets(f: FiltroDashboard, intervalo?: Intervalo, entidade?: EntidadeDash): TicketDash[] {
  const ent = entidade ?? (f.entidade === 'todas' ? undefined : f.entidade)
  return baseTickets.filter((t) => (f.unidade === 'todos' || t.unidade === f.unidade)
    && (f.setores.length === 0 || f.setores.includes(t.setor))
    && (!ent || t.entidade === ent)
    && (!intervalo || (t.a >= intervalo.inicio && t.a < intervalo.fim)))
}

/** Faixas do eixo X da Evolução: 3 em 3 horas (até 2 dias), por dia (até 31), por semana (até 120) ou por mês. */
export type Faixa = { rotulo: string; inicio: number; fim: number }
const diasSemana = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab']
const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const ddmm = (dt: Date) => `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}`
const dataDaHora = (a: number) => dataDoDia(-Math.floor(a / 24))
export function faixasDoIntervalo(i: Intervalo): Faixa[] {
  const horas = i.fim - i.inicio
  const faixas: Faixa[] = []
  if (horas <= 48) {
    for (let a = i.inicio; a < i.fim; a += 3) faixas.push({ rotulo: `${String(((a % 24) + 24) % 24).padStart(2, '0')}h`, inicio: a, fim: Math.min(a + 3, i.fim) })
  } else if (horas <= 24 * 31) {
    for (let a = i.inicio; a < i.fim; a += 24) { const dt = dataDaHora(a); faixas.push({ rotulo: horas <= 24 * 7 ? diasSemana[dt.getDay()] : ddmm(dt), inicio: a, fim: Math.min(a + 24, i.fim) }) }
  } else if (horas <= 24 * 120) {
    for (let a = i.inicio; a < i.fim; a += 24 * 7) faixas.push({ rotulo: ddmm(dataDaHora(a)), inicio: a, fim: Math.min(a + 24 * 7, i.fim) })
  } else {
    let a = i.inicio
    while (a < i.fim) {
      const dt = dataDaHora(a)
      const proximo = new Date(dt.getFullYear(), dt.getMonth() + 1, 1)
      const fimMes = Math.min(i.fim, Math.round((proximo.getTime() - hoje.getTime()) / 3600000))
      faixas.push({ rotulo: meses[dt.getMonth()], inicio: a, fim: fimMes })
      a = fimMes
    }
  }
  return faixas
}
