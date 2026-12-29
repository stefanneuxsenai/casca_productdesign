import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
// Abas do EducaUI (Figma Nav/Tabs).
//   AbasM3        = Tabs M3: `tipo="primaria"` (indicador de 3px com topo arredondado, com a largura exata do conteúdo da aba: rótulo + contador/ícone; com ícone o ícone fica em cima e a aba tem 64px)
//                   e `tipo="secundaria"` (indicador de 2px na largura da aba, ícone ao lado do rótulo). Fundo #F8FAFC e linha #E1E7F8 embaixo.
//                   `rolavel` = Scrollable: abas com largura do conteúdo e rolagem horizontal; sem isso (Fixed) as abas dividem a largura.
//   AbasNeutras   = tab-item-container: abas de texto sem fundo (14 Medium), ativa e indicador na cor principal, centralizadas.
//   AbasAgenda    = Tab_Neutral_Base (Agenda Digital): rótulos 14 Bold; a selecionada vira uma pílula branca com sombra; `aviso` põe o ponto vermelho.
export type AbaM3 = { id: string; rotulo: string; icone?: ReactNode; aviso?: boolean; /** Contagem ao lado do rótulo (bolinha azul, ex.: "Em fila 5" da Central de Relacionamento). */ contador?: number }
export function AbasM3({ abas, valor, onChange, tipo = 'primaria', rolavel, rotulo = 'Abas', className, iconeAoLado }: { abas: AbaM3[]; valor: string; onChange: (id: string) => void; tipo?: 'primaria' | 'secundaria'; rolavel?: boolean; rotulo?: string; className?: string; /** Primaria com icone: icone de 24 ao lado do rotulo (gap 2) e indicador de 3px na largura do conteudo (Figma Primary tabs, Icon and label no desktop). */ iconeAoLado?: boolean }) {
  const comIcone = abas.some((a) => a.icone)
  const primaria = tipo === 'primaria'
  return <div role="tablist" aria-label={rotulo} className={cn('flex border-b border-[#E1E7F8] bg-[#F8FAFC]', rolavel && 'overflow-x-auto [scrollbar-width:none]', className)}>
    {abas.map((a) => {
      const ativa = a.id === valor
      return <button key={a.id} type="button" role="tab" aria-selected={ativa} onClick={() => onChange(a.id)}
        className={cn('relative flex items-center justify-center text-sm leading-5 font-medium transition-colors outline-none hover:bg-[var(--edu-p-600)]/[0.08] focus-visible:bg-[var(--edu-p-600)]/[0.12] [&_svg]:size-6',
          rolavel ? (iconeAoLado ? 'shrink-0 px-3' : 'shrink-0 px-4') : 'flex-1', primaria && comIcone && a.icone ? 'h-16' : 'h-12',
          ativa ? (primaria ? 'text-[var(--edu-p-600)]' : 'text-[#15161F]') : 'text-[#444655]')}>
        <span className={cn('relative flex h-full items-center justify-center', primaria && comIcone && a.icone ? (iconeAoLado ? 'gap-0.5' : 'flex-col gap-0.5') : 'gap-2')}>
        {a.icone}
        <span className="relative">{a.rotulo}{a.aviso && <span aria-label="Novidades" className="absolute -top-0.5 -right-2 size-1.5 rounded-full bg-[#D41F1F]" />}</span>
        {!!a.contador && <span aria-label={`${a.contador} itens`} className="grid h-4 min-w-4 place-items-center rounded-full bg-[var(--edu-p-600)] px-1 text-[11px] leading-4 font-medium text-white">{a.contador}</span>}
        {ativa && primaria && <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-[var(--edu-p-600)]" />}
        </span>
        {ativa && !primaria && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--edu-p-600)]" />}
      </button>
    })}
  </div>
}
export function AbasNeutras({ abas, valor, onChange, rotulo = 'Abas', className }: { abas: AbaM3[]; valor: string; onChange: (id: string) => void; rotulo?: string; className?: string }) {
  return <div role="tablist" aria-label={rotulo} className={cn('flex items-center justify-center gap-6 overflow-x-auto [scrollbar-width:none]', className)}>
    {abas.map((a) => {
      const ativa = a.id === valor
      return <button key={a.id} type="button" role="tab" aria-selected={ativa} onClick={() => onChange(a.id)} className={cn('relative shrink-0 pb-2 text-sm leading-5 font-medium', ativa ? 'text-[var(--edu-p-600)]' : 'text-[#444655]')}>
        {a.rotulo}{a.aviso && <span aria-label="Novidades" className="ml-1 inline-block size-1.5 rounded-full bg-[#D41F1F] align-middle" />}
        {ativa && <span className="absolute inset-x-0 bottom-0 h-1 rounded-t-full bg-[var(--edu-p-600)]" />}
      </button>
    })}
  </div>
}
export function AbasAgenda({ abas, valor, onChange, rotulo = 'Sessões', preencher, className }: { abas: AbaM3[]; valor: string; onChange: (id: string) => void; rotulo?: string; /** Cada aba ocupa a mesma fração da largura (Tab_Group do feed da agenda). */ preencher?: boolean; className?: string }) {
  return <div role="tablist" aria-label={rotulo} className={cn('flex items-center gap-2 overflow-x-auto p-1 [scrollbar-width:none]', className)}>
    {abas.map((a) => {
      const ativa = a.id === valor
      return <button key={a.id} type="button" role="tab" aria-selected={ativa} onClick={() => onChange(a.id)}
        className={cn('flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm leading-5 font-bold text-[#15161F]', preencher && 'flex-1 justify-center', ativa ? 'bg-white shadow-[0_1px_4px_rgba(21,22,31,0.25)]' : 'hover:bg-[#15161F]/[0.06]')}>
        {a.rotulo}{a.aviso && <span aria-label="Novidades" className="size-1.5 rounded-full bg-[#D41F1F]" />}
      </button>
    })}
  </div>
}
