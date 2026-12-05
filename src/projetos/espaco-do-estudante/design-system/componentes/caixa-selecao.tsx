import { cn } from '@/lib/utils'
import IconMarcado from '~icons/material-symbols/check-small-rounded'
import IconTraco from '~icons/material-symbols/check-indeterminate-small-rounded'
// CaixaSelecao (Figma Checkboxes): caixa de 18px, raio 2. Marcada ou parcial: fundo na cor principal com ícone de 24px;
//   desmarcada: contorno de 2px #8B8B97. `erro` usa #D41F1F. `disabled` a 38% de opacidade.
//   Camada de estado circular de 40px: hover 8% e foco/clique 12% (principal; desmarcada #1A1B23; erro #B20F0F).
export function CaixaSelecao({ marcado, parcial, onChange, rotulo, erro, disabled, className }: {
  marcado: boolean
  parcial?: boolean
  onChange?: (v: boolean) => void
  /** Nome acessível da caixa. */
  rotulo: string
  erro?: boolean
  disabled?: boolean
  className?: string
}) {
  const ligado = marcado || parcial
  const camada = erro ? '#B20F0F' : ligado ? 'var(--edu-p-600)' : '#1A1B23'
  const cor = erro ? '#D41F1F' : 'var(--edu-p-600)'
  return <span className={cn('relative grid size-[18px] shrink-0 place-items-center', disabled && 'opacity-[0.38]', className)} style={{ ['--camada' as string]: camada }}>
    <input type="checkbox" aria-label={rotulo} aria-invalid={erro || undefined} disabled={disabled} checked={marcado} ref={(el) => { if (el) el.indeterminate = !!parcial && !marcado }} onChange={(e) => onChange?.(e.target.checked)}
      className="peer absolute -inset-[11px] z-10 cursor-pointer opacity-0 disabled:cursor-not-allowed" />
    <span aria-hidden className="absolute -inset-[11px] rounded-full peer-hover:bg-[color-mix(in_srgb,var(--camada)_8%,transparent)] peer-focus-visible:bg-[color-mix(in_srgb,var(--camada)_12%,transparent)] peer-active:bg-[color-mix(in_srgb,var(--camada)_12%,transparent)]" />
    <span aria-hidden className={cn('relative grid size-[18px] place-items-center rounded-[2px] text-white', !ligado && 'border-2')} style={ligado ? { background: cor } : { borderColor: erro ? '#D41F1F' : '#8B8B97' }}>
      {marcado ? <IconMarcado className="absolute top-1/2 left-1/2 size-6 max-w-none -translate-1/2" /> : parcial ? <IconTraco className="absolute top-1/2 left-1/2 size-6 max-w-none -translate-1/2" /> : null}
    </span>
  </span>
}
