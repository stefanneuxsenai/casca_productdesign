import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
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
function BotaoIconeCampo({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return <button type="button" aria-label={rotulo} title={`${rotulo} (apenas visual no protótipo)`} className="grid size-10 place-items-center rounded-full text-[var(--edu-p-600)] outline-none hover:bg-[var(--edu-p-100)] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] [&_svg]:size-6">{children}</button>
}
export function CampoMensagemDesktop({ valor, onChange, onEnviar, className }: { valor: string; onChange: (v: string) => void; onEnviar: () => void; className?: string }) {
  return <form className={cn('flex items-center gap-4 px-4 py-3', className)} onSubmit={(e) => { e.preventDefault(); onEnviar() }}>
    <div className="flex items-center"><BotaoIconeCampo rotulo="Enviar imagem"><IconImagem /></BotaoIconeCampo><BotaoIconeCampo rotulo="Enviar vídeo"><IconVideo /></BotaoIconeCampo><BotaoIconeCampo rotulo="Gravar áudio"><IconMic /></BotaoIconeCampo><BotaoIconeCampo rotulo="Enviar PDF"><IconPdf /></BotaoIconeCampo></div>
    <input value={valor} onChange={(e) => onChange(e.target.value)} placeholder="Escrever mensagem" aria-label="Escrever mensagem" enterKeyHint="send"
      className="h-9 min-w-0 flex-1 rounded-[28px] border border-[#E1E7F8] bg-white px-4 text-sm leading-5 text-[#15161F] outline-none placeholder:text-[#757687] focus:border-[var(--edu-p-600)]" />
    <button type="submit" aria-label="Enviar mensagem" className="grid size-10 place-items-center rounded-full bg-[var(--edu-p-600)] text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] focus-visible:ring-offset-2"><IconEnviar className="size-6" aria-hidden /></button>
  </form>
}
