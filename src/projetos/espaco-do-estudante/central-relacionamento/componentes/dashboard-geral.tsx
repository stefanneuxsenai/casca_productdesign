import type { ComponentType, ReactNode, SVGProps } from 'react'
import IconFila from '~icons/material-symbols/pending-actions-rounded'
import IconResolvidos from '~icons/material-symbols/forum-rounded'
import IconRelogio from '~icons/material-symbols/schedule-rounded'
import IconSatisfacao from '~icons/material-symbols/mood-rounded'
import IconAlta from '~icons/material-symbols/trending-up-rounded'
import IconEstavel from '~icons/material-symbols/trending-flat-rounded'
import IconBaixa from '~icons/material-symbols/trending-down-rounded'
import { cn } from '@/lib/utils'
import type { Indicador, Tendencia } from '../dados/dashboard'

// Peças do Dashboard do Gestor (Figma Dashboard - Geral 100795:176186; fundo #F2F4F6, coluna de 1164px centralizada):
//   CartaoMetrica = cartão branco (raio 12) com título 12 Bold, apoio 10, ícone num quadrado #E1E7F8 à direita, o número em 32 e a tendência
//                   (seta verde ou vermelha com a variação, ou "Estável" cinza).
//   SecaoDashboard = título da seção (28 Medium) com ações à direita, e o conteúdo.
//   CartaoGrafico  = cartão branco (raio 12) com o título 16 Medium e o gráfico dentro.

type Icone = ComponentType<SVGProps<SVGSVGElement>>
const icones: Record<string, Icone> = { resolvidos: IconResolvidos, tempo: IconRelogio, fila: IconFila, csat: IconSatisfacao }
const setas: Record<Tendencia, Icone> = { alta: IconAlta, estavel: IconEstavel, baixa: IconBaixa }

export function CartaoMetrica({ indicador: i }: { indicador: Indicador }) {
  const Icone = icones[i.id]
  const Seta = setas[i.tendencia]
  const cor = i.tendencia === 'estavel' ? 'text-[#757687]' : i.boa ? 'text-[#27862C]' : 'text-[#D41F1F]'
  return <article aria-label={i.titulo} className="flex flex-col gap-2 rounded-xl bg-white px-4 py-3">
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0"><h3 className="text-xs leading-4 font-bold tracking-[0.4px] !text-[#15161F]">{i.titulo}</h3><p className="text-[10px] leading-4 tracking-[0.4px] text-[#757687]">{i.apoio}</p></div>
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#E1E7F8] text-[var(--edu-p-600)]"><Icone className="size-5" aria-hidden /></span>
    </div>
    <div className="flex items-baseline gap-3">
      <span className="text-[36px] leading-10 font-medium text-[#15161F] tabular-nums">{i.valor}{i.unidade && <span className="ml-1 text-base leading-6 font-normal text-[#757687]">{i.unidade}</span>}</span>
      <span className={cn('inline-flex items-center gap-1 self-center text-xs leading-4 font-medium', cor)}><Seta className="size-5" aria-hidden />{i.tendencia === 'estavel' ? 'Estável' : i.variacao}</span>
    </div>
  </article>
}

export function SecaoDashboard({ titulo, acoes, children }: { titulo: string; acoes?: ReactNode; children?: ReactNode }) {
  return <section aria-label={titulo} className="flex flex-col gap-4">
    <div className="flex min-h-12 items-center justify-between gap-4"><h2 className="text-[28px] leading-9 !font-medium !text-[#15161F]">{titulo}</h2>{acoes}</div>
    {children}
  </section>
}

export function CartaoGrafico({ titulo, apoio, className, children }: { titulo: string; apoio?: ReactNode; className?: string; children: ReactNode }) {
  return <article aria-label={titulo} className={cn('flex flex-col gap-3 rounded-xl bg-white p-4', className)}>
    <div className="flex items-center justify-between gap-3"><h3 className="text-base leading-6 font-medium !text-[#15161F]">{titulo}</h3>{apoio}</div>
    {children}
  </article>
}
