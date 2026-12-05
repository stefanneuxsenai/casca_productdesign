import { ChevronLeft, ChevronRight } from '@/components/icons'
import { cn } from '@/lib/utils'
// Grupo de paginação do EducaUI (Figma Table & Pagination → Pagination Group base/Button): botões em pílula de 40px com
// contorno Outline Variant #E1E7F8; página ativa em Primary Container (#0D2ACF) com texto branco; hover e foco em #F9FAFB.
//   rotulos  = variante "Icon=True": anterior e próximo com ícone e rótulo (padding 10px 16px); sem ela, só o ícone.
//   ligado   = grupo ligado do Figma (Leading, Middle, Trailing): botões colados, só o primeiro e o último arredondados.
export function GrupoPaginacao({ pagina, total, ir, rotulos, ligado, className }: {
  pagina: number
  total: number
  ir: (pagina: number) => void
  rotulos?: { anterior: string; proximo: string }
  ligado?: boolean
  className?: string
}) {
  const nums: (number | '…')[] = []
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || Math.abs(p - pagina) <= 1) nums.push(p)
    else if (nums.at(-1) !== '…') nums.push('…')
  }
  const base = 'flex h-10 items-center justify-center gap-2 border border-[#E1E7F8] bg-white text-sm leading-5 text-[#15161F] tabular-nums transition-colors outline-none hover:bg-[#F9FAFB] focus-visible:bg-[#F9FAFB] focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:opacity-40'
  const forma = (i: number, n: number) => ligado ? cn('-ml-px', i === 0 && 'ml-0 rounded-l-full', i === n - 1 && 'rounded-r-full') : 'rounded-full'
  const itens: ('ant' | 'prox' | number | '…')[] = ['ant', ...nums, 'prox']
  return <nav aria-label="Paginação" className={cn('flex items-center', !ligado && 'gap-1', className)}>
    {itens.map((item, i) => {
      const f = forma(i, itens.length)
      if (item === '…') return <span key={`e${i}`} className={cn(base, f, 'w-10 text-[#8B8B97] hover:bg-white')}>…</span>
      if (item === 'ant') return <button key="ant" type="button" aria-label="Página anterior" disabled={pagina === 1} onClick={() => ir(pagina - 1)} className={cn(base, f, rotulos ? 'px-4' : 'w-10')}><ChevronLeft className="size-5" />{rotulos?.anterior}</button>
      if (item === 'prox') return <button key="prox" type="button" aria-label="Próxima página" disabled={pagina === total} onClick={() => ir(pagina + 1)} className={cn(base, f, rotulos ? 'px-4' : 'w-10')}>{rotulos?.proximo}<ChevronRight className="size-5" /></button>
      const ativa = item === pagina
      return <button key={item} type="button" aria-current={ativa ? 'page' : undefined} onClick={() => ir(item)} className={cn(base, f, 'w-10', ativa && 'border-primary-container bg-primary-container font-medium text-white hover:bg-primary-container focus-visible:bg-primary-container')}>{item}</button>
    })}
  </nav>
}
