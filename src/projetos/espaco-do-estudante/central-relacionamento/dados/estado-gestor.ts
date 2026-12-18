// Estado do Gestor compartilhado entre o painel, o ticket e as mensagens do operador (as telas são rotas diferentes): tickets e as
// mensagens de cada ticket, em memória durante a sessão do protótipo (recarregar a página volta ao mock).
import { useSyncExternalStore } from 'react'
import type { SetorAtendimento } from './conversas'
import { ticketsGestor, type TicketGestor } from './gestor'
import { assumiu, novoId, type MensagemAtendimento } from './mensagens'

/** Mensagens mockadas de um ticket (app real: chat do coordenador_ticket_screen): solicitante, EducaIA, transferência e o operador. */
function mensagensDoTicket(t: TicketGestor): MensagemAtendimento[] {
  const dia = t.data
  const m: MensagemAtendimento[] = [
    { id: novoId(), dia, tipo: 'texto', de: 'solicitante', nome: t.requisitante, texto: t.mensagem, hora: '11:11' },
    { id: novoId(), dia, tipo: 'texto', de: 'operador', nome: 'EducaIA', setor: 'Atendimento IA', texto: `Vou encaminhar seu atendimento para o setor ${t.setor}. Em breve um atendente continua a conversa.`, hora: '11:15' },
    { id: novoId(), dia, tipo: 'educaia', texto: 'O solicitante quer conversar com um atendente.' },
    { id: novoId(), dia, tipo: 'evento', evento: 'transferenciaHumano' },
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

type Estado = { tickets: TicketGestor[]; mensagens: Record<number, MensagemAtendimento[]> }
let estado: Estado = { tickets: ticketsGestor, mensagens: Object.fromEntries(ticketsGestor.map((t) => [t.id, mensagensDoTicket(t)])) }
const ouvintes = new Set<() => void>()
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }
const mudar = (novo: Estado) => { estado = novo; ouvintes.forEach((f) => f()) }

export const useEstadoGestor = () => useSyncExternalStore(assinar, () => estado)

/** Transferência pelo Gestor: muda o setor e o operador (sem operador, o ticket volta para a fila do setor) e registra o evento. */
export function transferirTicket(id: number, setor: SetorAtendimento, operador?: string) {
  mudar({
    tickets: estado.tickets.map((t) => t.id === id ? { ...t, setor, operador, status: operador ? 'em_atendimento' : 'aberto' } : t),
    mensagens: { ...estado.mensagens, [id]: [...(estado.mensagens[id] ?? []), { id: novoId(), dia: 'Hoje', tipo: 'evento', evento: 'transferenciaCoordenador' }] },
  })
}
