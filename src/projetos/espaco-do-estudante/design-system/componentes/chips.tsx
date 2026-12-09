import type { ReactNode } from 'react'
import { Check, ChevronDown } from '@/components/icons'
import { cn } from '@/lib/utils'

// Chips e selos do EducaUI (Figma Chips/Tags e Badges), pílulas de 32px com rótulo 14/20 Medium:
//   ChipAssistivo = Assistive_Chip: ação rápida com ícone na cor principal e contorno Outline Variant.
//   ChipFiltro    = Filter_Chip: filtro ligado/desligado; selecionado em cor principal com check; `menu` mostra a seta.
//   MarcadorBadge = Badge_Marker: contador ou ícone em pílula (sm 16, md 24, lg 28px) nas hierarquias neutra,
//                   marca, alerta, sucesso e clara (sobre fundo escuro).

export function ChipAssistivo({ rotulo, icone, onClick, elevado, desativado }: { rotulo: string; icone?: ReactNode; onClick?: () => void; elevado?: boolean; desativado?: boolean }) {
  return <button type="button" onClick={onClick} disabled={desativado}
    className={cn('inline-flex h-8 shrink-0 items-center gap-2 rounded-full pr-4 text-sm leading-5 font-medium text-primary transition-colors active:scale-95 disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-[18px]',
      icone ? 'pl-2' : 'pl-4', elevado ? 'bg-[#F8FAFC] shadow-(--edu-elevacao-1)' : 'border border-[#E1E7F8] bg-white', 'hover:bg-[var(--edu-p-100)]')}>
    {icone}{rotulo}
  </button>
}

export function ChipFiltro({ rotulo, selecionado, onChange, icone, menu, desativado }: { rotulo: string; selecionado: boolean; onChange: (selecionado: boolean) => void; icone?: ReactNode; menu?: boolean; desativado?: boolean }) {
  return <button type="button" aria-pressed={selecionado} disabled={desativado} onClick={() => onChange(!selecionado)}
    className={cn('inline-flex h-8 shrink-0 items-center gap-2 rounded-full px-2 text-sm leading-5 font-medium transition-colors active:scale-95 disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-[18px]',
      selecionado ? 'bg-primary text-white' : 'border border-[#E1E7F8] bg-white text-[#444655] hover:bg-[#F2F4F6]', !icone && !selecionado && 'pl-4', !menu && 'pr-4')}>
    {selecionado ? <Check aria-hidden /> : icone}{rotulo}{menu && <ChevronDown aria-hidden />}
  </button>
}

const hierarquias = {
  neutra: 'bg-[#EAEFF3] text-[#444655]',
  marca: 'bg-primary text-white',
  alerta: 'bg-[#D41F1F] text-white',
  sucesso: 'bg-[#D0FFD2] text-[#27862C]',
  clara: 'bg-white/20 text-white',
} as const
const tamanhosBadge = { sm: 'h-4 min-w-4 px-1 text-xs leading-4 [&_svg]:size-3', md: 'h-6 min-w-6 px-2 text-sm leading-5 [&_svg]:size-4', lg: 'h-7 min-w-7 px-2 text-base leading-6 [&_svg]:size-5' } as const

export function MarcadorBadge({ valor, icone, hierarquia = 'neutra', tamanho = 'md', rotulo }: { valor?: number | string; icone?: ReactNode; hierarquia?: keyof typeof hierarquias; tamanho?: keyof typeof tamanhosBadge; rotulo?: string }) {
  const texto = typeof valor === 'number' && valor > 99 ? '99+' : valor
  return <span role={rotulo ? 'status' : undefined} aria-label={rotulo} className={cn('inline-flex shrink-0 items-center justify-center rounded-full tabular-nums', hierarquias[hierarquia], tamanhosBadge[tamanho])}>{icone ?? texto}</span>
}
