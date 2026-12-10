import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconLida from '~icons/material-symbols/done-all-rounded'
import IconEditar from '~icons/material-symbols/border-color-rounded'
import IconOculta from '~icons/material-symbols/visibility-off-rounded'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconCerto from '~icons/material-symbols/check-rounded'
import IconImagem from '~icons/material-symbols/image-outline-rounded'
import IconVideo from '~icons/material-symbols/movie-outline-rounded'
import IconMic from '~icons/material-symbols/mic-outline-rounded'
import IconPdf from '~icons/material-symbols/picture-as-pdf-outline-rounded'
import IconEnviar from '~icons/material-symbols/send-rounded'
import IconAviso from '~icons/material-symbols/error-rounded'
import { Ilustracao } from '../ilustracoes/ilustracao'
import { AvatarEdu } from './avatar'
import { BadgeReacaoEmoji, BotaoMaisPontos, MenuReacoesEmoji } from './reacoes'
// Peças da tela Mensagens do Responsável na versão desktop (Figma ↳ Responsável › Mensagens, seção 96950:108500, quadros 1440x960):
//   ChipPilulaFiltro      = Assistive_Chip da lista: pílula de 32px com contorno #E1E7F8 e rótulo 14/20 Medium na cor principal; ligado (State=Pressed)
//                           ganha o fundo `--edu-p-100`.
//   FiltroDependente      = "Todos dependentes ▾" (14/20 Medium, seta de 24px) que abre um menu com os dependentes.
//   TituloListaConversas  = List_Block_Tittle: "CONVERSAS" (12 Bold maiúsculo) e o total em 12.
//   AreaMensagensVazia    = cartão branco (raio 12) com a ilustração e o texto 16/24 #8B8B97: "Nenhuma conversa selecionada" (Empty_MessageBallon 164px)
//                           ou "Você ja leu todas as mensagens" (Empty_Message 170px, filtro Não lidas sem resultado).
//   CabecalhoChatDesktop  = Top_Chat_Desktop_State-Layer: avatar de 32px, nome 16/24 Bold, cargo 12/16, "Ver perfil" (link na cor principal) e,
//                           fora do expediente, a faixa #FFE8CD "❗ Fora do expediente".
//   ItemContatoConversa   = linha de "Nova conversa" (variante Search): avatar de 32px, nome e tags dos dependentes que o docente atende.
//   CampoMensagemDesktop  = Input_Message_desktop: botões de imagem, vídeo, áudio e PDF (só visuais), pílula "Escrever mensagem" de 36px e o botão enviar.
export function ChipPilulaFiltro({ rotulo, selecionado, onClick }: { rotulo: string; selecionado?: boolean; onClick?: () => void }) {
  return <button type="button" aria-pressed={!!selecionado} onClick={onClick}
    className={cn('inline-flex h-8 items-center justify-center rounded-full border border-[#E1E7F8] px-4 text-sm leading-5 font-medium text-[var(--edu-p-600)] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]', selecionado ? 'bg-[var(--edu-p-100)]' : 'bg-white hover:bg-[#F8FAFC]')}>{rotulo}</button>
}
export function FiltroDependente({ valor, opcoes, onChange }: { valor: string; opcoes: { id: string; rotulo: string }[]; onChange: (id: string) => void }) {
  const [aberto, setAberto] = useState(false)
  const raiz = useRef<HTMLDivElement>(null)
  const idMenu = useId()
  useEffect(() => {
    if (!aberto) return
    const fora = (e: MouseEvent) => { if (!raiz.current?.contains(e.target as Node)) setAberto(false) }
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') setAberto(false) }
    document.addEventListener('mousedown', fora)
    document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('mousedown', fora); document.removeEventListener('keydown', tecla) }
  }, [aberto])
  const atual = opcoes.find((o) => o.id === valor) ?? opcoes[0]
  return <div ref={raiz} className="relative">
    <button type="button" aria-haspopup="listbox" aria-expanded={aberto} aria-controls={idMenu} onClick={() => setAberto((a) => !a)}
      className="flex items-center rounded-md py-1 text-sm leading-5 font-medium text-[#15161F] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">{atual.rotulo}<IconSeta className={cn('size-6 transition-transform', aberto && 'rotate-180')} aria-hidden /></button>
    {aberto && <ul id={idMenu} role="listbox" aria-label="Filtrar por dependente" className="absolute top-full left-0 z-20 mt-1 w-[220px] rounded bg-[#EDEFF1] py-2 shadow-[0_2px_6px_2px_rgba(0,0,0,0.15),0_1px_2px_rgba(0,0,0,0.3)]">
      {opcoes.map((o) => <li key={o.id} role="option" aria-selected={o.id === valor}><button type="button" onClick={() => { onChange(o.id); setAberto(false) }}
        className="flex h-10 w-full items-center justify-between px-4 text-left text-base leading-6 text-[#15161F] hover:bg-[#E1E3E5] focus-visible:bg-[#E1E3E5] focus-visible:outline-none">{o.rotulo}{o.id === valor && <IconCerto className="size-5 text-[var(--edu-p-600)]" aria-hidden />}</button></li>)}
    </ul>}
  </div>
}
export function TituloListaConversas({ titulo, numero }: { titulo: string; numero?: number }) {
  return <div className="flex items-center gap-2 px-4 py-2 text-[#444655]"><h2 className="text-xs font-bold uppercase">{titulo}</h2>{numero !== undefined && <span className="text-xs leading-4">{numero}</span>}</div>
}
export function AreaMensagensVazia({ tipo = 'sem-selecao', className }: { tipo?: 'sem-selecao' | 'sem-nao-lidas'; className?: string }) {
  return <div className={cn('flex flex-1 flex-col items-center justify-center gap-4 rounded-xl bg-white py-6', className)}>
    <Ilustracao nome={tipo === 'sem-selecao' ? 'vazio-conversa' : 'vazio-mensagem'} tamanho={tipo === 'sem-selecao' ? 164 : 170} />
    <p className="text-base leading-6 text-[#8B8B97]">{tipo === 'sem-selecao' ? 'Nenhuma conversa selecionada' : 'Você ja leu todas as mensagens'}</p>
  </div>
}
export function CabecalhoChatDesktop({ nome, cargo, foto, foraExpediente, onVerPerfil }: { nome: string; cargo?: string; foto?: string; foraExpediente?: boolean; onVerPerfil?: () => void }) {
  return <header className="flex flex-col gap-2">
    <div className="flex items-center justify-between gap-4 px-6 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <AvatarEdu tamanho="sm" tipo={foto ? 'imagem' : 'letra'} src={foto} letra={nome} alt={nome} />
        <div className="min-w-0"><p className="truncate text-base leading-6 font-bold text-[#15161F]">{nome}</p>{cargo && <p className="text-xs leading-4 text-[#444655]">{cargo}</p>}</div>
      </div>
      {onVerPerfil && <button type="button" onClick={onVerPerfil} className="rounded-full px-2 py-1 text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none hover:bg-[var(--edu-p-100)] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">Ver perfil</button>}
    </div>
    {foraExpediente && <p className="mx-6 flex items-center gap-1 rounded bg-[#FFE8CD] px-6 py-2 text-sm leading-5 font-bold text-[#444655]"><IconAviso className="size-4 text-[#D41F1F]" aria-hidden />Fora do expediente</p>}
  </header>
}
// ItemContatoConversa = List_Message_Line_Item_Perfil (Variant=Search): avatar de 32px, nome 16/24 e as tags dos dependentes (chips 14/20 com avatar de 18px).
export function ItemContatoConversa({ nome, filhos, selecionado, onClick }: { nome: string; filhos: { nome: string; src?: string }[]; selecionado?: boolean; onClick?: () => void }) {
  return <button type="button" onClick={onClick} aria-current={selecionado ? 'true' : undefined}
    className={cn('relative flex w-full items-center gap-3 px-4 py-2 text-left transition-colors outline-none focus-visible:bg-[#F2F4F6]', selecionado ? 'bg-[#F2F4F6]' : 'bg-white hover:bg-[#F8FAFC]')}>
    <AvatarEdu tamanho="sm" tipo="usuario" />
    <span className="flex min-w-0 flex-1 flex-col border-b border-[#E1E7F8] pb-2">
      <span className="truncate text-base leading-6 text-[#15161F]">{nome}</span>
      <span className="flex gap-2 overflow-x-auto">{filhos.map((f) => <span key={f.nome} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F8FAFC] py-0.5 pr-1 pl-0.5 text-sm leading-5 text-[#444655]"><img src={f.src} alt="" className="size-[18px] rounded-full bg-[#E1E3E5] object-cover" />{f.nome}</span>)}</span>
    </span>
  </button>
}
function BotaoIconeCampo({ rotulo, children, aoClicar }: { rotulo: string; children: ReactNode; aoClicar?: () => void }) {
  return <button type="button" aria-label={rotulo} onClick={aoClicar} title={aoClicar ? rotulo : `${rotulo} (apenas visual no protótipo)`} className="grid size-10 place-items-center rounded-full text-[var(--edu-p-600)] outline-none hover:bg-[var(--edu-p-100)] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] [&_svg]:size-6">{children}</button>
}
export function CampoMensagemDesktop({ valor, onChange, onEnviar, editando, onCancelarEdicao, className }: { valor: string; onChange: (v: string) => void; onEnviar: () => void; /** Modo de edição: [x] no lugar dos anexos e confirmar no lugar de enviar. */ editando?: boolean; onCancelarEdicao?: () => void; className?: string }) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { if (editando) ref.current?.focus() }, [editando])
  return <form className={cn('flex items-center gap-4 px-4 py-3', className)} onSubmit={(e) => { e.preventDefault(); onEnviar() }}>
    {editando
      ? <BotaoIconeCampo rotulo="Cancelar edição" aoClicar={onCancelarEdicao}><IconFechar /></BotaoIconeCampo>
      : <div className="flex items-center"><BotaoIconeCampo rotulo="Enviar imagem"><IconImagem /></BotaoIconeCampo><BotaoIconeCampo rotulo="Enviar vídeo"><IconVideo /></BotaoIconeCampo><BotaoIconeCampo rotulo="Gravar áudio"><IconMic /></BotaoIconeCampo><BotaoIconeCampo rotulo="Enviar PDF"><IconPdf /></BotaoIconeCampo></div>}
    <input ref={ref} value={valor} onChange={(e) => onChange(e.target.value)} placeholder="Escrever mensagem" aria-label={editando ? 'Editar mensagem' : 'Escrever mensagem'} enterKeyHint="send"
      onKeyDown={(e) => { if (e.key === 'Escape' && editando) onCancelarEdicao?.() }}
      className={cn('h-9 min-w-0 flex-1 rounded-[28px] border bg-white px-4 text-sm leading-5 text-[#15161F] outline-none placeholder:text-[#757687] focus:border-[var(--edu-p-600)]', editando ? 'border-[var(--edu-p-600)]' : 'border-[#E1E7F8]')} />
    <button type="submit" aria-label={editando ? 'Confirmar edição' : 'Enviar mensagem'} className="grid size-10 place-items-center rounded-full bg-[var(--edu-p-600)] text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] focus-visible:ring-offset-2">{editando ? <IconCerto className="size-6" aria-hidden /> : <IconEnviar className="size-6" aria-hidden />}</button>
  </form>
}
// BalaoMensagem = Message_Type_Balloon (Figma 98089:127127): recebida branca com raio 12/12/12/4, enviada na cor principal com raio 12/12/4/12; padding 8,
// texto 16/24, rodapé com hora 12/16 (recebida #8B8B97, enviada branca a 70%). "Editada" vem antes da hora. Enviada mostra check (enviada) ou
// check duplo (lida), como no app real. Ao passar o mouse (ou focar) aparecem a reação (Badge_React_Emoji) e, nas enviadas, "Mais opções" (Editar e
// Ocultar, 206px). A reação escolhida fica na borda de baixo do balão. Mensagem oculta vira "Esta mensagem foi ocultada".
export const emojisMensagem = ['❤', '😂', '😍', '🎉', '😮']
export function BalaoMensagem({ lado, texto, hora, visto, editada, oculta, reacao, onReagir, onEditar, onOcultar }: {
  lado: 'esquerda' | 'direita'; texto: string; hora: string; visto?: boolean; editada?: boolean; oculta?: boolean; reacao?: string
  onReagir?: (emoji: string) => void; onEditar?: () => void; onOcultar?: () => void
}) {
  const direita = lado === 'direita'
  const [painel, setPainel] = useState<'reacao' | 'opcoes' | null>(null)
  const raiz = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!painel) return
    const fora = (e: MouseEvent) => { if (!raiz.current?.contains(e.target as Node)) setPainel(null) }
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') setPainel(null) }
    document.addEventListener('mousedown', fora)
    document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('mousedown', fora); document.removeEventListener('keydown', tecla) }
  }, [painel])
  const pode = !oculta
  return <div ref={raiz} data-lado={lado} className={cn('group/msg relative flex max-w-[78%] items-center gap-2', direita ? 'flex-row-reverse self-end' : 'self-start', reacao && 'mb-3')}>
    <div className={cn('relative flex min-w-[96px] flex-col gap-1 p-2', direita ? 'rounded-[12px_12px_4px_12px] bg-[var(--edu-p-600)] text-white' : 'rounded-[12px_12px_12px_4px] bg-white text-[#15161F]', oculta && '!bg-[#E1E3E5] !text-[#444655] italic')}>
      <p className="text-base leading-6 break-words whitespace-pre-wrap">{oculta ? <span className="flex items-center gap-2"><IconOculta className="size-5 shrink-0" aria-hidden />Esta mensagem foi ocultada</span> : texto}</p>
      <div className="flex items-center justify-between gap-3 text-xs leading-4">
        <span className={direita ? 'text-white/70' : 'text-[#8B8B97]'}>{editada && !oculta ? 'Editada · ' : ''}{hora}</span>
        {direita && !oculta && (visto ? <IconLida className="size-4 text-white" aria-label="Lida" /> : <IconCerto className="size-4 text-white/70" aria-label="Enviada" />)}
      </div>
      {reacao && !oculta && <span className={cn('absolute -bottom-3', direita ? 'left-3' : 'right-3')}><BadgeReacaoEmoji tipo="primaria" emoji={reacao} rotulo={`Reação ${reacao}`} onClick={() => onReagir?.(reacao)} /></span>}
    </div>
    {pode && <div className={cn('flex items-center gap-1 transition-opacity', painel ? 'opacity-100' : 'opacity-0 group-hover/msg:opacity-100 group-focus-within/msg:opacity-100')}>
      <BadgeReacaoEmoji onClick={() => setPainel((p) => (p === 'reacao' ? null : 'reacao'))} rotulo="Reagir à mensagem" />
      {direita && <BotaoMaisPontos onClick={() => setPainel((p) => (p === 'opcoes' ? null : 'opcoes'))} rotulo="Mais opções da mensagem" />}
    </div>}
    {painel === 'reacao' && <MenuReacoesEmoji emojis={emojisMensagem} onEscolher={(e) => { onReagir?.(e); setPainel(null) }} className={cn('absolute bottom-full z-20 mb-2', direita ? 'right-0' : 'left-0')} />}
    {painel === 'opcoes' && <ul role="menu" aria-label="Opções da mensagem" className="absolute top-full right-0 z-20 mt-1 w-[206px] rounded bg-[#EDEFF1] py-2 shadow-[0_2px_6px_2px_rgba(0,0,0,0.15),0_1px_2px_rgba(0,0,0,0.3)]">
      <li role="none"><button type="button" role="menuitem" onClick={() => { setPainel(null); onEditar?.() }} className="flex h-14 w-full items-center gap-4 px-4 text-left text-base leading-6 text-[#15161F] outline-none hover:bg-[#E1E3E5] focus-visible:bg-[#E1E3E5]"><IconEditar className="size-6" aria-hidden />Editar</button></li>
      <li role="none"><button type="button" role="menuitem" onClick={() => { setPainel(null); onOcultar?.() }} className="flex h-14 w-full items-center gap-4 px-4 text-left text-base leading-6 text-[#15161F] outline-none hover:bg-[#E1E3E5] focus-visible:bg-[#E1E3E5]"><IconOculta className="size-6" aria-hidden />Ocultar</button></li>
    </ul>}
  </div>
}
// ModalConfirmarDesktop = [template] Modal_Delete (Figma 96950:108759): 570px, raio 16, padding 24, título 22/28 Bold, texto 16/24 e dois botões
// de 40px lado a lado (Cancelar com contorno, confirmar na cor principal).
export function ModalConfirmarDesktop({ aberto, titulo, texto, rotuloConfirmar, onFechar, onConfirmar }: { aberto: boolean; titulo: string; texto: ReactNode; rotuloConfirmar: string; onFechar: () => void; onConfirmar: () => void }) {
  const caixa = useRef<HTMLDivElement>(null)
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} className="fixed top-1/2 left-1/2 z-50 flex w-[570px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-6 rounded-2xl bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
        <div className="flex flex-col gap-4">
          <DialogPrimitive.Title className="text-[22px] leading-7 !font-bold !text-[#15161F]">{titulo}</DialogPrimitive.Title>
          <DialogPrimitive.Description className="text-base leading-6 text-[#15161F]">{texto}</DialogPrimitive.Description>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onFechar} className="h-10 flex-1 rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none hover:bg-[var(--edu-p-100)] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">Cancelar</button>
          <button type="button" onClick={onConfirmar} className="h-10 flex-1 rounded-full bg-[var(--edu-p-600)] px-4 text-sm leading-5 font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] focus-visible:ring-offset-2">{rotuloConfirmar}</button>
        </div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}