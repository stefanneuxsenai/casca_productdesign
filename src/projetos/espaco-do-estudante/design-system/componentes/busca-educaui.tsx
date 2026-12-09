import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import IconBusca from '~icons/material-symbols/search-rounded'
import IconLimpar from '~icons/material-symbols/close-rounded'
// Busca do EducaUI (Figma Search).
//   BarraBusca  = Search_Bar: pílula #EAEFF3 de 38px (`grande`: 56px) com lupa azul, texto e X de limpar; `avatar` põe o círculo da pessoa à direita
//                 (rosa claro ou azul cheio); `tom` branco ou escuro (#DADDE3) para fundos diferentes.
//   BuscaVidro  = container de vidro (Search_Simple_AI): pílula de 328px, branco a 30%, lupa e texto brancos, para o cabeçalho azul.
//   VisaoBusca  = Search_View: campo com linha embaixo e a lista de resultados (avatar, item e apoio); `variante` modal (cantos de 28) ou tela-cheia.
export function BarraBusca({ valor, onChange, placeholder = 'Buscar', grande, avatar, tom = 'padrao', contorno, onLimpar, className }: {
  valor: string; onChange: (v: string) => void; placeholder?: string; grande?: boolean; avatar?: { letra: string; tom?: 'rosa' | 'azul' }; tom?: 'padrao' | 'branco' | 'escuro'; contorno?: boolean; onLimpar?: () => void; className?: string
}) {
  const id = useId()
  return <label htmlFor={id} className={cn('flex w-full items-center gap-3 rounded-full px-3', grande ? 'h-14 px-4' : 'h-[38px]', contorno ? 'border border-[#E1E7F8] bg-white' : tom === 'branco' ? 'bg-white' : tom === 'escuro' ? 'bg-[#DADDE3]' : 'bg-[#EAEFF3]', className)}>
    <IconBusca className={cn('shrink-0 text-[var(--edu-p-600)]', grande ? 'size-6' : 'size-5')} aria-hidden />
    <input id={id} type="search" value={valor} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="min-w-0 flex-1 bg-transparent text-base leading-6 text-[#15161F] caret-[var(--edu-p-600)] outline-none placeholder:text-[#444655] [&::-webkit-search-cancel-button]:hidden" />
    {valor && <button type="button" aria-label="Limpar busca" onClick={() => { onChange(''); onLimpar?.() }} className="grid size-6 place-items-center text-[var(--edu-p-600)]"><IconLimpar className="size-5" /></button>}
    {avatar && <span className={cn('grid shrink-0 place-items-center rounded-full text-sm', grande ? 'size-8' : 'size-[30px]', avatar.tom === 'azul' ? 'bg-[var(--edu-p-600)] text-white' : 'bg-[#F9E0F1] text-[#F86EAB]')}>{avatar.letra}</span>}
  </label>
}
export function BuscaVidro({ placeholder = 'Não achou algo? Busque aqui!', onClick, className }: { placeholder?: string; onClick?: () => void; className?: string }) {
  return <button type="button" onClick={onClick} className={cn('flex w-[328px] max-w-full items-center gap-3 rounded-[28px] border border-white/30 bg-white/30 px-3 py-2 text-left text-sm leading-5 text-white/80', className)}><IconBusca className="size-4 text-white" aria-hidden />{placeholder}</button>
}
export type ResultadoBusca = { id: string; titulo: string; apoio?: string; inicio?: ReactNode }
export function VisaoBusca({ valor, onChange, placeholder = 'Hinted search text', resultados = [], variante = 'modal', onEscolher, className }: { valor: string; onChange: (v: string) => void; placeholder?: string; resultados?: ResultadoBusca[]; variante?: 'modal' | 'tela-cheia'; onEscolher?: (id: string) => void; className?: string }) {
  return <div role="search" className={cn('w-[360px] max-w-full overflow-hidden bg-[#EAEFF3]', variante === 'modal' ? 'rounded-[28px]' : 'rounded-none', className)}>
    <div className="flex h-14 items-center gap-4 px-4"><IconBusca className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-hidden />
      <input value={valor} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="min-w-0 flex-1 bg-transparent text-base leading-6 text-[#15161F] caret-[var(--edu-p-600)] outline-none placeholder:text-[#444655]" />
      {valor && <button type="button" aria-label="Limpar busca" onClick={() => onChange('')} className="text-[var(--edu-p-600)]"><IconLimpar className="size-6" /></button>}</div>
    {resultados.length > 0 && <ul className="border-t border-[#757687]/60 py-2">{resultados.map((r) => <li key={r.id}><button type="button" onClick={() => onEscolher?.(r.id)} className="flex w-full items-center gap-4 px-4 py-2 text-left hover:bg-[#15161F]/[0.06]">
      {r.inicio ?? <span className="size-10 shrink-0 rounded-full bg-[#DADDE3]" />}<span className="min-w-0 flex-1"><span className="block truncate text-base leading-6 text-[#15161F]">{r.titulo}</span>{r.apoio && <span className="block truncate text-sm leading-5 text-[#444655]">{r.apoio}</span>}</span></button></li>)}</ul>}
  </div>
}
