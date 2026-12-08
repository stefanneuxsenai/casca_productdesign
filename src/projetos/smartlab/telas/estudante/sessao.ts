import { useSyncExternalStore } from 'react'
import { praticas, progressoDe, statusDe, totalPassos, type Pratica } from './dados'

// Estado da sessão simulada, só em memória: recarregar a página volta aos dados iniciais. Nada é persistido.
// A associação de máquina e a execução dos passos são SIMULAÇÕES: no original elas não foram observadas
// (associar a máquina não foi autorizado). Ver docs/smartlab-hml/estudante/reconstrucao.md.
type EstadoPratica = { concluidos: number; emExecucao: boolean; ultimaSessao?: string }
type Estado = { maquina: string | null; conectada: boolean; praticas: Record<string, EstadoPratica> }

const inicial = (): Estado => ({
  maquina: null,
  conectada: false,
  praticas: Object.fromEntries(praticas.map((p) => [p.id, { concluidos: p.passosConcluidos, emExecucao: false, ultimaSessao: p.ultimaSessao }])),
})

let estado = inicial()
const ouvintes = new Set<() => void>()
const mudar = (proximo: Estado) => { estado = proximo; ouvintes.forEach((ouvir) => ouvir()) }
const assinar = (ouvir: () => void) => { ouvintes.add(ouvir); return () => { ouvintes.delete(ouvir) } }

export const useSessao = () => useSyncExternalStore(assinar, () => estado, () => estado)

export const associarMaquina = (maquina: string) => mudar({ ...estado, maquina })
export const definirConexao = (conectada: boolean) => mudar({ ...estado, conectada })
const alterarPratica = (id: string, parcial: Partial<EstadoPratica>) => mudar({ ...estado, praticas: { ...estado.praticas, [id]: { ...estado.praticas[id], ...parcial } } })
export const iniciarPassos = (id: string) => alterarPratica(id, { emExecucao: true, ultimaSessao: agora() })
export const finalizarPasso = (pratica: Pratica) => {
  const atual = estado.praticas[pratica.id]
  const concluidos = Math.min(totalPassos(pratica), atual.concluidos + 1)
  alterarPratica(pratica.id, { concluidos, emExecucao: concluidos < totalPassos(pratica), ultimaSessao: agora() })
}
export const reiniciarSessao = () => mudar(inicial())

const agora = () => {
  const d = new Date()
  const dois = (n: number) => String(n).padStart(2, '0')
  return `${dois(d.getDate())}/${dois(d.getMonth() + 1)}/${d.getFullYear()} às ${dois(d.getHours())}:${dois(d.getMinutes())}`
}

// Situação derivada de uma prática na sessão atual.
export function situacao(pratica: Pratica, s: Estado = estado) {
  const e = s.praticas[pratica.id]
  const total = totalPassos(pratica)
  return { ...e, total, status: statusDe(e.concluidos, total), progresso: progressoDe(e.concluidos, total) }
}

// Posição atual: peça e passo correspondentes ao número de passos concluídos.
export function posicao(pratica: Pratica, concluidos: number) {
  let resto = concluidos
  for (let peca = 0; peca < pratica.pecas.length; peca++) {
    const n = pratica.pecas[peca].passos.length
    if (resto < n) return { peca, passo: resto, concluidaPeca: false }
    resto -= n
  }
  const ultima = pratica.pecas.length - 1
  return { peca: ultima, passo: pratica.pecas[ultima].passos.length - 1, concluidaPeca: true }
}
