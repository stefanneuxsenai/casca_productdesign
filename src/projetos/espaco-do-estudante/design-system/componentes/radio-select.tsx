import { useId } from 'react'
import { cn } from '@/lib/utils'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
// Radio e Select do EducaUI.
//   Radio       = Radio_Buttons: área de 48x48, círculo de 20px (contorno 2px #444655; marcado na cor principal com miolo de 10px) e camada de estado
//                 redonda de 40px (hover 8%, foco e clique 12%, na cor principal); desabilitado a 38%. É um input nativo (setas do teclado dentro do mesmo `name`).
//   GrupoRadio  = lista de Radio com rótulo de 16/24, no mesmo grupo (`radiogroup`).
//   BotaoSelect = Select (botão de menu): rótulo e seta. Hierarquias brand (azul), light (branco, para fundo escuro), neutral (#444655) e contorno
//                 (pílula de raio 16 e padding 2/4); tamanhos lg 16/24 Medium, md 14/20 Medium e sm 12/16 Regular. Abre menus (MenuSuspenso).
export function Radio({ marcado, onChange, rotulo, name, value, disabled, cor, className }: { marcado: boolean; /** Cor do marcado (padrão azul do produto). */ cor?: string; onChange?: (v: boolean) => void; rotulo: string; name?: string; value?: string; disabled?: boolean; className?: string }) {
  return <span className={cn('relative grid size-12 shrink-0 place-items-center', disabled && 'opacity-[0.38]', className)}>
    <input type="radio" aria-label={rotulo} name={name} value={value} checked={marcado} disabled={disabled} onChange={(e) => onChange?.(e.target.checked)} className="peer absolute inset-0 z-10 m-0 cursor-pointer opacity-0 disabled:cursor-not-allowed" />
    <span aria-hidden className={cn('absolute size-10 rounded-full transition-colors', marcado ? 'peer-hover:bg-[var(--edu-p-600)]/[0.08] peer-focus-visible:bg-[var(--edu-p-600)]/[0.12] peer-active:bg-[var(--edu-p-600)]/[0.12]' : 'peer-hover:bg-[#15161F]/[0.08] peer-focus-visible:bg-[#15161F]/[0.12] peer-active:bg-[#15161F]/[0.12]')} />
    <span aria-hidden className={cn('relative grid size-5 place-items-center rounded-full border-2', marcado ? 'border-[var(--edu-p-600)]' : 'border-[#444655]')} style={marcado && cor ? { borderColor: cor } : undefined}>{marcado && <span className="size-2.5 rounded-full bg-[var(--edu-p-600)]" style={cor ? { background: cor } : undefined} />}</span>
  </span>
}
export function GrupoRadio({ opcoes, valor, onChange, rotulo, className }: { opcoes: { id: string; rotulo: string; desabilitado?: boolean }[]; valor?: string; onChange: (id: string) => void; rotulo: string; className?: string }) {
  const nome = useId()
  return <div role="radiogroup" aria-label={rotulo} className={cn('flex flex-col', className)}>
    {opcoes.map((o) => <label key={o.id} className={cn('flex cursor-pointer items-center gap-1 pr-3', o.desabilitado && 'cursor-not-allowed')}>
      <Radio rotulo={o.rotulo} name={nome} value={o.id} marcado={valor === o.id} disabled={o.desabilitado} onChange={() => onChange(o.id)} />
      <span className={cn('text-base leading-6 text-[#15161F]', o.desabilitado && 'opacity-[0.38]')}>{o.rotulo}</span>
    </label>)}
  </div>
}
const tamanhosSelect = { lg: { texto: 'text-base leading-6 font-medium', seta: 'size-5' }, md: { texto: 'text-sm leading-5 font-medium', seta: 'size-5' }, sm: { texto: 'text-xs leading-4', seta: 'size-4' } } as const
const coresSelect = { brand: 'text-[var(--edu-p-600)]', light: 'text-white', neutral: 'text-[#444655]', contorno: 'rounded-2xl border border-[#E1E7F8] px-1 py-0.5 text-[var(--edu-p-600)]' } as const
export function BotaoSelect({ rotulo, hierarquia = 'brand', tamanho = 'md', aberto, onClick, className }: { rotulo: string; hierarquia?: keyof typeof coresSelect; tamanho?: keyof typeof tamanhosSelect; aberto?: boolean; onClick?: () => void; className?: string }) {
  const t = tamanhosSelect[tamanho]
  return <button type="button" aria-haspopup="menu" aria-expanded={aberto} onClick={onClick} className={cn('inline-flex items-center', t.texto, coresSelect[hierarquia], className)}>{rotulo}<IconSeta className={cn('shrink-0 transition-transform', t.seta, aberto && 'rotate-180')} aria-hidden /></button>
}
