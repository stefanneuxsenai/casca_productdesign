import { cn } from '@/lib/utils'
import grafismoEscola from '../ilustracoes/img/grafismo-escola.svg'
import fotoPadrao from '../ilustracoes/img/foto-estudante.png'
import senaiMobile from '../ilustracoes/img/id-senai-mobile.svg'
import senaiDesktop from '../ilustracoes/img/id-senai-desktop.svg'
import uniMobile from '../ilustracoes/img/id-unisenai-mobile.svg'
import uniDesktop from '../ilustracoes/img/id-unisenai-desktop.svg'

// Quadro de horário e identificação do EducaUI (Figma "EducaUI - Design System", ↳ Cards, "Cards - Conjunto"):
//   EventoAula                     = Card_Events_Types: "widget" (faixa colorida, mobile) ou "desktop" (barra lateral colorida).
//   CartaoCalendarioDia            = Card_Calendar_Widget_Date_Event (304x148): dia da semana, dia, nº de eventos e até 3 aulas.
//   CartaoCalendarioDiaDesktop     = CardDesktop_Calendar_Widget_Date_Event (604x186): minicalendário do mês e as aulas.
//   CartaoIdentificacao            = Card_ID_Widget: Type SESI / SENAI / Uni SENAI × Device Mobile (108x148) / Desktop (371x102).
//   GrupoQuadroHorario             = Group_Home_Calendar_ID_Mobile: título "Quadro de horário · Hoje" e a faixa com rolagem
//                                    horizontal (encaixe) com o cartão do dia e o de identificação.
export type Aula = { titulo: string; horario: string; sala: string; cor: string }
export type { Instituicao } from './instituicao'
import type { Instituicao } from './instituicao'

export function EventoAula({ aula, variante = 'widget' }: { aula: Aula; variante?: 'widget' | 'desktop' }) {
  if (variante === 'desktop') return <span className="flex py-0.5">
    <span aria-hidden className="w-[5px] shrink-0 rounded-l-lg" style={{ background: aula.cor }} />
    <span className="min-w-0 flex-1 rounded-r-lg border border-l-0 border-[#E1E7F8] bg-[#F8FAFC] py-1 pr-2 pl-1.5">
      <span className="block truncate text-xs leading-4 font-bold text-[#15161F]">{aula.titulo}</span>
      <span className="block truncate text-xs leading-4 text-[#8B8B97]">{aula.horario} {aula.sala}</span>
    </span>
  </span>
  return <span className="block py-0.5">
    <span className="block h-8 rounded-lg px-2 py-1 text-xsmall text-white" style={{ background: aula.cor }}>
      <span className="block truncate font-bold">{aula.titulo}</span>
      <span className="flex justify-between gap-4"><span className="shrink-0">{aula.horario}</span><span className="truncate">{aula.sala}</span></span>
    </span>
  </span>
}

const plural = (n: number) => `${n} ${n === 1 ? 'evento' : 'eventos'}`

export function CartaoCalendarioDia({ diaSemana, dia, aulas, totalEventos, onClick, className }: { diaSemana: string; dia: string; aulas: Aula[]; totalEventos?: number; onClick?: () => void; className?: string }) {
  const total = totalEventos ?? aulas.length
  return <button type="button" onClick={onClick} aria-label={`Quadro de horário: ${diaSemana} ${dia}, ${plural(total)}`}
    className={cn('flex h-[148px] w-[304px] shrink-0 gap-3 rounded-xl bg-white px-4 py-3 text-left active:scale-[0.99]', className)}>
    <span className="flex w-[68px] shrink-0 flex-col justify-between">
      <span className="block">
        <span className="block text-sm leading-5 font-bold tracking-[0.3px] text-[#15161F]">{diaSemana}</span>
        <span className="block text-[36px] leading-[44px] text-[#15161F]">{dia}</span>
      </span>
      <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{plural(total)}</span>
    </span>
    <span className="flex w-[192px] flex-col gap-0.5">{aulas.slice(0, 3).map((a) => <EventoAula key={`${a.titulo}-${a.horario}`} aula={a} />)}</span>
  </button>
}

const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
const diasSemana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

/** Minicalendário do mês: fins de semana em cinza, dia selecionado em círculo na cor principal. */
function MiniCalendario({ data }: { data: Date }) {
  const ano = data.getFullYear(), mes = data.getMonth()
  const inicio = new Date(ano, mes, 1).getDay()
  const total = new Date(ano, mes + 1, 0).getDate()
  const celulas: (number | null)[] = [...Array(inicio).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]
  return <div className="w-[174px] shrink-0">
    <p className="pb-1 text-sm leading-5 font-bold text-[#15161F]">{meses[mes]}</p>
    <div className="grid grid-cols-7 text-center text-xsmall" role="grid" aria-label={`${meses[mes]} de ${ano}`}>
      {diasSemana.map((d, i) => <span key={`s${i}`} className="grid h-[22px] place-items-center text-[#8B8B97]">{d}</span>)}
      {celulas.map((d, i) => {
        const fimDeSemana = i % 7 === 0 || i % 7 === 6
        const hoje = d === data.getDate()
        return <span key={i} className="grid h-[25px] place-items-center">{d && <span aria-current={hoje ? 'date' : undefined} className={cn('grid size-[22px] place-items-center rounded-full', hoje ? 'bg-primary text-white' : fimDeSemana ? 'text-[#8B8B97]' : 'text-[#15161F]')}>{d}</span>}</span>
      })}
    </div>
  </div>
}

export function CartaoCalendarioDiaDesktop({ data, aulas, totalEventos, onClick, className }: { data: Date; aulas: Aula[]; totalEventos?: number; onClick?: () => void; className?: string }) {
  const total = totalEventos ?? aulas.length
  const resto = total - Math.min(3, aulas.length)
  return <button type="button" onClick={onClick} aria-label={`Quadro de horário, ${plural(total)}`} className={cn('flex w-[604px] max-w-full gap-6 rounded-xl bg-white px-4 py-3 text-left', className)}>
    <MiniCalendario data={data} />
    <span className="flex min-w-0 flex-1 flex-col gap-1.5">
      {aulas.slice(0, 3).map((a) => <EventoAula key={`${a.titulo}-${a.horario}`} aula={a} variante="desktop" />)}
      {resto > 0 && <span className="text-right text-xs leading-4 text-[#8B8B97]">+{plural(resto)}</span>}
    </span>
  </button>
}

const grafismos: Record<Instituicao, { mobile?: string; desktop?: string }> = { sesi: {}, senai: { mobile: senaiMobile, desktop: senaiDesktop }, unisenai: { mobile: uniMobile, desktop: uniDesktop } }

export function CartaoIdentificacao({ instituicao = 'sesi', dispositivo = 'mobile', foto = fotoPadrao, onClick, className }: { instituicao?: Instituicao; dispositivo?: 'mobile' | 'desktop'; foto?: string; onClick?: () => void; className?: string }) {
  const mobile = dispositivo === 'mobile'
  const arte = grafismos[instituicao][dispositivo]
  return <button type="button" onClick={onClick} className={cn('relative shrink-0 overflow-hidden rounded-xl bg-white p-4 active:scale-[0.99]', mobile ? 'flex h-[148px] w-[108px] flex-col items-center gap-2' : 'flex h-[102px] w-[371px] max-w-full items-center justify-center gap-2', className)}>
    {/* Grafismo da instituição (SESI: Grafismo_Escola; SENAI e Uni SENAI: ícones da marca) */}
    {instituicao === 'sesi' ? (mobile
      ? <img src={grafismoEscola} alt="" aria-hidden className="pointer-events-none absolute top-8 -left-[43px] size-[145px] max-w-none rotate-180" />
      : <>
        <img src={grafismoEscola} alt="" aria-hidden className="pointer-events-none absolute -top-[9px] -left-[26px] size-[145px] max-w-none rotate-180" />
        <img src={grafismoEscola} alt="" aria-hidden className="pointer-events-none absolute -top-11 left-[261px] size-[136px] max-w-none" />
      </>)
      : arte && <img src={arte} alt="" aria-hidden className="pointer-events-none absolute inset-0 size-full" />}
    {mobile
      ? <><span className="relative w-[88px] text-center text-sm leading-5 font-bold tracking-[0.1px] text-[#15161F]">Identificação Estudantil</span><img src={foto} alt="" aria-hidden className="relative size-[70px] rounded-full object-cover" /></>
      : <><img src={foto} alt="" aria-hidden className="relative size-[70px] shrink-0 rounded-full object-cover" /><span className="relative text-sm leading-5 font-bold tracking-[0.1px] whitespace-nowrap text-[#15161F]">Identificação Estudantil</span></>}
  </button>
}

export function GrupoQuadroHorario({ diaSemana, dia, aulas, totalEventos, instituicao, onAbrirQuadro, onAbrirIdentificacao }: {
  diaSemana: string
  dia: string
  aulas: Aula[]
  totalEventos?: number
  instituicao?: Instituicao
  onAbrirQuadro?: () => void
  onAbrirIdentificacao?: () => void
}) {
  return <section className="space-y-3">
    <h2 className="flex gap-3 px-4 text-base leading-6 tracking-[0.2px]">
      <span className="font-bold !text-[#15161F]">Quadro de horário</span>
      <span className="font-medium text-[#8B8B97]">Hoje</span>
    </h2>
    {/* Rolagem horizontal do Figma (overflow HORIZONTAL): desliza para o lado e encaixa em cada cartão */}
    <div className="flex h-[148px] snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto overscroll-x-contain px-4 [scrollbar-width:none]">
      <CartaoCalendarioDia diaSemana={diaSemana} dia={dia} aulas={aulas} totalEventos={totalEventos} onClick={onAbrirQuadro} className="snap-start" />
      <CartaoIdentificacao instituicao={instituicao} onClick={onAbrirIdentificacao} className="snap-start" />
    </div>
  </section>
}
