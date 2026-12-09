import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Navegação do EducaUI (Figma Nav/Navigation):
//   BarraNavegacao   = Nav_Bar_Base + Nav_item: barra inferior do app (56px, 5 itens de 72px, branco 70% com desfoque), ícone 20px e rótulo 10/12 Bold;
//                      ativo na cor principal (ícone preenchido), inativo #ABAAB4.
//   TrilhoNavegacao  = Navigation Rail: coluna de 80px (#F8FAFC), indicador em pílula 56x32 no item ativo, rótulo 12/16.
//   GavetaNavegacao  = Navigation Drawer: painel #F2F4F6 com raio 16, títulos de seção 14/20 Medium e itens de 56px em
//                      pílula; ativo na cor principal com texto branco SemiBold e contador.
// No kit M3 do Figma o indicador do Rail e do Drawer aparece em rosa/laranja; aqui segue a cor principal (tema do curso).
export type ItemNavegacao = { id: string; rotulo: string; icone: ReactNode; iconeAtivo?: ReactNode; contador?: number | string; href?: string }

function Destino({ item, ativo, onSelect, className, children }: { item: ItemNavegacao; ativo: boolean; onSelect: (id: string) => void; className: string; children: ReactNode }) {
  if (item.href) return <a href={item.href} aria-current={ativo ? 'page' : undefined} onClick={() => onSelect(item.id)} className={className}>{children}</a>
  return <button type="button" aria-current={ativo ? 'page' : undefined} onClick={() => onSelect(item.id)} className={className}>{children}</button>
}

export function BarraNavegacao({ itens, ativo, onSelect, className }: { itens: ItemNavegacao[]; ativo: string; onSelect: (id: string) => void; className?: string }) {
  return <nav aria-label="Navegação principal" className={cn('flex h-14 items-center justify-around border-t border-[#E1E7F8] bg-white/70 backdrop-blur-[50px]', className)}>
    {itens.map((item) => {
      const sel = item.id === ativo
      return <Destino key={item.id} item={item} ativo={sel} onSelect={onSelect} className={cn('relative flex min-w-0 flex-1 flex-col items-center gap-1 py-1 transition-transform active:scale-95 [&_svg]:size-5', sel ? 'text-primary' : 'text-[#ABAAB4]')}>
        {sel ? item.iconeAtivo ?? item.icone : item.icone}
        <span className="max-w-full truncate text-xsmall font-bold">{item.rotulo}</span>
        {item.contador !== undefined && <span className="absolute top-0 left-1/2 ml-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#D41F1F] px-1 text-xsmall font-bold text-white">{item.contador}</span>}
      </Destino>
    })}
  </nav>
}

export function TrilhoNavegacao({ itens, ativo, onSelect, topo, className }: { itens: ItemNavegacao[]; ativo: string; onSelect: (id: string) => void; topo?: ReactNode; className?: string }) {
  return <nav aria-label="Navegação principal" className={cn('flex w-20 flex-col items-center gap-10 bg-[#F8FAFC] pt-11 pb-14', className)}>
    {topo && <div className="flex flex-col items-center gap-1">{topo}</div>}
    <div className="flex flex-col items-center gap-3">
      {itens.map((item) => {
        const sel = item.id === ativo
        return <Destino key={item.id} item={item} ativo={sel} onSelect={onSelect} className="group flex w-20 flex-col items-center gap-1 px-0.5 pb-1">
          <span className={cn('relative grid h-8 w-14 place-items-center rounded-full transition-colors [&_svg]:size-6', sel ? 'bg-[var(--edu-p-100)] text-[var(--edu-p-800)]' : 'text-[#444655] group-hover:bg-[#15161F]/[0.08]')}>
            {sel ? item.iconeAtivo ?? item.icone : item.icone}
            {item.contador !== undefined && <span className="absolute top-0.5 right-3 grid h-4 min-w-4 place-items-center rounded-full bg-[#D41F1F] px-1 text-xsmall font-bold text-white">{item.contador}</span>}
          </span>
          <span className={cn('max-w-full truncate text-xs leading-4', sel ? 'font-semibold text-[#15161F]' : 'font-medium text-[#444655]')}>{item.rotulo}</span>
        </Destino>
      })}
    </div>
  </nav>
}

export function GavetaNavegacao({ secoes, ativo, onSelect, className }: { secoes: { titulo?: string; itens: ItemNavegacao[] }[]; ativo: string; onSelect: (id: string) => void; className?: string }) {
  return <nav aria-label="Menu" className={cn('w-[360px] max-w-full rounded-2xl bg-[#F2F4F6] p-3', className)}>
    {secoes.map((secao, i) => <div key={secao.titulo ?? i} className={cn(i > 0 && 'mt-2 border-t border-[#E1E7F8] pt-2')}>
      {secao.titulo && <p className="px-4 py-[18px] text-sm leading-5 font-medium text-[#444655]">{secao.titulo}</p>}
      {secao.itens.map((item) => {
        const sel = item.id === ativo
        return <Destino key={item.id} item={item} ativo={sel} onSelect={onSelect} className={cn('flex h-14 w-full items-center gap-3 rounded-full pr-6 pl-4 text-left text-sm leading-5 transition-colors [&_svg]:size-6', sel ? 'bg-primary font-semibold text-white' : 'font-medium text-[#444655] hover:bg-[#15161F]/[0.08]')}>
          {sel ? item.iconeAtivo ?? item.icone : item.icone}
          <span className="min-w-0 flex-1 truncate">{item.rotulo}</span>
          {item.contador !== undefined && <span className="shrink-0 font-semibold">{item.contador}</span>}
        </Destino>
      })}
    </div>)}
  </nav>
}
