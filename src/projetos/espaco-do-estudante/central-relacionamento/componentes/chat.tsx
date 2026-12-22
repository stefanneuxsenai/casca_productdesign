import { Fragment, useEffect, useRef } from 'react'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-new-rounded'
import IconAssumir from '~icons/material-symbols/forum-outline-rounded'
import IconFinalizar from '~icons/material-symbols/done-all-rounded'
import IconTransferir from '~icons/material-symbols/forward-to-inbox-outline-rounded'
import IconHistorico from '~icons/material-symbols/history-rounded'
import IconDetalhes from '~icons/material-symbols/visibility-outline-rounded'
import { cn } from '@/lib/utils'
import { BotaoIcone } from '../../design-system/componentes/acoes'
import { AvatarEdu } from '../../design-system/componentes/avatar'
import { AvatarConversa, CartaoResolvido, MarcaConversa } from '../../design-system/componentes/central-ajuda-conversa'
import { BotaoCheio, BotaoContorno, Etiqueta, type EsquemaEtiqueta } from '../../design-system/componentes/desempenho-conteudo'
import { BalaoMensagem } from '../../design-system/componentes/mensagens-desktop'
import type { ConversaOperador } from '../dados/conversas'
import { textoEvento, type MensagemAtendimento, type TipoEvento } from '../dados/mensagens'

// Chat do atendimento na Central de Relacionamento (app real: operador_chat_app_bar_widget.dart, shared/chat/widgets e tag_status_widget.dart).
//   CabecalhoChatOperador = voltar, avatar, nome do solicitante com a etiqueta "Atendimento #id" e a última mensagem; à direita as ações pelo
//                           status: em fila = Assumir (cheio) e Histórico desativado; em atendimento = Finalizar e Transferência (contorno);
//                           encerrado = só Histórico e Detalhes.
//   ListaMensagens        = separador de dia, balões (sem reação/edição), cartão da EducaIA, nota de transferência, eventos como etiqueta
//                           centralizada (info, aviso, perigo, positivo ou neutra, como o app) e o cartão de avaliação só leitura.
//                           `visao="historico"` (gaveta Histórico de conversa): o solicitante fica à direita e cada balão mostra quem enviou.
//                           `visao="gestor"` (ticket do Gestor, só leitura): operadores e EducaIA à direita com identificação, o solicitante à esquerda.

export function CabecalhoChatOperador({ conversa, onVoltar, onAssumir, onFinalizar, onTransferir, onHistorico, onDetalhes }: {
  conversa: ConversaOperador
  onVoltar: () => void; onAssumir: () => void; onFinalizar: () => void; onTransferir: () => void; onHistorico: () => void; onDetalhes: () => void
}) {
  const s = conversa.status
  const emFila = s === 'aberto'
  const emAtendimento = s === 'em_atendimento' || s === 'aguardando_retorno'
  return <header className="flex items-center gap-3 px-4 py-3">
    <BotaoIcone rotulo="Voltar" estilo="padrao" tamanho="medio" onClick={onVoltar} icone={<IconVoltar aria-hidden />} className="text-[#15161F]" />
    <AvatarEdu tamanho="md" tipo="usuario" />
    <div className="min-w-0 flex-1">
      <div className="flex min-w-0 items-center gap-2"><p className="truncate text-lg leading-6 font-medium text-[#15161F]">{conversa.solicitante}</p><Etiqueta esquema="marca">Atendimento #{conversa.id}</Etiqueta></div>
      <p className="truncate text-xs leading-4 text-[#444655]">{conversa.mensagem}</p>
    </div>
    <div className="flex shrink-0 items-center gap-2">
      {emFila && <BotaoCheio onClick={onAssumir} className="gap-1 [&_svg]:size-[18px]"><IconAssumir aria-hidden />Assumir</BotaoCheio>}
      {emAtendimento && <>
        <BotaoContorno icone={<IconFinalizar aria-hidden />} onClick={onFinalizar}>Finalizar</BotaoContorno>
        <BotaoContorno icone={<IconTransferir aria-hidden />} onClick={onTransferir}>Transferência</BotaoContorno>
      </>}
      <BotaoIcone rotulo="Histórico" onClick={onHistorico} desativado={emFila} icone={<IconHistorico aria-hidden />} />
      <BotaoIcone rotulo="Detalhes" onClick={onDetalhes} icone={<IconDetalhes aria-hidden />} />
    </div>
  </header>
}

const esquemaEvento: Record<TipoEvento, EsquemaEtiqueta> = {
  atendimentoIniciado: 'info', atendimentoAssumido: 'info',
  transferenciaHumano: 'aviso', transferencia: 'aviso', transferenciaCoordenador: 'aviso', atendimentoFinalizado: 'aviso',
  atendimentoNaoResolvido: 'perigo', atendimentoResolvido: 'positivo', atendimentoEncerradoInatividade: 'neutro',
}

function Remetente({ nome, setor, ia, direita }: { nome: string; setor?: string; ia?: boolean; direita?: boolean }) {
  return <div className={cn('flex items-center gap-3', direita && 'flex-row-reverse text-right')}>
    {ia ? <AvatarConversa tipo="ia" /> : <AvatarEdu tamanho="md" tipo="usuario" />}
    <span className="flex flex-col"><span className="text-sm leading-5 font-medium text-[#15161F]">{nome}</span>{setor && <span className="text-xs leading-4 text-[#444655]">{setor}</span>}</span>
  </div>
}

/** Cartão com remetente e texto (EducaIA e nota de transferência). */
function CartaoMensagem({ nome, setor, ia, texto }: { nome: string; setor: string; ia?: boolean; texto: string }) {
  return <div className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-[#F8FAFC] p-4">
    <Remetente nome={nome} setor={setor} ia={ia} />
    <p className="rounded-lg bg-white px-4 py-3 text-base leading-6 text-[#15161F]">{texto}</p>
  </div>
}

export function ListaMensagens({ mensagens, visao = 'chat', className }: { mensagens: MensagemAtendimento[]; visao?: 'chat' | 'historico' | 'gestor'; className?: string }) {
  const fim = useRef<HTMLDivElement>(null)
  useEffect(() => { fim.current?.scrollIntoView({ block: 'end' }) }, [mensagens.length])
  const historico = visao === 'historico'
  return <div className={cn('flex min-h-0 flex-1 flex-col overflow-y-auto rounded-2xl bg-[#F2F4F6] px-5 py-4 [scrollbar-width:none]', className)}>
    <div className="mt-auto flex flex-col gap-4">
      {mensagens.map((m, i) => <Fragment key={m.id}>
        {m.dia !== mensagens[i - 1]?.dia && <MarcaConversa cor="dia">{m.dia}</MarcaConversa>}
        {m.tipo === 'evento' && (m.evento === 'transferencia' || m.evento === 'transferenciaHumano') && <MarcaConversa cor="laranja">{m.texto ?? textoEvento[m.evento]}</MarcaConversa>}
        {m.tipo === 'evento' && m.evento !== 'transferencia' && m.evento !== 'transferenciaHumano' && <div className="flex justify-center"><Etiqueta esquema={esquemaEvento[m.evento]} variante={m.evento === 'atendimentoEncerradoInatividade' ? 'primario' : 'secundario'} className="h-auto max-w-[80%] py-1 text-center whitespace-normal">{m.texto ?? textoEvento[m.evento]}</Etiqueta></div>}
        {m.tipo === 'educaia' && <CartaoMensagem nome="EducaIA" setor="Atendimento IA" ia texto={m.texto} />}
        {m.tipo === 'nota' && <CartaoMensagem nome={m.nome} setor={m.setor} texto={m.texto} />}
        {m.tipo === 'avaliacao' && <div className="mx-auto w-full max-w-[420px]"><CartaoResolvido resposta={m.resposta} /></div>}
        {m.tipo === 'texto' && (() => {
          // Chat: o operador logado à direita e o solicitante à esquerda. Histórico: o solicitante à direita e todos com identificação.
          const direita = visao === 'gestor' ? m.de === 'operador' : historico ? m.de === 'solicitante' : !!m.eu
          const identificar = historico || (m.de === 'operador' && (visao === 'gestor' || !m.eu))
          return <div className={cn('flex flex-col gap-2', direita ? 'items-end' : 'items-start')}>
            {identificar && <Remetente nome={m.nome} setor={m.de === 'solicitante' ? 'Solicitante' : m.setor} ia={m.nome === 'EducaIA'} direita={direita} />}
            <BalaoMensagem lado={direita ? 'direita' : 'esquerda'} texto={m.texto} hora={m.hora} visto semAcoes />
          </div>
        })()}
      </Fragment>)}
      <div ref={fim} />
    </div>
  </div>
}
