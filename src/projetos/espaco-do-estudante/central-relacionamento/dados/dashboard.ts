// Dashboard do Gestor (Figma "Central de Relacionamento" > Dashboard, nó 104002:31606; app real: coordenador/dashboard). Aqui fica o filtro
// (Unidade, Período, Setor e Entidade) e os tipos dos indicadores; os números vêm da base de tickets (dashboard-base.ts e dashboard-graficos.ts).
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

export type Tendencia = 'alta' | 'estavel' | 'baixa'
export type Indicador = { id: string; titulo: string; apoio: string; valor: string; unidade?: string; tendencia: Tendencia; variacao?: string; /** Tendência boa (verde) ou ruim (vermelha) para a cor. */ boa: boolean }
