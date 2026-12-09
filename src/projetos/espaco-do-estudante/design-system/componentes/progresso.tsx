import { cn } from '@/lib/utils'
import IconCheck from '~icons/material-symbols/check-rounded'
// Indicadores de progresso do EducaUI (Figma Progress indicators).
//   ProgressoLinear    = linear-determinate (0 a 100%) e linear-indeterminate: trilho de 4px #E1E7F8 e barra na cor principal.
//   ProgressoCircular  = circular-determinate (`valor`, 48px "bg" ou 20px "sm") e circular-indeterminate (sem `valor`, gira).
//   ItemEtapaContainer = Step_Item_Container: título 14 Bold e rótulo 14, marcador de 24px (#F86EAB; concluída com check, atual com anel), com linha de 1px.
//   MarcaEtapa         = Step_item_Mark: 24px; pendente (anel e número), concluída (círculo claro com check azul) e atual (azul cheio com número).
//   LoaderPinwheel / LoaderGrafismo = [animation] loader loading 02 e 01: o moinho de quatro cores girando (a animação original é Lottie; aqui é CSS).
export function ProgressoLinear({ valor, rotulo = 'Progresso', className }: { valor?: number; rotulo?: string; className?: string }) {
  const indet = valor === undefined
  return <div role="progressbar" aria-label={rotulo} aria-valuemin={0} aria-valuemax={100} aria-valuenow={indet ? undefined : Math.round(valor)} className={cn('relative h-1 w-full overflow-hidden rounded-full bg-[#E1E7F8]', className)}>
    {indet ? <span className="absolute inset-y-0 rounded-full bg-[var(--edu-p-600)]" style={{ animation: 'edu-linear-indet 1.6s ease-in-out infinite' }} /> : <span className="absolute inset-y-0 left-0 rounded-full bg-[var(--edu-p-600)] transition-[width] duration-300" style={{ width: `${Math.min(100, Math.max(0, valor))}%` }} />}
  </div>
}
export function ProgressoCircular({ valor, tamanho = 'bg', rotulo = 'Carregando', className }: { valor?: number; tamanho?: 'sm' | 'bg'; rotulo?: string; className?: string }) {
  const px = tamanho === 'bg' ? 48 : 20
  const traco = tamanho === 'bg' ? 4 : 2.5
  const r = (px - traco) / 2
  const c = 2 * Math.PI * r
  const indet = valor === undefined
  const parte = indet ? 0.25 : Math.min(100, Math.max(0, valor)) / 100
  return <svg role="progressbar" aria-label={rotulo} aria-valuemin={0} aria-valuemax={100} aria-valuenow={indet ? undefined : Math.round(valor)} width={px} height={px} viewBox={`0 0 ${px} ${px}`} className={cn(indet && 'animate-spin [animation-duration:1.2s]', className)}>
    <circle cx={px / 2} cy={px / 2} r={r} fill="none" stroke="#E1E7F8" strokeWidth={traco} />
    <circle cx={px / 2} cy={px / 2} r={r} fill="none" stroke="var(--edu-p-600)" strokeWidth={traco} strokeLinecap="round" strokeDasharray={`${c * parte} ${c}`} transform={`rotate(-90 ${px / 2} ${px / 2})`} className={cn(!indet && 'transition-[stroke-dasharray] duration-300')} />
  </svg>
}
export function ItemEtapaContainer({ titulo, rotulo, estado = 'concluida', linhaAntes, linhaDepois, escuro = true }: { titulo: string; rotulo?: string; estado?: 'concluida' | 'atual'; linhaAntes?: boolean; linhaDepois?: boolean; escuro?: boolean }) {
  return <div className={cn('flex items-stretch gap-3', escuro ? 'text-white' : 'text-[#15161F]')}>
    <div className="flex w-6 flex-col items-center"><span className={cn('w-px flex-1', linhaAntes ? (escuro ? 'bg-white' : 'bg-[#E1E7F8]') : 'bg-transparent')} />
      <span className={cn('grid size-6 shrink-0 place-items-center rounded-full', estado === 'concluida' ? 'bg-[#F86EAB] text-white' : 'border border-[#F86EAB] bg-white')}>{estado === 'concluida' ? <IconCheck className="size-4" /> : <span className="size-2.5 rounded-full bg-[#F86EAB]" />}</span>
      <span className={cn('w-px flex-1', linhaDepois ? (escuro ? 'bg-white' : 'bg-[#E1E7F8]') : 'bg-transparent')} /></div>
    <div className="py-2 text-sm leading-5"><p className="font-bold">{titulo}</p>{rotulo && <p>{rotulo}</p>}</div>
  </div>
}
export function MarcaEtapa({ numero, estado = 'pendente' }: { numero: number | string; estado?: 'pendente' | 'concluida' | 'atual' }) {
  return <span aria-current={estado === 'atual' ? 'step' : undefined} className={cn('grid size-7 place-items-center rounded-full text-sm leading-5',
    estado === 'pendente' && 'border border-[#E1E7F8] bg-white text-[#15161F]', estado === 'concluida' && 'bg-[#F2F4F6] text-[var(--edu-p-600)]', estado === 'atual' && 'bg-[var(--edu-p-600)] text-white')}>
    {estado === 'concluida' ? <IconCheck className="size-4" /> : numero}</span>
}
function Moinho({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <svg viewBox="0 0 32 32" aria-hidden className={className} style={style}><path d="M16 16V2a14 14 0 0 1 14 14z" fill="#D7382E" /><path d="M16 16h14a14 14 0 0 1-14 14z" fill="#27A24A" /><path d="M16 16v14A14 14 0 0 1 2 16z" fill="#F0B429" /><path d="M16 16H2A14 14 0 0 1 16 2z" fill="#14B8C8" /></svg>
}
export function LoaderPinwheel({ tamanho = 86, rotulo = 'Carregando', className }: { tamanho?: number; rotulo?: string; className?: string }) {
  return <span role="status" aria-label={rotulo} className={cn('inline-block', className)} style={{ width: tamanho, height: tamanho }}><Moinho className="size-full animate-spin [animation-duration:2.4s]" /></span>
}
export function LoaderGrafismo({ tamanho = 253, rotulo = 'Carregando', className }: { tamanho?: number; rotulo?: string; className?: string }) {
  const p = tamanho
  return <span role="status" aria-label={rotulo} className={cn('relative inline-block', className)} style={{ width: p, height: p }}>
    <Moinho className="absolute animate-spin [animation-duration:3s]" style={{ width: p * 0.55, height: p * 0.55, left: p * 0.04, top: p * 0.42 }} />
    <Moinho className="absolute animate-spin [animation-direction:reverse] [animation-duration:2.4s]" style={{ width: p * 0.55, height: p * 0.55, left: p * 0.34, top: p * 0.38 }} />
    <Moinho className="absolute animate-spin [animation-duration:3.6s]" style={{ width: p * 0.5, height: p * 0.5, left: p * 0.3, top: 0 }} />
  </span>
}
