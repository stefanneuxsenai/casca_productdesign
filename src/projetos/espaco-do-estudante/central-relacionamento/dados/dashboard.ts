// Dashboard do Gestor (Figma "Central de Relacionamento" > Dashboard, nó 104002:31606; app real: coordenador/dashboard). Aqui ficam o filtro
// (Unidade, Período, Setor e Entidade) e os indicadores mockados. Os números são gerados a partir do filtro de forma determinística, para o
// dashboard mudar ao filtrar sem depender de um backend.
import type { SetorAtendimento } from './conversas'

export type PeriodoId = 'hoje' | 'ontem' | '24h' | '7d' | '14d' | '30d' | '90d' | '180d' | 'semana-passada' | 'customizado'
export const periodos: { id: PeriodoId; rotulo: string; dias: number }[] = [
  { id: 'hoje', rotulo: 'Hoje', dias: 1 }, { id: 'ontem', rotulo: 'Ontem', dias: 1 }, { id: '24h', rotulo: 'Últimas 24 horas', dias: 1 },
  { id: '7d', rotulo: 'Últimos 7 dias', dias: 7 }, { id: '14d', rotulo: 'Últimos 14 dias', dias: 14 }, { id: '30d', rotulo: 'Últimos 30 dias', dias: 30 },
  { id: '90d', rotulo: 'Últimos 90 dias', dias: 90 }, { id: '180d', rotulo: 'Últimos 180 dias', dias: 180 }, { id: 'semana-passada', rotulo: 'Semana passada', dias: 7 },
  { id: 'customizado', rotulo: 'Customizado', dias: 7 },
]
export const unidades = ['Florianópolis - Centro', 'Joinville', 'Blumenau', 'Chapecó']
export const setoresDashboard: SetorAtendimento[] = ['Financeiro', 'Pedagógico', 'Secretaria']
export type EntidadeFiltro = 'todas' | 'SENAI' | 'SESI'

export type FiltroDashboard = {
  unidade: string // 'todos' ou uma unidade
  periodo: PeriodoId
  /** Customizado: intervalo aaaa-mm-dd. */
  de?: string
  ate?: string
  /** Vazio = todos os setores. */
  setores: SetorAtendimento[]
  entidade: EntidadeFiltro
}
export const filtroDashboardPadrao: FiltroDashboard = { unidade: 'todos', periodo: '7d', setores: [], entidade: 'todas' }

export const dataCurta = (iso: string) => iso.split('-').reverse().join('/')
export const rotuloPeriodo = (f: FiltroDashboard) => f.periodo === 'customizado' && f.de && f.ate ? `${dataCurta(f.de)} – ${dataCurta(f.ate)}` : periodos.find((p) => p.id === f.periodo)!.rotulo

/** Chips dos filtros ativos (diferentes do padrão), na ordem do Figma: período, setores, entidade e unidade. */
export type ChipFiltro = { id: string; rotulo: string; limpar: Partial<FiltroDashboard> }
export function chipsDoFiltro(f: FiltroDashboard): ChipFiltro[] {
  const c: ChipFiltro[] = []
  if (f.periodo !== filtroDashboardPadrao.periodo) c.push({ id: 'periodo', rotulo: rotuloPeriodo(f), limpar: { periodo: '7d', de: undefined, ate: undefined } })
  f.setores.forEach((s) => c.push({ id: `setor-${s}`, rotulo: s, limpar: { setores: f.setores.filter((x) => x !== s) } }))
  if (f.entidade !== 'todas') c.push({ id: 'entidade', rotulo: f.entidade, limpar: { entidade: 'todas' } })
  if (f.unidade !== 'todos') c.push({ id: 'unidade', rotulo: f.unidade, limpar: { unidade: 'todos' } })
  return c
}

/** Número de dias do período (para escalar os totais) e fator determinístico a partir do filtro. */
export const diasDoFiltro = (f: FiltroDashboard) => {
  if (f.periodo === 'customizado' && f.de && f.ate) return Math.max(1, Math.round((Date.parse(f.ate) - Date.parse(f.de)) / 86400000) + 1)
  return periodos.find((p) => p.id === f.periodo)!.dias
}
export const fatorFiltro = (f: FiltroDashboard) => {
  const setores = f.setores.length === 0 ? 1 : f.setores.length / setoresDashboard.length
  const entidade = f.entidade === 'todas' ? 1 : 0.55
  const unidade = f.unidade === 'todos' ? 1 : 0.4
  return (Math.sqrt(diasDoFiltro(f) / 7)) * setores * entidade * unidade
}

export type Tendencia = 'alta' | 'estavel' | 'baixa'
export type Indicador = { id: string; titulo: string; apoio: string; valor: string; unidade?: string; tendencia: Tendencia; variacao?: string; /** Tendência boa (verde) ou ruim (vermelha) para a cor. */ boa: boolean }

/** Os 4 cartões do topo: Tickets Resolvidos, Tempo Médio, Atendimentos Em fila e Satisfação Média. */
export function indicadores(f: FiltroDashboard): Indicador[] {
  const k = fatorFiltro(f)
  const resolvidos = Math.round(250 * k)
  const min = Math.max(1, Math.round(132 * (1 + 0.15 * (1 - Math.min(1, k)))))
  const mm = String(Math.floor(min / 60)).padStart(2, '0')
  const ss = String(min % 60).padStart(2, '0')
  const fila = Math.round(13 * Math.max(0.3, Math.min(k, 1.5)))
  const csat = Math.round(85 + (k > 1 ? -2 : 2) * (f.entidade === 'todas' ? 0 : 1))
  return [
    { id: 'resolvidos', titulo: 'Tickets Resolvidos', apoio: 'Semanal', valor: String(resolvidos), tendencia: 'estavel', boa: true },
    { id: 'tempo', titulo: 'Tempo Médio', apoio: 'Respostas semanal', valor: `${mm}:${ss}`, unidade: 'min', tendencia: 'alta', variacao: '12%', boa: true },
    { id: 'fila', titulo: 'Atendimentos Em fila', apoio: 'Tickets aguardando atendimento hoje', valor: String(fila), tendencia: 'alta', variacao: '8%', boa: false },
    { id: 'csat', titulo: 'Satisfação Média', apoio: 'CSAT dos tickets do mês', valor: `${csat}%`, tendencia: 'alta', variacao: '3%', boa: true },
  ]
}
