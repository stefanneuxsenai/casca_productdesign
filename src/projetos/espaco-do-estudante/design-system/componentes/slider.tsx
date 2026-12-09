import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { cn } from '@/lib/utils'
// Sliders do EducaUI (Figma Sliders).
//   Slider = Continuous, Discrete, Centered e Range Selection: trilha de 16px (pontas redondas e miolo de 2px de raio), polegar rosa #F86EAB de 24px com
//            vão de 6px, parte ativa rosa e inativa #F9E0F1; ponto de 4px no fim da trilha e, no discreto, em cada parada. Desabilitado em cinza.
//            O balão escuro com o valor (e uma haste azul) aparece enquanto se arrasta ou com foco, ou sempre com `indicador="sempre"`.
//            `tipo="centrado"` parte do meio (valores negativos e positivos); `tipo="intervalo"` usa dois polegares (valor = [min, max]).
//   IndicadorPaginasSlider = Slider_Page_Indicator: pílulas de página, a ativa em azul.
export type TipoSlider = 'continuo' | 'discreto' | 'centrado' | 'intervalo'
export function Slider({ tipo = 'continuo', valor, onChange, min = 0, max = 100, passo = 1, desabilitado, indicador = 'ativo', rotulo = 'Valor', className }: {
  tipo?: TipoSlider
  valor: number | [number, number]
  onChange: (v: number | [number, number]) => void
  min?: number
  max?: number
  passo?: number
  desabilitado?: boolean
  indicador?: 'ativo' | 'sempre' | 'nunca'
  rotulo?: string
  className?: string
}) {
  const raiz = useRef<HTMLDivElement>(null)
  const [ativo, setAtivo] = useState<0 | 1 | null>(null)
  const intervalo = tipo === 'intervalo'
  const [a, b] = intervalo ? (valor as [number, number]) : [tipo === 'centrado' ? 0 : min, valor as number]
  const lo = intervalo ? a : tipo === 'centrado' ? Math.min(0, b) : min
  const hi = intervalo ? b : tipo === 'centrado' ? Math.max(0, b) : b
  const pct = (v: number) => (v - min) / (max - min)
  const px = (v: number) => `calc(12px + ${pct(v)} * (100% - 24px))`
  const ajusta = (v: number) => Math.min(max, Math.max(min, Math.round((v - min) / passo) * passo + min))
  const doPonteiro = (e: PointerEvent) => { const r = raiz.current!.getBoundingClientRect(); return ajusta(min + ((e.clientX - r.left - 12) / (r.width - 24)) * (max - min)) }
  const aplica = (v: number, qual: 0 | 1) => {
    if (intervalo) onChange(qual === 0 ? [Math.min(v, b), b] : [a, Math.max(v, a)])
    else onChange(v)
  }
  const alvo = (v: number): 0 | 1 => (!intervalo ? 1 : Math.abs(v - a) <= Math.abs(v - b) ? (v > b ? 1 : 0) : 1)
  const inicia = (e: PointerEvent) => { if (desabilitado) return; const v = doPonteiro(e); const q = alvo(v); setAtivo(q); (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); aplica(v, q) }
  const move = (e: PointerEvent) => { if (ativo === null || desabilitado) return; aplica(doPonteiro(e), ativo) }
  const tecla = (qual: 0 | 1) => (e: KeyboardEvent) => {
    const atual = qual === 0 ? a : b
    const mapa: Record<string, number> = { ArrowRight: atual + passo, ArrowUp: atual + passo, ArrowLeft: atual - passo, ArrowDown: atual - passo, PageUp: atual + passo * 10, PageDown: atual - passo * 10, Home: min, End: max }
    if (e.key in mapa) { e.preventDefault(); aplica(ajusta(mapa[e.key]), qual) }
  }
  const cor = desabilitado ? { ativa: 'bg-[#A5A4A8]', inativa: 'bg-[#E1E3E5]', polegar: 'bg-[#A5A4A8]', ponto: 'bg-[#8B8B97]' } : { ativa: 'bg-[#F86EAB]', inativa: 'bg-[#F9E0F1]', polegar: 'bg-[#F86EAB]', ponto: 'bg-[var(--edu-p-600)]' }
  const paradas = tipo === 'discreto' ? Math.round((max - min) / passo) : 0
  const polegar = (v: number, qual: 0 | 1) => {
    const visivel = indicador === 'sempre' || (indicador === 'ativo' && ativo === qual)
    return <div key={qual} role="slider" tabIndex={desabilitado ? -1 : 0} aria-label={intervalo ? `${rotulo} ${qual === 0 ? 'mínimo' : 'máximo'}` : rotulo} aria-valuemin={min} aria-valuemax={max} aria-valuenow={v} aria-disabled={desabilitado}
      onKeyDown={tecla(qual)} onFocus={() => !desabilitado && setAtivo(qual)} onBlur={() => setAtivo(null)}
      className="absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 outline-none" style={{ left: px(v) }}>
      <span className={cn('block size-6 rounded-full shadow-[0_0_0_6px_white] transition-transform', cor.polegar, !desabilitado && 'hover:scale-105 focus-visible:ring-4 focus-visible:ring-[#F86EAB]/30', ativo === qual && 'scale-110')} />
      {visivel && <span className="pointer-events-none absolute bottom-full left-1/2 mb-0 flex -translate-x-1/2 flex-col items-center"><span className="grid size-12 place-items-center rounded-full bg-[#303030] text-sm leading-5 text-white">{v}</span><span className="h-6 w-0.5 bg-[var(--edu-p-600)]" /></span>}
    </div>
  }
  return <div ref={raiz} onPointerDown={inicia} onPointerMove={move} onPointerUp={() => setAtivo(null)} className={cn('relative h-6 w-full touch-none select-none', desabilitado ? 'cursor-not-allowed' : 'cursor-pointer', className)}>
    <span className={cn('absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 rounded-full', cor.inativa)} />
    {tipo === 'continuo' && <span className={cn('absolute top-1/2 right-1.5 size-1 -translate-y-1/2 rounded-full', cor.ponto)} />}
    {paradas > 0 && Array.from({ length: paradas + 1 }, (_, i) => { const v = min + i * passo; const naAtiva = v <= b; return <span key={i} className={cn('absolute top-1/2 z-[1] size-1 -translate-x-1/2 -translate-y-1/2 rounded-full', naAtiva ? (desabilitado ? 'bg-[#E1E3E5]' : 'bg-[#E6136E]') : cor.ponto)} style={{ left: px(v) }} />})}
    <span className={cn('absolute top-1/2 h-4 -translate-y-1/2 rounded-sm', cor.ativa, lo === min && 'rounded-l-full', hi === max && 'rounded-r-full')} style={{ left: lo === min ? 0 : px(lo), right: hi === max ? 0 : `calc(100% - ${px(hi)})` }} />
    {intervalo ? <>{polegar(a, 0)}{polegar(b, 1)}</> : polegar(b, 1)}
  </div>
}
export function IndicadorPaginasSlider({ total, atual, onSelect, className }: { total: number; atual: number; onSelect?: (i: number) => void; className?: string }) {
  return <div role="tablist" aria-label="Páginas" className={cn('flex items-center justify-center gap-2', className)}>
    {Array.from({ length: total }, (_, i) => <button key={i} type="button" role="tab" aria-selected={i === atual} aria-label={`Página ${i + 1} de ${total}`} onClick={() => onSelect?.(i)}
      className={cn('h-2 rounded-full transition-all', i === atual ? 'w-4 bg-[var(--edu-p-600)]' : 'w-10 bg-[#DADDE3]')} />)}
  </div>
}
