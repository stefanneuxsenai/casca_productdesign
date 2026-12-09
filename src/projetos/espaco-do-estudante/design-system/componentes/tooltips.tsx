import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
// Tooltip do produto EducaUI (Figma Tooltips → Tooltip): cartão de 328px na cor Primary Container, raio 8px, sombra
// Shadow/lg, título 12/16 Medium e descrição 12/16 brancos, ambos opcionais. A seta (losango de 8px) sai de uma das
// bordas: `borda` = onde a seta fica (cima, baixo, esquerda, direita) e `seta` = posição ao longo da borda
// (esquerda, centro, direita; nas bordas laterais fica sempre no meio). Sem `borda` não há seta (Default).
// É um bloco estático para posicionar junto de um elemento; para abrir ao toque use `DicaRica` (flutuantes.tsx).
export function TooltipEdu({ titulo, descricao, borda, seta = 'centro', className }: {
  titulo?: string
  descricao?: ReactNode
  borda?: 'cima' | 'baixo' | 'esquerda' | 'direita'
  seta?: 'esquerda' | 'centro' | 'direita'
  className?: string
}) {
  const horizontal = borda === 'cima' || borda === 'baixo'
  const posAlong = horizontal ? (seta === 'esquerda' ? 'left-4' : seta === 'direita' ? 'right-4' : 'left-1/2 -translate-x-1/2') : 'top-1/2 -translate-y-1/2'
  const posEdge = borda === 'cima' ? '-top-1' : borda === 'baixo' ? '-bottom-1' : borda === 'esquerda' ? '-left-1' : '-right-1'
  return <div role="tooltip" className={cn('relative w-[328px] max-w-full rounded-lg bg-[var(--edu-p-700,var(--edu-p-700))] px-3 py-2 text-xs leading-4 text-white shadow-[0_4px_6px_-2px_rgb(16_24_40/0.03),0_12px_16px_-4px_rgb(16_24_40/0.08)]', className)}>
    {borda && <span aria-hidden className={cn('absolute size-2 rotate-45 bg-[var(--edu-p-700,var(--edu-p-700))]', posEdge, posAlong)} />}
    {titulo && <p className="font-medium">{titulo}</p>}
    {descricao && <p>{descricao}</p>}
  </div>
}
