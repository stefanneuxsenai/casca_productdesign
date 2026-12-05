import { Children, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Carrossel do EducaUI (Figma Carousel e Dots_Slide): itens com raio 28px, espaço de 8px, rolagem horizontal com encaixe.
//   layout "multiplo" (Multi-browse/Uncontained): vários itens à vista, o último cortado na borda.
//   layout "destaque" (Hero / Center-aligned hero): um item grande e a ponta do próximo.
//   variante "banner" (Home do app, Figma Banners): itens com raio 12px e borda Outline Variant, pontos 8px abaixo.
// PontosSlide: indicador de página com pontos de 6px (Secondary #F86EAB ativo, #F9E0F1 inativos; escuro: branco e #8B8B97;
//   primaria: cor principal ativa e #8B8B97 inativos, como nos banners da Home).

export function PontosSlide({ total, atual, escuro, primaria, onSelect }: { total: number; atual: number; escuro?: boolean; primaria?: boolean; onSelect?: (i: number) => void }) {
  return <div role="tablist" aria-label="Páginas" className="flex items-center justify-center gap-1">
    {Array.from({ length: total }, (_, i) => <button key={i} type="button" role="tab" aria-selected={i === atual} aria-label={`Página ${i + 1} de ${total}`} onClick={() => onSelect?.(i)}
      className={cn('size-1.5 rounded-full transition-colors', i === atual ? (escuro ? 'bg-white' : primaria ? 'bg-[var(--edu-p-600)]' : 'bg-[#F86EAB]') : (escuro || primaria ? 'bg-[#8B8B97]' : 'bg-[#F9E0F1]'))} />)}
  </div>
}

// ItemCarrossel (Figma .Building Blocks/Carousel-item-text): fundo (imagem ou cor) com rótulo e texto de apoio opcional embaixo.
export function ItemCarrossel({ rotulo, apoio, children }: { rotulo: string; apoio?: string; children?: ReactNode }) {
  return <div className="relative size-full">
    {children}
    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
      <p className="text-base font-medium leading-6">{rotulo}</p>
      {apoio && <p className="text-sm leading-5">{apoio}</p>}
    </div>
  </div>
}
export function Carrossel({ children, layout = 'multiplo', variante = 'm3', larguraItem, altura = 205, pontos, rotulo = 'Carrossel', className }: {
  children: ReactNode
  layout?: 'multiplo' | 'destaque' | 'tela-cheia'
  variante?: 'm3' | 'banner'
  /** Largura de cada item em px (padrão: 184 no múltiplo; 85% da largura no destaque). */
  larguraItem?: number
  altura?: number
  /** Mostra os pontos de página abaixo. */
  pontos?: boolean
  rotulo?: string
  className?: string
}) {
  const trilho = useRef<HTMLDivElement>(null)
  const itens = Children.toArray(children)
  const [atual, setAtual] = useState(0)
  const largura = larguraItem ? `${larguraItem}px` : layout === 'tela-cheia' ? '100%' : layout === 'destaque' ? '85%' : '184px'
  const aoRolar = () => {
    const el = trilho.current
    if (!el) return
    const filho = el.children[0] as HTMLElement | undefined
    const passo = (filho?.offsetWidth ?? 1) + 8
    setAtual(Math.min(itens.length - 1, Math.round(el.scrollLeft / passo)))
  }
  const irPara = (i: number) => {
    const el = trilho.current
    const alvo = el?.children[i] as HTMLElement | undefined
    if (el && alvo) el.scrollTo({ left: alvo.offsetLeft - el.offsetLeft - 16, behavior: 'smooth' })
  }
  return <div role="region" aria-roledescription="carrossel" aria-label={rotulo} className={cn(variante === 'banner' ? 'space-y-2' : 'space-y-3', className)}>
    <div ref={trilho} onScroll={aoRolar} className={cn('flex snap-x snap-mandatory gap-2 overflow-x-auto [scrollbar-width:none]', layout === 'tela-cheia' ? 'scroll-px-0 px-0' : 'scroll-px-4 px-4', variante === 'm3' && layout !== 'tela-cheia' && 'py-2')}>
      {itens.map((item, i) => <div key={i} role="group" aria-roledescription="item" aria-label={`${i + 1} de ${itens.length}`} className={cn('shrink-0 snap-start overflow-hidden bg-[#E1E3E5]', variante === 'banner' ? 'rounded-xl border border-[#E1E7F8]' : layout === 'tela-cheia' ? 'rounded-none' : 'rounded-[28px]')} style={{ width: largura, height: altura }}>{item}</div>)}
    </div>
    {pontos && itens.length > 1 && <PontosSlide total={itens.length} atual={atual} primaria={variante === 'banner'} onSelect={irPara} />}
  </div>
}
