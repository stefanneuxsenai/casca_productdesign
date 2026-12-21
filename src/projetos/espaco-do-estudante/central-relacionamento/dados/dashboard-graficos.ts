// Dados mockados dos 8 gráficos do Dashboard do Gestor (fases 6.2 e 6.3). Todos derivam do filtro (fatorFiltro e setores marcados) de forma
// determinística, para os gráficos mudarem ao filtrar sem backend.
// SENAI × SESI (6.3): só com Entidade = Todas (`comparando`) os dados trazem os dois lados (SENAI sólido, SESI hachurado ou tracejado).
// Com uma entidade só, os gráficos mostram a série única, como na 6.2.
import { fatorFiltro, setoresDashboard, type FiltroDashboard, type Tendencia } from './dashboard'

/** Setores do Dashboard (a Supervisão não entra nos gráficos). */
export type SetorAtendimento = 'Financeiro' | 'Pedagógico' | 'Secretaria'
export const coresSetor: Record<SetorAtendimento, string> = { Financeiro: '#C13FB6', Pedagógico: '#FF7448', Secretaria: '#2FB04A' }
const setoresDoFiltro = (f: FiltroDashboard): SetorAtendimento[] => (f.setores.length ? (setoresDashboard as SetorAtendimento[]).filter((s) => f.setores.includes(s)) : (setoresDashboard as SetorAtendimento[]))
const escala = (f: FiltroDashboard) => Math.max(0.3, Math.min(fatorFiltro(f), 1.3))

/** Comparação SENAI × SESI: só quando a Entidade do filtro é "Todas". */
export const comparando = (f: FiltroDashboard) => f.entidade === 'todas'
/** Parte do SENAI no total de cada item (varia por posição para os dois lados não ficarem idênticos). */
const parteSenai = (i: number) => [0.58, 0.54, 0.61, 0.56, 0.6, 0.52][i % 6]
const fatorSesi = (i: number) => [0.85, 1.1, 0.9, 1.05, 0.95, 1.2, 0.8][i % 7]

/** 1. Evolução dos Tickets (seg a dom): aberto, fechado e resolvido pela IA. Comparando, cada série ganha a cópia SESI (chave + 'Sesi'). */
const diasSemana = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom']
const baseEvolucao = { aberto: [61, 42, 100, 74, 84, 26, 70], fechado: [15, 27, 78, 81, 86, 17, 22], ia: [20, 10, 53, 38, 65, 25, 95] }
export const seriesEvolucao = [
  { chave: 'aberto', rotulo: 'aberto', cor: '#1932D4' },
  { chave: 'fechado', rotulo: 'fechado', cor: '#D4263E' },
  { chave: 'ia', rotulo: 'resolvido pela IA', cor: '#7B4FE0' },
] as const
export function evolucaoTickets(f: FiltroDashboard) {
  const k = escala(f)
  return diasSemana.map((dia, i) => {
    const aberto = Math.round(baseEvolucao.aberto[i] * k), fechado = Math.round(baseEvolucao.fechado[i] * k), ia = Math.round(baseEvolucao.ia[i] * k)
    return { dia, aberto, fechado, ia, abertoSesi: Math.round(aberto * fatorSesi(i)), fechadoSesi: Math.round(fechado * fatorSesi(i + 2)), iaSesi: Math.round(ia * fatorSesi(i + 4)) }
  })
}

/** Item de donut: `valor` define o ângulo; `senai` e `sesi` (só comparando) são as contagens de cada entidade. */
export type ItemDonut = { nome: string; valor: number; percentual: number; cor: string; senai?: number; sesi?: number }

/** 2. Tickets por Setor (donut com o total no centro). Comparando: dois anéis (SENAI sólido por dentro, SESI hachurado por fora). */
const baseSetor: Record<SetorAtendimento, number> = { Financeiro: 90, Pedagógico: 130, Secretaria: 94 }
export function ticketsPorSetor(f: FiltroDashboard) {
  const k = escala(f)
  const itens = setoresDoFiltro(f).map((s, i): ItemDonut => {
    const valor = Math.max(2, Math.round(baseSetor[s] * k))
    const senai = Math.round(valor * parteSenai(i))
    return { nome: s, valor, cor: coresSetor[s], percentual: 0, ...(comparando(f) ? { senai, sesi: valor - senai } : {}) }
  })
  const total = itens.reduce((t, i) => t + i.valor, 0)
  return { total, itens: itens.map((i) => ({ ...i, percentual: (i.valor / total) * 100 })) }
}

/** 3. Resolução: EducaIA vs Operador (donut com o total no centro). */
export function resolucaoEducaia(f: FiltroDashboard) {
  const total = Math.max(2, Math.round(250 * fatorFiltro(f)))
  const educaia = Math.round(total * 0.5251)
  const base: ItemDonut[] = [
    { nome: 'EducaIA', valor: educaia, percentual: 52.51, cor: '#1232C8' },
    { nome: 'Operador', valor: total - educaia, percentual: 47.49, cor: '#E5116D' },
  ]
  const itens = comparando(f) ? base.map((i, n) => { const senai = Math.round(i.valor * parteSenai(n + 1)); return { ...i, senai, sesi: i.valor - senai } }) : base
  return { total, itens }
}

/** 4. Tempo Médio de Resolução (min) por setor: 1ª resposta do operador e resolução total (+ cópia SESI quando comparando). */
const baseTempo: Record<SetorAtendimento, [number, number]> = { Financeiro: [5, 30], Pedagógico: [10, 35], Secretaria: [2, 20] }
export const seriesTempo = [
  { chave: 'primeira', rotulo: '1º Resposta do Operador', cor: '#A9B3FA' },
  { chave: 'total', rotulo: 'Resolução Total', cor: '#3F51D9' },
] as const
export function tempoMedioResolucao(f: FiltroDashboard) {
  const k = 1 / Math.max(0.6, Math.min(escala(f), 1.2)) // mais volume, resposta um pouco mais lenta
  return setoresDoFiltro(f).map((s, i) => {
    const primeira = Math.round(baseTempo[s][0] * (k > 1 ? 1 : 1 + (1 - k)))
    const total = Math.min(40, Math.round(baseTempo[s][1] * (k > 1 ? 1 : 1 + (1 - k) / 2)))
    return { setor: s, primeira, total, primeiraSesi: Math.max(1, Math.round(primeira * [0.8, 0.9, 0.7][i % 3])), totalSesi: Math.min(40, Math.round(total * [0.8, 0.9, 1.1][i % 3])) }
  })
}

/** 5. Top Assuntos (ranking de 1 a 6 com barra de percentual; comparando, uma barra SENAI e uma SESI por assunto). */
const baseAssuntos = [['Boletos', 62], ['Declaração de matrícula', 51], ['Histórico escolar', 44], ['Justificativa de falta', 37], ['Segunda via de contrato', 28], ['Renegociação de dívida', 19]] as const
export const topAssuntos = (f: FiltroDashboard) => {
  const ajuste = f.setores.length === 1 ? 0.8 : 1
  return baseAssuntos.map(([assunto, pct], i) => {
    const percentual = Math.max(5, Math.round(pct * ajuste))
    return { posicao: i + 1, assunto, percentual, percentualSesi: Math.max(4, Math.round(percentual * [0.8, 0.9, 1.1, 0.85, 0.95, 0.7][i])) }
  })
}

/** 6. Detalhamento por Setor (accordion). `volumeSenai` e `volumeSesi` somam o `volume`. */
export type LinhaDetalhe = { assunto: string; volume: number; volumeSenai: number; volumeSesi: number; tendencia: Tendencia; variacao: string }
const baseDetalhe: Record<SetorAtendimento, [string, number, Tendencia, string][]> = {
  Financeiro: [['Boletos', 58, 'alta', '12%'], ['Renegociação de dívida', 31, 'estavel', '0%'], ['Segunda via de contrato', 22, 'baixa', '5%']],
  Pedagógico: [['Justificativa de falta', 47, 'alta', '9%'], ['Histórico escolar', 38, 'baixa', '4%'], ['Revisão de nota', 26, 'estavel', '0%']],
  Secretaria: [['Declaração de matrícula', 52, 'alta', '15%'], ['Trancamento de curso', 24, 'estavel', '0%'], ['Transferência de unidade', 17, 'baixa', '7%']],
}
export const detalhamentoPorSetor = (f: FiltroDashboard) => {
  const k = escala(f)
  return setoresDoFiltro(f).map((setor) => ({ setor, linhas: baseDetalhe[setor].map(([assunto, v, tendencia, variacao], i): LinhaDetalhe => {
    const volume = Math.max(2, Math.round(v * k))
    const volumeSenai = Math.round(volume * parteSenai(i + 1))
    return { assunto, volume, volumeSenai, volumeSesi: volume - volumeSenai, tendencia, variacao }
  }) }))
}

/** 7. Atendimentos Encerrados em Setor por Operadores. Comparando: 6 operadores, cada um com a pilha SENAI e a pilha SESI (chave do setor + 'Sesi'). */
const operadores = ['Leandro G.', 'André M.', 'Felipa S.', 'Eleonora D.', 'Marcos P.', 'Juliana R.']
const baseEncerrados: Record<SetorAtendimento, number[]> = {
  Financeiro: [90, 33, 54, 38, 27, 59], Pedagógico: [56, 64, 53, 24, 74, 37], Secretaria: [35, 15, 51, 86, 14, 61],
}
export const encerradosPorOperador = (f: FiltroDashboard) => {
  const k = escala(f)
  const setores = setoresDoFiltro(f)
  const cmp = comparando(f)
  return operadores.slice(0, cmp ? 6 : 4).map((operador, i) => {
    const linha: Record<string, number | string> = { operador }
    setores.forEach((s, n) => {
      const v = Math.max(1, Math.round(baseEncerrados[s][i] * k))
      linha[s] = v
      if (cmp) linha[`${s}Sesi`] = Math.max(1, Math.round(v * fatorSesi(i + n * 2 + 1)))
    })
    return linha
  })
}
export const setoresVisiveis = setoresDoFiltro

/** 8. Assuntos Mais Atendidos por Operadores (barras agrupadas; comparando, cada operador tem a barra SENAI e a SESI = nome + 'Sesi'). */
export const coresOperador = ['#F2B84B', '#DD8244', '#A12C6B', '#F25A5F']
export const nomesOperadores = operadores.slice(0, 4)
const baseAtendidos = [['Boleto', [78, 90, 45, 10]], ['Justificativa de falta', [22, 53, 14, 23]], ['Declaração', [13, 52, 76, 45]], ['Histórico', [32, 60, 83, 65]]] as const
export const assuntosAtendidosPorOperador = (f: FiltroDashboard) => {
  const k = escala(f)
  return baseAtendidos.map(([assunto, valores], a) => {
    const linha: Record<string, number | string> = { assunto }
    nomesOperadores.forEach((o, i) => {
      const v = Math.max(1, Math.round(valores[i] * Math.min(k, 1.2)))
      linha[o] = v
      linha[`${o}Sesi`] = Math.max(1, Math.round(v * fatorSesi(a + i * 2 + 1)))
    })
    return linha
  })
}
