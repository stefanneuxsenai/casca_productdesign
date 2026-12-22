// Estado do Gestor compartilhado entre o painel, o ticket e as mensagens do operador (as telas são rotas diferentes): tickets, mensagens de
// cada ticket, operadores (ligado/desligado e setores) e os setores habilitados da Central, em memória durante a sessão do protótipo
// (recarregar a página volta ao mock).
import { useSyncExternalStore } from 'react'
import type { SetorAtendimento } from './conversas'
import { operadoresGestor, ticketsGestor, type EntidadeOperacao, type OperadorGestor, type TicketGestor } from './gestor'
import { assumiu, novoId, transferenciaDeSetor, type MensagemAtendimento } from './mensagens'

/** Mensagens mockadas de um ticket (app real: chat do coordenador_ticket_screen): solicitante, EducaIA, transferência e o operador. */
function mensagensDoTicket(t: TicketGestor): MensagemAtendimento[] {
  const dia = t.data
  const m: MensagemAtendimento[] = [
    { id: novoId(), dia, tipo: 'texto', de: 'solicitante', nome: t.requisitante, texto: t.mensagem, hora: '11:11' },
    { id: novoId(), dia, tipo: 'texto', de: 'operador', nome: 'EducaIA', setor: 'Atendimento IA', texto: `Vou encaminhar seu atendimento para o setor ${t.setor}. Em breve um atendente continua a conversa.`, hora: '11:15' },
    { id: novoId(), dia, tipo: 'educaia', texto: 'O solicitante quer conversar com um atendente.' },
    { id: novoId(), dia, tipo: 'evento', evento: 'transferenciaHumano', texto: transferenciaDeSetor(t.setor) },
  ]
  if (t.operador) m.push(
    { id: novoId(), dia, tipo: 'evento', evento: 'atendimentoAssumido', texto: assumiu(t.operador, t.setor) },
    { id: novoId(), dia, tipo: 'texto', de: 'operador', nome: t.operador, setor: t.setor, texto: 'Olá! Já estou verificando a sua solicitação.', hora: '11:18' },
  )
  if (t.status === 'encerramento_solicitado' || t.status === 'resolvido') m.push({ id: novoId(), dia, tipo: 'evento', evento: 'atendimentoFinalizado' })
  if (t.status === 'resolvido') m.push({ id: novoId(), dia, tipo: 'avaliacao', resposta: 'sim' }, { id: novoId(), dia, tipo: 'evento', evento: 'atendimentoResolvido' })
  if (t.status === 'fechado') m.push({ id: novoId(), dia, tipo: 'evento', evento: 'atendimentoEncerradoInatividade' })
  return m
}

export type SetorCentral = { setor: SetorAtendimento; habilitado: boolean; entidade: EntidadeOperacao }
type Estado = { tickets: TicketGestor[]; mensagens: Record<number, MensagemAtendimento[]>; operadores: OperadorGestor[]; setores: SetorCentral[] }
let estado: Estado = {
  tickets: ticketsGestor,
  mensagens: Object.fromEntries(ticketsGestor.map((t) => [t.id, mensagensDoTicket(t)])),
  operadores: operadoresGestor,
  setores: (['Financeiro', 'Pedagógico', 'Secretaria', 'Supervisão'] as const).map((setor) => ({ setor, habilitado: true, entidade: 'Ambos' })),
}
const ouvintes = new Set<() => void>()
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }
const mudar = (novo: Estado) => { estado = novo; ouvintes.forEach((f) => f()) }

export const useEstadoGestor = () => useSyncExternalStore(assinar, () => estado)

/** Transferência pelo Gestor: muda o setor e o operador (sem operador, o ticket volta para a fila do setor) e registra o evento. */
export function transferirTicket(id: number, setor: SetorAtendimento, operador?: string) {
  mudar({
    ...estado,
    tickets: estado.tickets.map((t) => t.id === id ? { ...t, setor, operador, status: operador ? 'em_atendimento' : 'aberto' } : t),
    mensagens: { ...estado.mensagens, [id]: [...(estado.mensagens[id] ?? []), { id: novoId(), dia: 'Hoje', tipo: 'evento', evento: 'transferenciaCoordenador' }] },
  })
}

/** Interruptor do "Gerenciar operadores": desligado, o operador deixa de receber atendimentos. */
export function alternarOperador(id: string, ativo: boolean) {
  mudar({ ...estado, operadores: estado.operadores.map((o) => o.id === id ? { ...o, ativo } : o) })
}

/** Setores e entidades de operação de um operador (subtela do "Gerenciar operadores"). */
export function salvarSetoresOperador(id: string, setores: OperadorGestor['setores']) {
  mudar({ ...estado, operadores: estado.operadores.map((o) => o.id === id ? { ...o, setores } : o) })
}

/** Setores habilitados da Central e a entidade de cada um (gaveta "Gerenciar Setores"). */
export function salvarSetoresCentral(setores: SetorCentral[]) {
  mudar({ ...estado, setores })
}
