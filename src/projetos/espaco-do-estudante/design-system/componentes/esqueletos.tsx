import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
// Esqueletos de carregamento do produto (Figma Skeleton). O Figma só traz composições; o bloco-base é o `Skeleton` da casca (pulso), aqui em #DADBDD.
//   EsqueletoCardMenu       = Card menu: ícone de 24px e duas linhas no topo; linha longa e ícone embaixo (262x286).
//   EsqueletoCardDescricao  = Cards descrição: ícone de 24px e duas linhas (368x204).
//   EsqueletoCardBotoes     = Card botões: ícone pequeno e uma barra (200x248).
//   EsqueletoPublicacao     = Concluindo_Publi: cartão de publicação (avatar, título, texto, mídia e dois botões) com as bordas esvaecidas e "Publicando...".
const bloco = 'bg-[#DADBDD]'
const Q = ({ className }: { className?: string }) => <Skeleton className={cn(bloco, className)} />
export function EsqueletoCardMenu({ className }: { className?: string }) {
  return <div role="status" aria-label="Carregando" className={cn('relative h-[286px] w-[262px] max-w-full rounded-xl border border-dashed border-transparent bg-white p-3', className)}>
    <div className="flex items-start gap-5"><Q className="size-6 shrink-0 rounded-lg" /><div className="flex flex-1 flex-col gap-1"><Q className="h-5 rounded-lg" /><Q className="h-8 rounded-lg" /></div></div>
    <div className="absolute inset-x-3 top-[148px] flex items-center gap-5"><Q className="h-5 flex-1 rounded-lg" /><Q className="size-6 shrink-0 rounded-lg" /></div>
  </div>
}
export function EsqueletoCardDescricao({ className }: { className?: string }) {
  return <div role="status" aria-label="Carregando" className={cn('h-[204px] w-[368px] max-w-full rounded-xl bg-white p-9 pt-8', className)}>
    <div className="flex items-start gap-5"><Q className="mt-2 size-6 shrink-0 rounded-lg" /><div className="flex flex-1 flex-col gap-1"><Q className="h-5 rounded-lg" /><Q className="h-4 rounded-lg" /></div></div>
  </div>
}
export function EsqueletoCardBotoes({ className }: { className?: string }) {
  return <div role="status" aria-label="Carregando" className={cn('h-[248px] w-[200px] max-w-full rounded-xl bg-white p-5', className)}>
    <Q className="size-5 rounded-md" /><Q className="mt-3 h-5 rounded-lg" />
  </div>
}
const esvaece = (dir: 'direita' | 'esquerda' = 'direita') => ({ maskImage: `linear-gradient(${dir === 'direita' ? '90deg' : '270deg'}, #000 55%, transparent)`, WebkitMaskImage: `linear-gradient(${dir === 'direita' ? '90deg' : '270deg'}, #000 55%, transparent)` })
export function EsqueletoPublicacao({ rotulo = 'Publicando...', className }: { rotulo?: string; className?: string }) {
  return <div role="status" aria-label={rotulo} className={cn('flex w-[328px] max-w-full flex-col items-center gap-4', className)}>
    <div className="w-full rounded-[28px] bg-white p-4">
      <div className="flex items-center gap-2"><Q className="size-8 rounded-full" /><Q className="h-3 w-28 rounded-full" /></div>
      <div className="mt-4 space-y-2"><Q className="h-3 w-40 rounded-full" /><Q className="h-3 w-28 rounded-full" /></div>
      <div className="mt-4" style={esvaece()}><Q className="h-20 rounded-2xl" /></div>
      <div className="mt-4 flex justify-around"><Q className="h-3 w-28 rounded-full" /><Q className="h-3 w-28 rounded-full" /></div>
    </div>
    <p className="text-sm leading-5 text-[var(--edu-p-600)]">{rotulo}</p>
  </div>
}
