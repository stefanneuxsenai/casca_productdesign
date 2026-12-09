import { useState } from 'react'
import { cn } from '@/lib/utils'
import IconReacao from '~icons/material-symbols/add-reaction-outline-rounded'
import IconPontos from '~icons/material-symbols/more-horiz-rounded'
import IconLido from '~icons/material-symbols/done-all-rounded'
import IconVisualizar from '~icons/material-symbols/check-rounded'
// Reações e entrega das mensagens (Figma Inputs).
//   BadgeReacaoEmoji  = Badge_React_Emoji: círculo #E1E3E5 (padding 6) com o ícone de adicionar reação (padrao) ou o emoji de 16px (primaria).
//   BotaoMaisPontos   = Buttom_More_Dots: 30x30 com "..." sobre degradê radial; padrao branco (raio 16) e `destaque` primário (só o canto superior direito arredondado).
//   BotaoVisualizarEntrega = Button_View_Delivery: pílula branca com contorno #E1E7F8; "Visualizado" (done_all, #8B8B97) ou ativo "Visualizar" (check, #1932D4).
//   MenuReacoesEmoji  = DropdownDesktop_Interaction_Emoji: pílula branca com sombra e 5 emojis; o emoji sob o mouse ou foco cresce.
export function BadgeReacaoEmoji({ tipo = 'padrao', emoji = '👍', onClick, rotulo }: { tipo?: 'padrao' | 'primaria'; emoji?: string; onClick?: () => void; rotulo?: string }) {
  const nome = rotulo ?? (tipo === 'padrao' ? 'Adicionar reação' : `Reação ${emoji}`)
  const corpo = tipo === 'padrao' ? <IconReacao className="size-4 text-[#8B8B97]" /> : <span aria-hidden className="grid size-4 place-items-center text-sm leading-4">{emoji}</span>
  const classe = 'inline-flex items-center justify-center rounded-full bg-[#E1E3E5] p-1.5'
  return onClick ? <button type="button" aria-label={nome} onClick={onClick} className={classe}>{corpo}</button> : <span role="img" aria-label={nome} className={classe}>{corpo}</span>
}
export function BotaoMaisPontos({ destaque, onClick, rotulo = 'Mais opções' }: { destaque?: boolean; onClick?: () => void; rotulo?: string }) {
  return <button type="button" aria-label={rotulo} onClick={onClick} className={cn('grid size-[30px] place-items-center', destaque ? 'rounded-tr-2xl text-white' : 'rounded-2xl text-[#444655]')}
    style={{ background: destaque ? 'radial-gradient(circle at 50% 50%, var(--edu-p-600) 42%, transparent 100%)' : 'radial-gradient(circle at 50% 50%, #fff 42%, rgba(255,255,255,0) 100%)' }}>
    <IconPontos className="size-6" />
  </button>
}
export function BotaoVisualizarEntrega({ ativo, onClick }: { ativo?: boolean; onClick?: () => void }) {
  const corpo = <>{ativo ? <IconVisualizar className="size-4" /> : <IconLido className="size-4" />}<span className="text-xs leading-4 tracking-[0.4px]">{ativo ? 'Visualizar' : 'Visualizado'}</span></>
  const classe = cn('inline-flex items-center justify-center gap-0.5 rounded-[28px] border border-[#E1E7F8] bg-white px-1 py-px', ativo ? 'text-[var(--edu-p-600)]' : 'text-[#8B8B97]')
  return ativo || onClick ? <button type="button" onClick={onClick} className={classe}>{corpo}</button> : <span className={classe}>{corpo}</span>
}
export const emojisReacao = ['❤️', '😂', '😍', '🎉', '😮']
export function MenuReacoesEmoji({ emojis = emojisReacao, onEscolher, className }: { emojis?: string[]; onEscolher?: (emoji: string) => void; className?: string }) {
  const [alvo, setAlvo] = useState<number | null>(null)
  return <div role="menu" aria-label="Reagir" className={cn('inline-flex h-16 items-center gap-3 rounded-[28px] bg-white px-5 shadow-[0_2px_10px_rgba(21,22,31,0.18)]', className)}>
    {emojis.map((e, i) => <button key={e} type="button" role="menuitem" aria-label={`Reagir com ${e}`} onMouseEnter={() => setAlvo(i)} onMouseLeave={() => setAlvo(null)} onFocus={() => setAlvo(i)} onBlur={() => setAlvo(null)} onClick={() => onEscolher?.(e)}
      className="grid size-9 place-items-center transition-transform duration-150 outline-none" style={{ transform: alvo === i ? 'scale(1.6)' : undefined }}><span aria-hidden className="text-2xl leading-none">{e}</span></button>)}
  </div>
}
