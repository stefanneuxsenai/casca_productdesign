import { useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { avisarCentral } from '../componentes/feedback-central'
import IconVoltar from '~icons/material-symbols/arrow-back-rounded'
import IconTransferir from '~icons/material-symbols/forward-to-inbox-outline-rounded'
import IconHistorico from '~icons/material-symbols/history-rounded'
import IconImprimir from '~icons/material-symbols/print-outline-rounded'
import { BotaoIcone } from '../../design-system/componentes/acoes'
import { AvatarEdu } from '../../design-system/componentes/avatar'
import { CampoLeitura } from '../../design-system/componentes/central-ajuda-conversa'
import { BotaoContorno } from '../../design-system/componentes/desempenho-conteudo'
import { ListaMensagens } from '../componentes/chat'
import { GavetaHistorico } from '../componentes/gavetas'
import { BlocoSolicitante, CaixaAtendimento } from '../componentes/ticket-gestor'
import { TelaCentral } from '../componentes/tela-central'
import { ModalTransferirGestor } from '../componentes/transferir-gestor'
import { transferirTicket, useEstadoGestor } from '../dados/estado-gestor'
import { useDR } from '../dr'
import { rotasCentral } from '../rotas'

// Ticket do Gestor (app real: coordenador/ticket/coordenador_ticket_screen.dart; homolog /coordenador/painel/ticket/:id), aberto pelo olho da tabela
// ou por uma conversa das mensagens do operador (?operador=, e o voltar retorna para elas).
// Barra lateral: voltar e "Operador", o solicitante (turma e matrícula), a caixa "#id Atendimento" com o status e a linha do tempo, os campos
// Setor, Assunto e Mensagem e "Imprimir atendimento" (simulado). Ao lado, o chat só leitura: cabeçalho com o operador ("Operador - Setor"),
// Transferência (em fila ou em atendimento; modal com setor e operador) e EducaIA (gaveta Histórico de conversa).

export default function TicketGestor() {
  const navigate = useNavigate()
  const dr = useDR()
  const [params] = useSearchParams()
  const { tickets, mensagens } = useEstadoGestor()
  const [transferir, setTransferir] = useState(false)
  const [historico, setHistorico] = useState(false)
  const ticket = tickets.find((t) => t.id === Number(params.get('id')))
  const operadorId = params.get('operador')
  if (!ticket) return <Navigate to={rotasCentral.gestorAcompanhamento} replace />
  const voltar = () => navigate(operadorId ? `${rotasCentral.gestorMensagensOperador}?id=${operadorId}` : rotasCentral.gestorAcompanhamento)
  const transferivel = ticket.status === 'aberto' || ticket.status === 'em_atendimento'
  const msgs = mensagens[ticket.id] ?? []

  return <TelaCentral ativo="acompanhamento" subperfil="gestor">
    <aside aria-label="Detalhes do atendimento" className="flex w-[clamp(432px,37.6vw,542px)] shrink-0 flex-col bg-white">
      <div className="flex shrink-0 items-center gap-4 border-b border-[#E1E7F8] px-4 py-3">
        <BotaoIcone rotulo={operadorId ? 'Voltar para as mensagens do operador' : 'Voltar para o acompanhamento'} tamanho="medio" onClick={voltar} icone={<IconVoltar aria-hidden />} />
        <h1 className="text-lg leading-6 !font-medium !text-[#15161F]">Operador</h1>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-4 [scrollbar-width:none]">
        <BlocoSolicitante ticket={ticket} />
        <CaixaAtendimento ticket={ticket} />
        <div className="flex flex-col gap-4">
          <CampoLeitura rotulo="Setor*" valor={ticket.setor} />
          <CampoLeitura rotulo="Assunto" valor={ticket.assunto} />
          <CampoLeitura rotulo="Mensagem" valor={ticket.mensagem} alto />
        </div>
      </div>
      <div className="shrink-0 border-t border-[#E1E7F8] p-4">
        <BotaoContorno icone={<IconImprimir aria-hidden />} onClick={() => avisarCentral({ tipo: 'positivo', titulo: 'Impressão simulada', texto: `Atendimento #${ticket.id}` })} className="w-full">Imprimir atendimento</BotaoContorno>
      </div>
    </aside>
    <main className="flex min-w-0 flex-1 flex-col px-8 py-6">
      <section aria-label={`Conversa do atendimento #${ticket.id}`} className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl bg-white">
        <header className="flex items-center gap-3 px-4 py-3">
          <AvatarEdu tamanho="md" tipo="usuario" />
          <div className="min-w-0 flex-1"><p className="truncate text-lg leading-6 font-medium text-[#15161F]">{ticket.operador ?? 'Sem operador'}</p><p className="truncate text-xs leading-4 text-[#444655]">{ticket.operador ? `Operador - ${ticket.setor}` : `Fila do setor ${ticket.setor}`}</p></div>
          <div className="flex shrink-0 items-center gap-2">
            {transferivel && <BotaoContorno icone={<IconTransferir aria-hidden />} onClick={() => setTransferir(true)}>Transferência</BotaoContorno>}
            <BotaoContorno icone={<IconHistorico aria-hidden />} onClick={() => setHistorico(true)}>EducaIA</BotaoContorno>
          </div>
        </header>
        <ListaMensagens key={ticket.id} mensagens={msgs} visao="gestor" className="mx-2 mb-2" />
      </section>
    </main>
    <ModalTransferirGestor dr={dr} ticket={transferir ? ticket : null} onFechar={() => setTransferir(false)} onTransferir={(setor, operador) => {
      transferirTicket(ticket.id, setor, operador)
      setTransferir(false)
      avisarCentral({ tipo: 'positivo', titulo: 'Conversa transferida!', texto: 'O chamado foi transferido com sucesso.' })
    }} />
    <GavetaHistorico aberto={historico} mensagens={msgs} onFechar={() => setHistorico(false)} />
  </TelaCentral>
}
