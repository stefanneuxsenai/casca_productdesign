import type { ReactNode } from 'react'
import { AvatarEdu } from '../../design-system/componentes/avatar'
import { CabecalhoFolha } from '../../design-system/componentes/cabecalhos'
import { CampoLeitura } from '../../design-system/componentes/central-ajuda-conversa'
import { Etiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { LinhaDoTempo } from '../../design-system/componentes/etapas'
import { SideSheetModal } from '../../design-system/componentes/sheets'
import { detalhesDe, linhaDoTempoDe, type ConversaOperador } from '../dados/conversas'
import { operadorAtual, type MensagemAtendimento } from '../dados/mensagens'
import { ListaMensagens } from './chat'

// Gavetas da Central de Relacionamento (endDrawer do app, 570px, desde o topo da tela).
//   GavetaCentral        = SideSheetModal de 570 com o cabeçalho de folha (título e fechar) e o conteúdo rolando.
//   CabecalhoSolicitante = avatar de 52, nome 28/36 e as etiquetas da matrícula e da turma (Detalhes, Transferir conversa).
//   GavetaDetalhes       = Detalhes do atendimento: solicitante, caixa "Status da conversa" (linha do tempo) e os campos Assunto, Setor e Mensagem.
//   GavetaHistorico      = Histórico de conversa: as mensagens na visão do histórico (solicitante à direita, todos identificados).

export function GavetaCentral({ aberto, onFechar, titulo, children }: { aberto: boolean; onFechar: () => void; titulo: string; children: ReactNode }) {
  return <SideSheetModal aberto={aberto} onFechar={onFechar} titulo={titulo} largura={570} semCabecalho>
    <CabecalhoFolha titulo={titulo} onFechar={onFechar} className="shrink-0" />
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 [scrollbar-width:none]">{children}</div>
  </SideSheetModal>
}

export function CabecalhoSolicitante({ conversa }: { conversa: ConversaOperador }) {
  const d = detalhesDe(conversa)
  return <div className="flex items-start gap-4">
    <AvatarEdu tamanho="bg" tipo="usuario" />
    <div className="flex min-w-0 flex-col items-start gap-1.5">
      <p className="text-[28px] leading-9 text-[#15161F]">{conversa.solicitante}</p>
      <Etiqueta esquema="marca">Matrícula {d.matricula}</Etiqueta>
      <Etiqueta esquema="marca">{d.turma}</Etiqueta>
    </div>
  </div>
}

export function GavetaDetalhes({ conversa, onFechar }: { conversa: ConversaOperador | null; onFechar: () => void }) {
  const d = conversa && detalhesDe(conversa)
  return <GavetaCentral aberto={!!conversa} onFechar={onFechar} titulo="Detalhes do atendimento">
    {conversa && d && <div className="flex flex-col gap-6">
      <CabecalhoSolicitante conversa={conversa} />
      <section aria-label="Status da conversa" className="rounded-xl border border-[#E1E7F8] px-4 py-3">
        <h3 className="mb-2 text-base leading-6 !font-medium !text-[#15161F]">Status da conversa</h3>
        <LinhaDoTempo itens={linhaDoTempoDe(conversa, operadorAtual.nome)} rotulo="Status da conversa" />
      </section>
      <div className="flex flex-col gap-4">
        <CampoLeitura rotulo="Assunto" valor={d.assunto} />
        <CampoLeitura rotulo="Setor*" valor={conversa.setor} />
        <CampoLeitura rotulo="Mensagem" valor={conversa.mensagem} alto />
      </div>
    </div>}
  </GavetaCentral>
}

export function GavetaHistorico({ aberto, mensagens, onFechar }: { aberto: boolean; mensagens: MensagemAtendimento[]; onFechar: () => void }) {
  return <GavetaCentral aberto={aberto} onFechar={onFechar} titulo="Histórico de conversa">
    {mensagens.length === 0
      ? <p className="py-10 text-center text-sm leading-5 text-[#444655]">Nenhuma mensagem no histórico</p>
      : <ListaMensagens mensagens={mensagens} visao="historico" className="border border-[#E1E7F8]" />}
  </GavetaCentral>
}
