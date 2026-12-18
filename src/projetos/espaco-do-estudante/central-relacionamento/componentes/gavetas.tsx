import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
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

export function GavetaCentral({ aberto, onFechar, titulo, rodape, children }: { aberto: boolean; onFechar: () => void; titulo: string; /** Barra fixa embaixo (botões do formulário). */ rodape?: ReactNode; children: ReactNode }) {
  return <SideSheetModal aberto={aberto} onFechar={onFechar} titulo={titulo} largura={570} semCabecalho>
    <CabecalhoFolha titulo={titulo} onFechar={onFechar} className="shrink-0" />
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 [scrollbar-width:none]">{children}</div>
    {rodape && <div className="shrink-0 border-t border-[#E1E7F8] bg-white px-4 py-4">{rodape}</div>}
  </SideSheetModal>
}

/** Campo de texto com o rótulo fixo em cima e a dica dentro (CPF, RNM e Matrícula do Iniciar conversa), no visual dos campos flutuantes do EE. */
export function CampoRotulado({ rotulo, valor, onChange, placeholder, inputMode }: { rotulo: string; valor: string; onChange: (v: string) => void; placeholder?: string; inputMode?: 'text' | 'numeric' }) {
  return <label className="flex flex-col rounded-lg bg-[#F2F4F6] px-3 py-1.5 focus-within:ring-2 focus-within:ring-[var(--edu-p-600)]"><span className="text-[11px] leading-4 tracking-[0.4px] text-[#15161F]">{rotulo}</span>
    <input value={valor} inputMode={inputMode} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} aria-label={rotulo} className="min-h-6 w-full min-w-0 bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#8B8B97]" />
  </label>
}

/** Botões do rodapé das gavetas (contorno e cheio, 40px, como os modais do EE). */
export function BotaoRodape({ children, onClick, cheio, desativado }: { children: ReactNode; onClick: () => void; cheio?: boolean; desativado?: boolean }) {
  return <button type="button" onClick={onClick} disabled={desativado} className={cn('h-10 flex-1 rounded-full px-4 text-sm leading-5 font-medium outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] disabled:bg-[#E1E3E5] disabled:text-[#8B8B97]',
    cheio ? 'bg-[var(--edu-p-600)] text-white focus-visible:ring-offset-2' : 'border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] hover:bg-[var(--edu-p-100)] disabled:border-transparent')}>{children}</button>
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
