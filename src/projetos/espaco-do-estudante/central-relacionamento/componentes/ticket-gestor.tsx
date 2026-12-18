import { AvatarEdu } from '../../design-system/componentes/avatar'
import { Etiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { LinhaDoTempo } from '../../design-system/componentes/etapas'
import { rotuloStatusTicket, type TicketGestor } from '../dados/gestor'
import { esquemaStatusTicket } from './painel-gestor'

// Peças do ticket do Gestor (app real: coordenador/ticket/widgets/coordenador_ticket_detalhes_widget.dart; homolog /coordenador/painel/ticket/:id).
//   BlocoSolicitante = avatar de 52, nome 28/36 e as etiquetas da turma e da matrícula.
//   CaixaAtendimento = caixa com borda "#id Atendimento", a etiqueta do status e a linha do tempo do chamado (mais recente em cima).

const turmaPorEntidade = { SENAI: 'Técnico em Eletromecânica 2026/1 INT1', SESI: 'Ensino Médio 2026 - 2ª série A' } as const
export const detalhesTicket = (t: TicketGestor) => ({ matricula: String(2800000 + t.id * 377), turma: turmaPorEntidade[t.entidade] })

export function BlocoSolicitante({ ticket }: { ticket: TicketGestor }) {
  const d = detalhesTicket(ticket)
  return <div className="flex items-start gap-4">
    <AvatarEdu tamanho="bg" tipo="usuario" />
    <div className="flex min-w-0 flex-col items-start gap-1.5">
      <p className="text-[28px] leading-9 text-[#15161F]">{ticket.requisitante}</p>
      <Etiqueta esquema="marca">{d.turma}</Etiqueta>
      <Etiqueta esquema="marca">Matrícula {d.matricula}</Etiqueta>
    </div>
  </div>
}

function linhaDoTempo(t: TicketGestor) {
  const em = (h: string) => `${t.data} às ${h}`
  const itens: { titulo: string; data: string; situacao: 'concluida' | 'atual' }[] = []
  if (t.status === 'resolvido') itens.push({ titulo: 'Atendimento resolvido', data: em('11:40'), situacao: 'concluida' })
  if (t.status === 'fechado') itens.push({ titulo: 'Chamado encerrado por inatividade', data: em('11:40'), situacao: 'concluida' })
  if (t.status === 'encerramento_solicitado' || t.status === 'resolvido') itens.push({ titulo: `Finalização solicitada${t.operador ? ` por ${t.operador}` : ''}`, data: em('11:30'), situacao: 'concluida' })
  if (t.operador) itens.push({ titulo: `Operador assumiu o atendimento por ${t.operador}`, data: em('11:18'), situacao: 'concluida' })
  itens.push(
    { titulo: `Transferido da EducaIA para a fila do setor ${t.setor}`, data: em('11:15'), situacao: 'concluida' },
    { titulo: 'Atendimento iniciado pela EducaIA', data: em('11:11'), situacao: 'concluida' },
    { titulo: 'Chamado aberto pelo solicitante', data: em('11:11'), situacao: 'concluida' },
  )
  itens[0].situacao = 'atual'
  return itens
}

export function CaixaAtendimento({ ticket }: { ticket: TicketGestor }) {
  return <section aria-label={`Atendimento #${ticket.id}`} className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] px-4 py-3">
    <div className="flex items-center justify-between gap-3"><h2 className="text-[22px] leading-7 !font-normal !text-[#15161F]">#{ticket.id} Atendimento</h2><Etiqueta esquema={esquemaStatusTicket[ticket.status]}>{rotuloStatusTicket[ticket.status]}</Etiqueta></div>
    <LinhaDoTempo itens={linhaDoTempo(ticket)} rotulo="Status do atendimento" />
  </section>
}
