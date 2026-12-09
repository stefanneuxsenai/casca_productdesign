import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import IconKeyboard from '~icons/material-symbols/keyboard-outline'
import { SeletorHorario } from './horario'
// Seletor de horário com relógio do EducaUI (Figma Time pickers → Dial picker). Cartão branco de raio 28px com título
// 12/16 Medium #444655, hora e minuto em caixas (a ativa em Primary Container #0D2ACF com número branco, a outra em
// #EAEFF3), relógio de 256px e ações Cancelar (vermelho) / OK em pílula de contorno, mais o ícone de teclado em rosa
// que troca para o Keyboard picker (`SeletorHorario`).
//   formato    = 12h (AM/PM em Tertiary #C8502F e anel de 1 a 12) ou 24h (anel externo de 1 a 12 e interno de 13 a 24).
//   orientacao = vertical (328x520: caixas em cima, AM/PM à direita, relógio embaixo) ou horizontal (572x384: caixas à
//                esquerda com AM/PM abaixo e relógio à direita).
// Primeiro escolhe-se a hora e, em seguida, o minuto (de 5 em 5 no relógio, 0 a 59 pelas caixas ou pelo teclado).
const dois = (n: number) => String(n).padStart(2, '0')
const TAM = 256, C = TAM / 2, R_EXT = 100, R_INT = 66
const ponto = (grau: number, raio: number) => ({ x: C + raio * Math.sin((grau * Math.PI) / 180), y: C - raio * Math.cos((grau * Math.PI) / 180) })
type Etapa = 'hora' | 'minuto'
function Face({ formato, etapa, hora, minuto, onHora, onMinuto }: { formato: '12h' | '24h'; etapa: Etapa; hora: number; minuto: number; onHora: (h: number) => void; onMinuto: (m: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [arrastando, setArrastando] = useState(false)
  const interno24 = formato === '24h' && etapa === 'hora'
  const numeros = etapa === 'hora'
    ? [...Array.from({ length: 12 }, (_, i) => ({ rot: i === 0 ? 12 : i, grau: i * 30, raio: R_EXT, valor: i === 0 ? 12 : i })),
       ...(interno24 ? Array.from({ length: 12 }, (_, i) => ({ rot: i === 0 ? 24 : 12 + i, grau: i * 30, raio: R_INT, valor: i === 0 ? 0 : 12 + i })) : [])]
    : Array.from({ length: 12 }, (_, i) => ({ rot: dois(i * 5), grau: i * 30, raio: R_EXT, valor: i * 5 }))
  const ativo = etapa === 'hora'
    ? (formato === '24h' ? (hora === 0 ? { grau: 0, raio: R_INT, rot: 24 } : hora > 12 ? { grau: (hora - 12) * 30, raio: R_INT, rot: hora } : { grau: (hora % 12) * 30, raio: R_EXT, rot: hora }) : { grau: (hora % 12) * 30, raio: R_EXT, rot: hora === 0 ? 12 : hora })
    : { grau: minuto * 6, raio: R_EXT, rot: minuto }
  const p = ponto(ativo.grau, ativo.raio)
  const escolher = (x: number, y: number) => {
    const caixa = ref.current?.getBoundingClientRect()
    if (!caixa) return
    const dx = x - (caixa.left + caixa.width / 2), dy = y - (caixa.top + caixa.height / 2)
    const grau = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360
    if (etapa === 'minuto') { onMinuto(Math.round(grau / 6) % 60); return }
    const n = Math.round(grau / 30) % 12
    const interno = interno24 && Math.hypot(dx, dy) < ((R_EXT + R_INT) / 2) * (caixa.width / TAM)
    onHora(interno ? (n === 0 ? 0 : 12 + n) : (n === 0 ? 12 : n))
  }
  return <div ref={ref} role="group" aria-label={etapa === 'hora' ? 'Relógio de horas' : 'Relógio de minutos'} className={cn('relative shrink-0 touch-none rounded-full select-none', formato === '24h' ? 'bg-[#E1E3E5]' : 'bg-[#EAEFF3]')} style={{ width: TAM, height: TAM }}
    onPointerDown={(e) => { setArrastando(true); e.currentTarget.setPointerCapture(e.pointerId); escolher(e.clientX, e.clientY) }}
    onPointerMove={(e) => arrastando && escolher(e.clientX, e.clientY)}
    onPointerUp={() => setArrastando(false)}>
    <svg width={TAM} height={TAM} className="pointer-events-none absolute inset-0" aria-hidden>
      <line x1={C} y1={C} x2={p.x} y2={p.y} stroke="var(--edu-p-600, var(--edu-p-600))" strokeWidth="2" />
      <circle cx={C} cy={C} r="3" fill="var(--edu-p-600, var(--edu-p-600))" />
      <circle cx={p.x} cy={p.y} r="24" fill="var(--edu-p-600, var(--edu-p-600))" />
    </svg>
    {numeros.map((n) => { const q = ponto(n.grau, n.raio); const sel = n.raio === ativo.raio && n.grau === ativo.grau; return <span key={`${n.raio}-${n.rot}`} className={cn('pointer-events-none absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center text-base leading-6 tabular-nums', sel ? 'text-white' : n.raio === R_INT ? 'text-sm' : 'text-[#15161F]', sel && 'z-10')} style={{ left: q.x, top: q.y }}>{n.rot}</span> })}
    {etapa === 'minuto' && minuto % 5 !== 0 && <span className="pointer-events-none absolute z-10 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center text-base text-white tabular-nums" style={{ left: p.x, top: p.y }}>{minuto}</span>}
  </div>
}
function Periodo({ valor, onChange, horizontal }: { valor: 'AM' | 'PM'; onChange: (p: 'AM' | 'PM') => void; horizontal?: boolean }) {
  return <div role="radiogroup" aria-label="Período" className={cn('flex overflow-hidden rounded-lg border border-[#757687] text-sm leading-5 font-medium', horizontal ? 'h-10 w-full' : 'h-20 w-[52px] flex-col')}>
    {(['AM', 'PM'] as const).map((p) => <button key={p} type="button" role="radio" aria-checked={valor === p} onClick={() => onChange(p)} className={cn('flex-1 transition-colors', valor === p ? 'bg-[#C8502F] text-white' : 'bg-[#EAEFF3] text-[#444655] hover:bg-[#E1E3E5]', !horizontal && p === 'AM' && 'border-b border-[#757687]', horizontal && p === 'AM' && 'border-r border-[#757687]')}>{p}</button>)}
  </div>
}
export function SeletorRelogio({ valor = '07:00', formato = '12h', orientacao = 'vertical', onConfirmar, onCancelar, titulo = 'Selecionar horário' }: {
  /** Horário em 24h ("HH:MM"), também nos dois formatos. */
  valor?: string
  formato?: '12h' | '24h'
  orientacao?: 'vertical' | 'horizontal'
  onConfirmar: (horario: string) => void
  onCancelar?: () => void
  titulo?: string
}) {
  const [h0, m0] = valor.split(':').map(Number)
  const [hora, setHora] = useState(h0 || 0)
  const [minuto, setMinuto] = useState(m0 || 0)
  const [etapa, setEtapa] = useState<Etapa>('hora')
  const [teclado, setTeclado] = useState(false)
  if (teclado) return <SeletorHorario valor={`${dois(hora)}:${dois(minuto)}`} formato={formato} titulo={titulo} onConfirmar={onConfirmar} onCancelar={onCancelar} onAlternar={() => setTeclado(false)} />
  const periodo: 'AM' | 'PM' = hora >= 12 ? 'PM' : 'AM'
  const mostrado = formato === '12h' ? (hora % 12 === 0 ? 12 : hora % 12) : hora
  const definirHora = (h: number) => { setHora(formato === '12h' ? (h % 12) + (periodo === 'PM' ? 12 : 0) : h); setEtapa('minuto') }
  const definirPeriodo = (p: 'AM' | 'PM') => setHora((hora % 12) + (p === 'PM' ? 12 : 0))
  const horizontal = orientacao === 'horizontal'
  const caixa = (ativa: boolean) => cn('grid place-items-center rounded-lg tabular-nums transition-colors', formato === '24h' && !ativa ? 'bg-[#E1E3E5]' : !ativa ? 'bg-[#EAEFF3]' : '', ativa ? 'bg-[var(--edu-p-700,var(--edu-p-700))] text-white' : 'text-[#15161F]', horizontal ? 'h-20 w-24 text-[45px] leading-[52px]' : 'h-20 w-24 text-[57px] leading-[64px]')
  const caixas = <div className="flex items-center">
    <button type="button" aria-label="Hora" aria-pressed={etapa === 'hora'} onClick={() => setEtapa('hora')} className={caixa(etapa === 'hora')}>{dois(mostrado)}</button>
    <span aria-hidden className="w-6 text-center text-[57px] leading-[64px] text-[#15161F]">:</span>
    <button type="button" aria-label="Minuto" aria-pressed={etapa === 'minuto'} onClick={() => setEtapa('minuto')} className={caixa(etapa === 'minuto')}>{dois(minuto)}</button>
  </div>
  const acoes = <div className={cn('flex items-center justify-between', horizontal ? 'pt-6' : 'pt-0')}>
    <button type="button" aria-label="Alternar para o teclado" title="Teclado" onClick={() => setTeclado(true)} className="grid size-10 place-items-center rounded-full text-[#E6136E] hover:bg-black/5"><IconKeyboard className="size-6" /></button>
    <div className="flex gap-2">
      {onCancelar && <Button type="button" variant="outline" className="rounded-full border-[#E1E7F8] text-[#D41F1F]" onClick={onCancelar}>Cancelar</Button>}
      <Button type="button" variant="outline" className="rounded-full border-[#E1E7F8] text-primary" onClick={() => onConfirmar(`${dois(hora)}:${dois(minuto)}`)}>OK</Button>
    </div>
  </div>
  const rotuloTitulo = <p className="pb-5 text-xs leading-4 font-medium text-[#444655]">{titulo}</p>
  if (horizontal) return <div className="w-[572px] max-w-full rounded-[28px] bg-white p-6 shadow-[0_2px_6px_2px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.3)]">
    {rotuloTitulo}
    <div className="flex items-center justify-between gap-6">
      <div className="flex w-[216px] flex-col gap-3">{caixas}{formato === '12h' && <Periodo valor={periodo} onChange={definirPeriodo} horizontal />}</div>
      <Face formato={formato} etapa={etapa} hora={hora} minuto={minuto} onHora={definirHora} onMinuto={setMinuto} />
    </div>
    {acoes}
  </div>
  return <div className="w-[328px] max-w-full rounded-[28px] bg-white p-6 shadow-[0_2px_6px_2px_rgb(0_0_0/0.15),0_1px_2px_rgb(0_0_0/0.3)]">
    {rotuloTitulo}
    <div className="flex items-center justify-between gap-3">{caixas}{formato === '12h' && <Periodo valor={periodo} onChange={definirPeriodo} />}</div>
    <div className="flex justify-center py-5"><Face formato={formato} etapa={etapa} hora={hora} minuto={minuto} onHora={definirHora} onMinuto={setMinuto} /></div>
    {acoes}
  </div>
}
