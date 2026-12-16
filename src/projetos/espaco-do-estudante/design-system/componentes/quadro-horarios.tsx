import { Fragment, useState, type ReactNode } from 'react'
import { Popover } from '@base-ui/react/popover'
import IconCalendario from '~icons/material-symbols/calendar-month-rounded'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconCerto from '~icons/material-symbols/check-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-new-rounded'
import IconCursos from '~icons/material-symbols/school-outline-rounded'
import IconBaixar from '~icons/material-symbols/download-rounded'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconLocal from '~icons/material-symbols/location-on-outline-rounded'
import { cn } from '@/lib/utils'
import { ItemMenuAjuda, MenuSelecaoAjuda } from './central-ajuda-contato'
import { FolhaModal } from './folha-modal'
// Quadro de horários (Figma ↳ Estudante › Quadro de horários, nó 96862:7667):
//   CabecalhoQuadro   = bloco #F2F4F6 com cantos de baixo 16: barra (Voltar azul 14 Medium, título 16 Bold, à direita o capelo
//                       "Cursos" ou o texto "Cursos" e o ícone de baixar), "Terça 6 de Setembro ▾" (16 Bold, seta azul) e a
//                       faixa Dom a Sáb (pílulas 40x46, borda #E1E7F8, a escolhida em #1932D4 com texto branco).
//   GradeQuadro       = linhas de hora de 06:00 a 23:00 (48px por hora, 0,8px por minuto; texto 12 #444655 e linha #E1E7F8),
//                       cartões de aula a 56px da esquerda e a linha vermelha #D41F1F da hora atual com a etiqueta "08:30".
//                       As aulas empurram as linhas seguintes quando o texto passa da duração (como no Figma).
//   CartaoAula        = Card_Events_Types: raio 8, cor da aula (amarelo #DDB71D, vermelho #F1757C, roxo #A93A8D, azul #8993E1),
//                       texto branco: horário 14 Bold e "Horário Local" 12, UC 14/20 Bold, Local e Docente 12/16 e, quando
//                       há, o encontro (Presencial / Síncrono mediado) com ícone de local.
//   BlocoSemAula      = bloco #F2F4F6 de 06:30 às 12:00 com "Sem aula" 16.
//   DetalheAula       = Modal detalhes: UC 22/28, Docente 14 Bold, linhas Modalidade, Horário, Sala de aula, Polo, Encontro
//                       (rótulo 12 Bold e valor 16 à direita) e o cartão Observação; na avaliação, "Avaliação aplicada" e
//                       "Solicitar segunda chamada"; no AVA, o link do ambiente no lugar da sala e do polo.
export type CorAula = 'amarelo' | 'vermelho' | 'roxo' | 'azul'
export type AulaQuadro = {
  id: string
  inicio: string
  fim: string
  cor: CorAula
  titulo: string
  local: string
  docente: string
  horario: 'Local' | 'Brasília'
  encontro: 'Presencial' | 'Síncrono mediado'
  encontroNoCartao: boolean
  tipo: 'presencial' | 'avaliacao' | 'ava'
  modalidade: string
  sala: string
  polo: string
  observacao: string
  curso: string
}
const coresAula: Record<CorAula, string> = { amarelo: 'bg-[#DDB71D]', vermelho: 'bg-[#F1757C]', roxo: 'bg-[#A93A8D]', azul: 'bg-[#8993E1]' }
const minutos = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5))
const PPM = 0.8
const DESLOC = 11
const alturaCartao = (a: AulaQuadro) => (a.encontroNoCartao ? 105 : 87)
/** Posições da grade: `y(min)` devolve a linha do minuto do dia; os cartões empurram as horas seguintes. */
export function calcularGrade(aulas: AulaQuadro[]) {
  const insercoes: { hora: number; px: number }[] = []
  const y = (min: number) => (min - 360) * PPM + insercoes.reduce((s, i) => (i.hora * 60 <= min ? s + i.px : s), 0)
  const cartoes: { aula: AulaQuadro; top: number; altura: number }[] = []
  let fimAnterior: number | undefined
  for (const aula of [...aulas].sort((a, b) => minutos(a.inicio) - minutos(b.inicio))) {
    const ini = minutos(aula.inicio)
    const fim = minutos(aula.fim)
    let top = y(ini) + DESLOC
    if (fimAnterior !== undefined && top < fimAnterior + 5) { const empurrao = fimAnterior + 5 - top; insercoes.push({ hora: Math.floor(ini / 60), px: empurrao }); top += empurrao }
    const altura = alturaCartao(aula)
    const base = top + altura
    const folga = fim % 60 === 0 ? 20 : 5
    const falta = base + folga - (y(fim) + DESLOC)
    if (falta > 0) insercoes.push({ hora: Math.floor(fim / 60), px: falta })
    cartoes.push({ aula, top, altura })
    fimAnterior = base
  }
  return { y, cartoes, altura: y(23 * 60) + 70 }
}
const barraBotao = 'flex h-10 items-center rounded-full text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-800)] active:bg-[var(--edu-p-100)]'
export function CabecalhoQuadro({ titulo, dias, selecionado, onSelecionar, onVoltar, onCursos, onBaixar, onExpandir, cursosTexto, semMatricula, calendario }: {
  titulo?: string
  dias: { data: Date; abreviacao: string }[]
  selecionado?: number
  onSelecionar?: (indice: number) => void
  onVoltar: () => void
  onCursos?: () => void
  onBaixar?: () => void
  onExpandir?: () => void
  cursosTexto?: boolean
  semMatricula?: boolean
  /** Calendário do mês aberto: ocupa o lugar da data e da faixa de dias. */
  calendario?: ReactNode
}) {
  return <header data-barra-topo className="sticky top-0 z-30 rounded-b-2xl bg-[#F2F4F6] pt-1 pb-4 shadow-[0_1px_0_#F2F4F6]">
    <div className="relative flex h-10 items-center justify-center px-2">
      <button type="button" onClick={onVoltar} className={cn(barraBotao, 'absolute left-2 gap-1 px-2')}><IconVoltar className="size-[18px]" aria-hidden />Voltar</button>
      <h1 className="text-base leading-6 !font-bold !text-[#15161F]">Quadro de horários</h1>
      <div className="absolute right-2 flex items-center">
        {semMatricula
          ? <span className="px-3 text-sm leading-5 font-medium tracking-[0.1px] text-[#8B8B97]">Cursos</span>
          : <>
              {cursosTexto
                ? <button type="button" onClick={onCursos} className={cn(barraBotao, 'px-3')}>Cursos</button>
                : <button type="button" onClick={onCursos} aria-label="Cursos" className={cn(barraBotao, 'w-10 justify-center')}><IconCursos className="size-6" aria-hidden /></button>}
              <button type="button" onClick={onBaixar} aria-label="Baixar quadro de horário" className={cn(barraBotao, 'w-10 justify-center')}><IconBaixar className="size-6" aria-hidden /></button>
            </>}
      </div>
    </div>
    {calendario}
    {!calendario && titulo && <>
      <button type="button" onClick={onExpandir} className="mt-3 flex h-6 w-full items-center justify-between px-4 text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">
        <span>{titulo}</span><IconSeta className="size-6 text-[var(--edu-p-600)]" aria-hidden />
      </button>
      <div role="group" aria-label="Dias da semana" className="mt-3 flex justify-between px-4">
        {dias.map((d, i) => {
          const ativo = selecionado === i
          return <button key={i} type="button" aria-pressed={ativo} onClick={() => onSelecionar?.(i)}
            className={cn('flex h-[46px] w-10 flex-col items-center justify-center rounded-full border text-xs leading-4 tracking-[0.4px]', ativo ? 'border-transparent bg-[var(--edu-p-600)] text-white' : 'border-[#E1E7F8] text-[#8B8B97] active:bg-white')}>
            <span>{d.abreviacao}</span><span>{d.data.getDate()}</span>
          </button>
        })}
      </div>
    </>}
  </header>
}
export function CartaoAula({ aula, top, altura, onClick }: { aula: AulaQuadro; top: number; altura: number; onClick?: () => void }) {
  return <button type="button" onClick={onClick} style={{ top, height: altura }}
    className={cn('absolute right-4 left-14 flex flex-col overflow-hidden rounded-lg px-4 py-2 text-left text-white active:opacity-90', coresAula[aula.cor])}>
    <span className="flex items-center justify-between text-sm leading-5 font-bold tracking-[0.25px]"><span>{aula.inicio} - {aula.fim}</span><span className="text-xs leading-4 font-normal tracking-[0.4px]">{aula.horario === 'Local' ? 'Horário Local' : 'Horário de Brasília'}</span></span>
    <span className="truncate text-sm leading-5 font-bold tracking-[0.25px]">{aula.titulo}</span>
    <span className="truncate text-xs leading-4 tracking-[0.4px]">{aula.local}</span>
    <span className="truncate text-xs leading-4 tracking-[0.4px]">Docente: {aula.docente}</span>
    {aula.encontroNoCartao && <span className="mt-0.5 flex items-center gap-1 text-xs leading-4 tracking-[0.4px]"><IconLocal className="size-4" aria-hidden />{aula.encontro}</span>}
  </button>
}
export function BlocoSemAula({ top, altura }: { top: number; altura: number }) {
  return <div style={{ top, height: altura }} className="absolute right-4 left-14 rounded-lg bg-[#F2F4F6] px-2 py-2 text-base leading-6 tracking-[0.5px] text-[#15161F]">Sem aula</div>
}
/** Grade do dia: `agora` é o minuto do dia (só no dia de hoje); sem aulas mostra o bloco "Sem aula". */
export function GradeQuadro({ aulas, agora, onAula }: { aulas: AulaQuadro[]; agora?: number; onAula?: (a: AulaQuadro) => void }) {
  const grade = calcularGrade(aulas)
  const hh = (h: number) => `${String(h).padStart(2, '0')}:00`
  const horas = Array.from({ length: 18 }, (_, i) => i + 6)
  return <div className="relative mt-3" style={{ height: grade.altura }}>
    {horas.map((h) => <Fragment key={h}>
      <span style={{ top: grade.y(h * 60) - 8 }} className="absolute left-4 w-9 text-xs leading-4 tracking-[0.4px] text-[#444655]">{hh(h)}</span>
      <span aria-hidden style={{ top: grade.y(h * 60) }} className="absolute right-4 left-[52px] h-px bg-[#E1E7F8]" />
    </Fragment>)}
    {aulas.length === 0 && <BlocoSemAula top={grade.y(6 * 60 + 30)} altura={grade.y(12 * 60) - grade.y(6 * 60 + 30)} />}
    {grade.cartoes.map((c) => <CartaoAula key={c.aula.id} aula={c.aula} top={c.top} altura={c.altura} onClick={() => onAula?.(c.aula)} />)}
    {agora !== undefined && agora >= 360 && <div aria-label="Hora atual" style={{ top: grade.y(agora) - 8 }} className="pointer-events-none absolute right-4 left-3 z-10 flex h-4 items-center">
      <span className="rounded-full bg-[#D41F1F] px-1.5 text-xs leading-4 tracking-[0.4px] text-white">{`${String(Math.floor(agora / 60)).padStart(2, '0')}:${String(agora % 60).padStart(2, '0')}`}</span>
      <span className="h-0.5 flex-1 bg-[#D41F1F]" />
    </div>}
  </div>
}
function Linha({ rotulo, apoio, children }: { rotulo: string; apoio?: string; children: ReactNode }) {
  return <div className="flex items-start justify-between gap-4 py-3">
    <span className="flex shrink-0 flex-col"><span className="text-xs leading-4 font-bold tracking-[0.4px] text-[#15161F]">{rotulo}</span>{apoio && <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{apoio}</span>}</span>
    <span className="text-right text-base leading-6 tracking-[0.5px] text-[#15161F]">{children}</span>
  </div>
}
export function DetalheAula({ aula, aberto, onFechar, onSegundaChamada }: { aula?: AulaQuadro; aberto: boolean; onFechar: () => void; onSegundaChamada?: () => void }) {
  return <FolhaModal aberto={aberto} onFechar={onFechar} rotulo={aula?.titulo ?? 'Detalhes da aula'} className="rounded-t-2xl">
    {aula && <div className="flex flex-col px-4 pt-8 pb-4">
      <h2 className="pr-10 text-[22px] leading-7 !font-normal !text-[#15161F]">{aula.titulo}</h2>
      <p className="text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]">Docente: {aula.docente}</p>
      <div className="mt-4">
        <Linha rotulo="Modalidade">{aula.modalidade}</Linha>
        <Linha rotulo="Horário" apoio={aula.horario === 'Local' ? 'Horário Local' : 'Horário de Brasília'}>{aula.inicio} - {aula.fim}</Linha>
        {aula.tipo === 'ava'
          ? <Linha rotulo="Sala de aula"><span className="text-sm leading-5 font-bold tracking-[0.25px] text-[var(--edu-p-700)]">Ambiente Virtual de Aprendizagem</span></Linha>
          : <><Linha rotulo="Sala de aula">{aula.sala}</Linha><Linha rotulo="Polo">{aula.polo}</Linha></>}
        <Linha rotulo="Encontro">{aula.encontro}</Linha>
      </div>
      <div className="mt-2 flex flex-col rounded-lg bg-[#F2F4F6] px-2 py-2"><span className="text-xs leading-4 font-bold tracking-[0.4px] text-[#15161F]">Observação</span><span className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{aula.observacao}</span></div>
      {aula.tipo === 'avaliacao' && <div className="mt-3 flex items-center justify-between rounded-lg border border-[#E1E7F8] px-2 py-2 text-xs leading-4 tracking-[0.4px]">
        <span className="text-[#D41F1F]">Avaliação aplicada</span>
        <button type="button" onClick={onSegundaChamada} className="font-bold text-[var(--edu-p-700)]">Solicitar segunda chamada</button>
      </div>}
    </div>}
  </FolhaModal>
}

// Calendário do mês (variante Expand do Resume_Full_Calendar, 97578:96475): chip com o mês e a lista de meses, X para fechar,
// semana Dom a Sáb (fim de semana em cinza), o dia escolhido em pílula azul, hoje em negrito e, nos dias com aula, dois traços
// e a quantidade de eventos. Tocar num dia escolhe o dia e fecha.
const nomesMes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
const mesmaData = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
export function CalendarioMes({ mes, selecionado, hoje, eventosDoDia, onMes, onSelecionar, onFechar }: { mes: Date; selecionado: Date; hoje: Date; eventosDoDia: (d: Date) => number; onMes: (m: Date) => void; onSelecionar: (d: Date) => void; onFechar: () => void }) {
  const [menu, setMenu] = useState(false)
  const ano = mes.getFullYear(), m = mes.getMonth()
  const vazios = new Date(ano, m, 1).getDay()
  const dias = new Date(ano, m + 1, 0).getDate()
  const semanas = Array.from({ length: Math.ceil((vazios + dias) / 7) }, (_, w) => Array.from({ length: 7 }, (_, i) => { const n = w * 7 + i - vazios + 1; return n >= 1 && n <= dias ? new Date(ano, m, n) : undefined }))
  return <div className="mt-3 px-4">
    <div className="flex items-center justify-between">
      <Popover.Root open={menu} onOpenChange={setMenu}>
        <Popover.Trigger className="flex h-8 items-center gap-2 rounded-full border border-[#E1E7F8] bg-[#EDF0FF] px-3 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)]"><IconCalendario className="size-[18px]" aria-hidden />{nomesMes[m]}<IconSeta className="-mr-2 size-6" aria-hidden /></Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner side="bottom" align="start" sideOffset={4} className="z-50">
            <Popover.Popup data-slot="menu-mes-quadro" className="max-h-[320px] w-[216px] overflow-y-auto rounded bg-[#F2F4F6] py-2 shadow-(--edu-elevacao-2) outline-none">
              <div role="listbox" aria-label={`Meses de ${ano}`}>
                {nomesMes.map((n, i) => <button key={n} type="button" role="option" aria-selected={i === m} onClick={() => { onMes(new Date(ano, i, 1)); setMenu(false) }} className={cn('flex h-10 w-full items-center px-3 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#15161F]/[0.08]', i === m && 'bg-[#15161F]/[0.06]')}>{n} {ano}</button>)}
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
      <button type="button" onClick={onFechar} aria-label="Fechar calendário" className="grid size-10 place-items-center rounded-full text-[#444655] active:bg-[#15161F]/10"><IconFechar className="size-6" aria-hidden /></button>
    </div>
    <div className="mt-2 grid grid-cols-7 text-center text-xs leading-4 tracking-[0.4px]">
      {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((n, i) => <span key={n} className={cn('py-2 font-bold', i === 0 || i === 6 ? 'text-[#8B8B97]' : 'text-[#15161F]')}>{n}</span>)}
    </div>
    {semanas.map((sem, w) => <div key={w} className="grid grid-cols-7">
      {sem.map((d, i) => {
        if (!d) return <span key={i} />
        const n = eventosDoDia(d)
        const sel = mesmaData(d, selecionado)
        return <button key={i} type="button" onClick={() => onSelecionar(d)} aria-pressed={sel} aria-label={`${d.getDate()} de ${nomesMes[m]}`} className="flex min-h-[44px] flex-col items-center pt-1 text-sm leading-5 tracking-[0.25px]">
          <span className={cn('grid h-8 min-w-12 place-items-center rounded-full', sel ? 'bg-[var(--edu-p-600)] font-bold text-white' : mesmaData(d, hoje) ? 'font-bold text-[#15161F]' : i === 0 || i === 6 ? 'font-bold text-[#8B8B97]' : 'text-[#15161F]')}>{d.getDate()}</span>
          {n > 0 && <span className="flex flex-col items-center gap-px"><span aria-hidden className="h-0.5 w-[22px] bg-[#8B8B97]" /><span aria-hidden className="h-0.5 w-[22px] bg-[#8B8B97]" /><span className="text-xsmall text-[#8B8B97]">+{n}</span></span>}
        </button>
      })}
    </div>)}
  </div>
}
// ── Desktop (app na web, schedule_screen com isXl) ──
//   GradeSemanaQuadro = schedule_widget_weekly_daily no Desktop: coluna de horas (06:00–23:00, 64px por hora) e 7 colunas Dom a Sáb;
//                       cabeçalho com o dia e a data (hoje em pílula na cor do perfil), linha vermelha da hora atual na coluna de hoje,
//                       aulas em cartões compactos na cor da aula (schedule_item_widget: texto 10/12, UC em até 2 linhas, marca de
//                       prova) e "Sem aula" no dia vazio.
//   GradeMesQuadro    = ScheduleWidgetMonthly (só no Desktop): grade do mês com as aulas do dia em chips de uma linha e "+N".
//   MenuCursosQuadro  = schedule_enrollment_selector_widget no Desktop: "Cursos" abre um menu suspenso com as caixas de seleção.
const abrevDias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const PPH = 64
export function GradeSemanaQuadro({ dias, hoje, agora, onAula }: { dias: { data: Date; aulas: AulaQuadro[] }[]; hoje: Date; agora?: number; onAula?: (a: AulaQuadro) => void }) {
  const horas = Array.from({ length: 18 }, (_, i) => i + 6)
  const y = (min: number) => ((min - 360) / 60) * PPH
  const altura = y(23 * 60) + 16
  return <section aria-label="Semana" className="overflow-hidden rounded-2xl bg-white">
    <div className="grid grid-cols-[56px_repeat(7,minmax(0,1fr))] bg-[var(--edu-p-600)] text-center text-sm leading-5 font-bold tracking-[0.1px] text-white">
      <span />
      {dias.map((d, i) => <span key={i} className="py-2">{abrevDias[d.data.getDay()]}</span>)}
    </div>
    <div className="grid grid-cols-[56px_repeat(7,minmax(0,1fr))] border-b border-[#E1E7F8]">
      <span />
      {dias.map((d, i) => { const ehHoje = mesmaData(d.data, hoje); return <div key={i} className="flex justify-center py-1.5">
        <span className={cn('grid size-8 place-items-center rounded-full text-base leading-6 font-medium', ehHoje ? 'bg-[var(--edu-p-600)] text-white' : 'text-[#444655]')}>{d.data.getDate()}</span>
      </div> })}
    </div>
    <div className="relative grid grid-cols-[56px_repeat(7,minmax(0,1fr))]" style={{ height: altura }}>
      {horas.map((h) => <Fragment key={h}>
        <span style={{ top: y(h * 60) + 2 }} className="absolute left-2 text-xs leading-4 tracking-[0.4px] text-[#444655]">{`${String(h).padStart(2, '0')}:00`}</span>
        <span aria-hidden style={{ top: y(h * 60) + 8 }} className="absolute right-0 left-14 h-px bg-[#E1E7F8]" />
      </Fragment>)}
      <span />
      {dias.map((d, i) => { const ehHoje = mesmaData(d.data, hoje); return <div key={i} className="relative border-l border-[#E1E7F8]">
        {d.aulas.length === 0 && <span className="absolute inset-x-1 top-3 rounded-lg bg-[#F2F4F6] px-1 py-2 text-center text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">Sem aula</span>}
        {d.aulas.map((a) => { const ini = minutos(a.inicio), fim = minutos(a.fim); return <button key={a.id} type="button" onClick={() => onAula?.(a)} style={{ top: y(ini) + 9, height: Math.max(y(fim) - y(ini) - 2, 56) }}
          aria-label={`${a.titulo}, ${a.inicio} às ${a.fim}`} className={cn('absolute inset-x-1 flex flex-col overflow-hidden rounded-md px-1.5 py-1 text-left shadow-[0_0_0_1px_#FFFFFF] text-white hover:brightness-95', coresAula[a.cor])}>
          <span className="flex items-center justify-between gap-1 text-[10px] leading-3 font-bold"><span>{a.inicio} - {a.fim}</span>{a.tipo === 'avaliacao' && <span className="rounded bg-white/25 px-1">Prova</span>}</span>
          <span className="line-clamp-2 text-[10px] leading-3 font-bold">{a.titulo.replace(/^UC: /, '')}</span>
          <span className="truncate text-[10px] leading-3">{a.sala}</span>
        </button> })}
        {ehHoje && agora !== undefined && agora >= 360 && <span aria-label="Hora atual" style={{ top: y(agora) + 8 }} className="pointer-events-none absolute inset-x-0 z-10 h-0.5 bg-[#D41F1F] before:absolute before:-top-1 before:-left-1 before:size-2.5 before:rounded-full before:bg-[#D41F1F]" />}
      </div> })}
    </div>
  </section>
}
export function GradeMesQuadro({ mes, hoje, aulasDoDia, onDia }: { mes: Date; hoje: Date; aulasDoDia: (d: Date) => AulaQuadro[]; onDia?: (d: Date) => void }) {
  const ano = mes.getFullYear(), m = mes.getMonth()
  const vazios = new Date(ano, m, 1).getDay()
  const total = new Date(ano, m + 1, 0).getDate()
  const celulas = Array.from({ length: Math.ceil((vazios + total) / 7) * 7 }, (_, i) => { const n = i - vazios + 1; return n >= 1 && n <= total ? new Date(ano, m, n) : undefined })
  return <section aria-label={`${nomesMes[m]} de ${ano}`} className="overflow-hidden rounded-2xl bg-white">
    <div className="grid grid-cols-7 bg-[var(--edu-p-600)] text-center text-sm leading-5 font-bold tracking-[0.1px] text-white">{abrevDias.map((n) => <span key={n} className="py-2">{n}</span>)}</div>
    <div className="grid grid-cols-7">
      {celulas.map((d, i) => {
        if (!d) return <span key={i} className="min-h-[112px] border-r border-b border-[#E1E7F8] bg-[#F8FAFC]" />
        const aulas = aulasDoDia(d)
        return <button key={i} type="button" onClick={() => onDia?.(d)} aria-label={`${d.getDate()} de ${nomesMes[m]}, ${aulas.length} aulas`} className="flex min-h-[112px] min-w-0 flex-col gap-1 border-r border-b border-[#E1E7F8] p-1.5 text-left hover:bg-[#F8FAFC]">
          <span className={cn('grid size-6 place-items-center rounded-full text-xs leading-4 font-bold', mesmaData(d, hoje) ? 'bg-[var(--edu-p-600)] text-white' : 'text-[#15161F]')}>{d.getDate()}</span>
          {aulas.slice(0, 3).map((a) => <span key={a.id} className={cn('truncate rounded px-1 text-[10px] leading-4 text-white', coresAula[a.cor])}>{a.inicio} {a.titulo.replace(/^UC: /, '')}</span>)}
          {aulas.length > 3 && <span className="text-[10px] leading-4 text-[#8B8B97]">+{aulas.length - 3}</span>}
        </button>
      })}
    </div>
  </section>
}
export function MenuCursosQuadro({ cursos, selecionados, onChange }: { cursos: { id: string; titulo: string; apoio: string }[]; selecionados: string[]; onChange: (ids: string[]) => void }) {
  const todos = selecionados.length === cursos.length
  return <Popover.Root>
    <Popover.Trigger className="flex h-8 items-center gap-1 rounded-full px-3 text-sm leading-5 tracking-[0.1px] text-[#15161F] hover:bg-[#15161F]/[0.06]">Cursos<IconSeta className="-mr-1 size-6" aria-hidden /></Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="bottom" align="end" sideOffset={4} className="z-50">
        <Popover.Popup data-slot="menu-cursos-quadro" className="w-[340px] rounded-lg bg-white py-2 shadow-(--edu-elevacao-2) outline-none">
          <div className="flex items-center justify-between px-4 py-2">
            <button type="button" role="checkbox" aria-checked={todos} onClick={() => onChange(cursos.map((c) => c.id))} className="flex items-center gap-3 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><Caixa marcada={todos} />Selecionar tudo</button>
            <button type="button" onClick={() => onChange(cursos.slice(0, 1).map((c) => c.id))} className="text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)]">Limpar</button>
          </div>
          {cursos.map((c) => { const marcado = selecionados.includes(c.id); const ultimo = marcado && selecionados.length === 1
            return <button key={c.id} type="button" role="checkbox" aria-checked={marcado} disabled={ultimo} onClick={() => onChange(marcado ? selecionados.filter((x) => x !== c.id) : [...selecionados, c.id])} className="flex w-full items-center gap-3 px-4 py-2 text-left hover:bg-[#F2F4F6]">
              <Caixa marcada={marcado} desativada={ultimo} />
              <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]">{c.titulo}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">{c.apoio}</span></span>
            </button> })}
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
}// Cursos em exibição (96862:7827): "Selecionar tudo" e "Limpar" (deixa só o primeiro curso, pois sempre há um selecionado)
// e os cursos com caixa de seleção (título 14 Bold e apoio 12 #444655). O quadro mostra só as aulas dos cursos marcados.
function Caixa({ marcada, desativada }: { marcada: boolean; desativada?: boolean }) {
  return <span aria-hidden className={cn('grid size-[18px] shrink-0 place-items-center rounded-[2px] border-2', marcada ? 'border-[var(--edu-p-600)] bg-[var(--edu-p-600)] text-white' : 'border-[#444655]', desativada && 'opacity-50')}>{marcada && <IconCerto className="size-4" />}</span>
}
export function FolhaCursosQuadro({ aberto, onFechar, cursos, selecionados, onChange }: { aberto: boolean; onFechar: () => void; cursos: { id: string; titulo: string; apoio: string }[]; selecionados: string[]; onChange: (ids: string[]) => void }) {
  const todos = selecionados.length === cursos.length
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Cursos" divisoria className="rounded-t-2xl">
    <div className="min-h-[250px] pb-4">
      <div className="flex items-center justify-between px-4 py-3">
        <button type="button" role="checkbox" aria-checked={todos} onClick={() => onChange(cursos.map((c) => c.id))} className="flex items-center gap-3 text-base leading-6 tracking-[0.5px] text-[#15161F]"><Caixa marcada={todos} />Selecionar tudo</button>
        <button type="button" onClick={() => onChange(cursos.slice(0, 1).map((c) => c.id))} className="text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)]">Limpar</button>
      </div>
      {cursos.map((c) => {
        const marcado = selecionados.includes(c.id)
        const ultimo = marcado && selecionados.length === 1
        return <button key={c.id} type="button" role="checkbox" aria-checked={marcado} disabled={ultimo} onClick={() => onChange(marcado ? selecionados.filter((x) => x !== c.id) : [...selecionados, c.id])} className="mx-4 flex w-[calc(100%-32px)] items-center gap-3 border-b border-[#E1E7F8] py-3 text-left">
          <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]">{c.titulo}</span><span className="pt-1 text-xs leading-4 tracking-[0.4px] text-[#444655]">{c.apoio}</span></span>
          <Caixa marcada={marcado} desativada={ultimo} />
        </button>
      })}
    </div>
  </FolhaModal>
}
// Baixar quadro de horário (96862:7859): campos Curso e Visualização (menu Mensal / Semanal, 96862:8236) e o botão Salvar
// (só libera com os dois escolhidos); Salvar abre o A4 no visualizador.
export type VisualizacaoQuadro = 'Mensal' | 'Semanal'
export function FolhaBaixarQuadro({ aberto, onFechar, cursos, onSalvar }: { aberto: boolean; onFechar: () => void; cursos: { id: string; titulo: string }[]; onSalvar: (cursoId: string, visualizacao: VisualizacaoQuadro) => void }) {
  const [cursoId, setCursoId] = useState<string>()
  const [visualizacao, setVisualizacao] = useState<VisualizacaoQuadro>()
  const completo = !!cursoId && !!visualizacao
  const [anterior, setAnterior] = useState(aberto)
  if (aberto !== anterior) { setAnterior(aberto); if (aberto) { setCursoId(undefined); setVisualizacao(undefined) } }
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Baixar quadro de horário" divisoria className="rounded-t-2xl"
    rodape={<div className="bg-white px-2.5 py-2"><button type="button" disabled={!completo} onClick={() => completo && onSalvar(cursoId, visualizacao)} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#1A1B23]/[0.12] disabled:text-[#15161F]/40">Salvar</button></div>}>
    <div className="flex min-h-[170px] flex-col gap-4 p-4">
      <MenuSelecaoAjuda rotulo="Curso" valor={cursos.find((c) => c.id === cursoId)?.titulo}>
        {(fechar) => cursos.map((c) => <ItemMenuAjuda key={c.id} rotulo={c.titulo} selecionado={c.id === cursoId} onClick={() => { setCursoId(c.id); fechar() }} />)}
      </MenuSelecaoAjuda>
      <MenuSelecaoAjuda rotulo="Visualização" valor={visualizacao}>
        {(fechar) => (['Mensal', 'Semanal'] as const).map((v) => <ItemMenuAjuda key={v} rotulo={v} selecionado={v === visualizacao} onClick={() => { setVisualizacao(v); fechar() }} />)}
      </MenuSelecaoAjuda>
    </div>
  </FolhaModal>
}
/** Visualização no desktop (homolog): botão de texto "Semana" ou "Mensal" com seta; as opções são Semanal e Mensal. */
export function SeletorVisaoQuadro({ valor, onChange }: { valor: 'semana' | 'mes'; onChange: (v: 'semana' | 'mes') => void }) {
  const [aberto, setAberto] = useState(false)
  const opcoes = [{ id: 'semana' as const, rotulo: 'Semanal' }, { id: 'mes' as const, rotulo: 'Mensal' }]
  return <Popover.Root open={aberto} onOpenChange={setAberto}>
    <Popover.Trigger aria-label="Visualização" className="flex h-8 items-center gap-1 rounded-full px-3 text-sm leading-5 tracking-[0.1px] text-[#15161F] hover:bg-[#15161F]/[0.06]">{valor === 'semana' ? 'Semana' : 'Mensal'}<IconSeta className="-mr-1 size-6" aria-hidden /></Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="bottom" align="end" sideOffset={4} className="z-50">
        <Popover.Popup className="w-[120px] rounded-lg bg-white py-2 shadow-(--edu-elevacao-2) outline-none">
          {opcoes.map((o) => <button key={o.id} type="button" role="option" aria-selected={o.id === valor} onClick={() => { onChange(o.id); setAberto(false) }} className={cn('flex h-10 w-full items-center px-4 text-left text-sm leading-5 tracking-[0.25px] hover:bg-[#F2F4F6]', o.id === valor ? 'font-bold text-[var(--edu-p-600)]' : 'text-[#15161F]')}>{o.rotulo}</button>)}
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
}
