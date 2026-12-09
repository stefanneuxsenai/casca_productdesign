import { useEffect, useRef, useState } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import { BotaoContorno } from './desempenho-conteudo'
import { SeletorHorario } from './horario'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconAbaixo from '~icons/material-symbols/arrow-drop-down-rounded'
import IconAcima from '~icons/material-symbols/arrow-drop-up-rounded'
import IconAnterior from '~icons/material-symbols/chevron-left-rounded'
import IconProximo from '~icons/material-symbols/chevron-right-rounded'
import IconCalendario from '~icons/material-symbols/calendar-month-rounded'
import IconCalendarioHora from '~icons/material-symbols/calendar-clock-rounded'
// Date pickers do EducaUI (Figma Modal_Date_Picker, Docked_Input_Date_Picker [desktop] e Input_Date_Picker).
//   SeletorDataModal       = Modal_Date_Picker: dia, mês/ano (menu "Agosto 2024" abre a grade de anos) e intervalo.
//                            `variante="tela-cheia"` = Full-screen (range): meses empilhados, X e Salvar no topo.
//   SeletorDataDocado      = Docked_Input_Date_Picker: campo com o calendário colado embaixo (sem cabeçalho).
//   SeletorDataHora        = Input_Date_Picker "Data e hora": campos Data e Horário (abrem o calendário e o SeletorHorario).
// Largura 360px (328px no campo), raio 16, dia em círculo de 40px; selecionado #1932D4; faixa do intervalo #E6136E.
// A edição por digitação (ícone de lápis do cabeçalho) não foi reproduzida.
export type IntervaloData = { inicio: string | null; fim: string | null }
const mesesNome = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
const mesesAbrev = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
const diasAbrev = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const iniciais = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const lerData = (v?: string | null) => {
  const m = v?.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null
}
const curto = (d: Date) => `${mesesAbrev[d.getMonth()]} ${d.getDate()}`
export const formatarData = (v?: string | null) => { const d = lerData(v); return d ? `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}` : '' }

function GradeMes({ mes, modo, sel, onEscolher }: { mes: Date; modo: 'dia' | 'intervalo'; sel: IntervaloData; onEscolher: (v: string) => void }) {
  const hoje = iso(new Date())
  const total = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate()
  const vazios = new Date(mes.getFullYear(), mes.getMonth(), 1).getDay()
  const dias = Array.from({ length: total }, (_, i) => new Date(mes.getFullYear(), mes.getMonth(), i + 1))
  return <div role="grid" aria-label={`${mesesNome[mes.getMonth()]} ${mes.getFullYear()}`} className="grid grid-cols-7">
    {Array.from({ length: vazios }, (_, i) => <span key={`v${i}`} className="h-12" />)}
    {dias.map((d) => {
      const v = iso(d)
      const ini = sel.inicio === v
      const fim = sel.fim === v
      const extremo = ini || fim
      const dentro = !!sel.inicio && !!sel.fim && v > sel.inicio && v < sel.fim
      const faixa = modo === 'intervalo' && !!sel.inicio && !!sel.fim && sel.inicio !== sel.fim && (dentro || extremo)
      return <div key={v} role="gridcell" className="relative flex h-12 items-center justify-center">
        {faixa && <span aria-hidden className={cn('absolute inset-y-1 bg-[#E6136E]', dentro ? 'inset-x-0' : ini ? 'right-0 left-1/2' : 'right-1/2 left-0')} />}
        <button type="button" aria-pressed={extremo} aria-current={v === hoje ? 'date' : undefined} aria-label={`${diasAbrev[d.getDay()]}, ${d.getDate()} de ${mesesNome[d.getMonth()]}`} onClick={() => onEscolher(v)}
          className={cn('relative grid size-10 place-items-center rounded-full text-sm leading-5', extremo ? 'bg-[var(--edu-p-600)] text-white' : dentro ? 'text-white' : v === hoje ? 'border border-[var(--edu-p-600)] text-[var(--edu-p-600)]' : 'text-[#15161F] hover:bg-[#15161F]/[0.08]')}>{d.getDate()}</button>
      </div>
    })}
  </div>
}
function LinhaDiasSemana() {
  return <div aria-hidden className="grid grid-cols-7">{iniciais.map((l, i) => <span key={i} className="grid h-10 place-items-center text-sm leading-5 text-[#444655]">{l}</span>)}</div>
}
function GradeAnos({ ano, onEscolher }: { ano: number; onEscolher: (a: number) => void }) {
  const selecionado = useRef<HTMLButtonElement>(null)
  useEffect(() => { selecionado.current?.scrollIntoView({ block: 'center' }) }, [])
  const base = new Date().getFullYear()
  const anos = Array.from({ length: 121 }, (_, i) => base - 100 + i)
  return <div className="h-[312px] overflow-y-auto px-6 py-2 [scrollbar-width:none]"><div className="grid grid-cols-3">
    {anos.map((a) => <div key={a} className="flex h-[52px] items-center justify-center"><button ref={a === ano ? selecionado : undefined} type="button" aria-pressed={a === ano} onClick={() => onEscolher(a)}
      className={cn('flex h-9 w-[72px] items-center justify-center rounded-full', a === ano ? 'bg-[var(--edu-p-600)] font-medium text-white' : 'text-[#444655] hover:bg-[#15161F]/[0.08]')}>{a}</button></div>)}
  </div></div>
}
type Variante = 'dialogo' | 'docado' | 'tela-cheia'
function PainelSeletor({ modo, variante, valor, fim, comLimpar, onCancelar, onConfirmar }: {
  modo: 'dia' | 'intervalo'
  variante: Variante
  valor?: string
  fim?: string
  comLimpar?: boolean
  onCancelar: () => void
  onConfirmar: (v: IntervaloData) => void
}) {
  const [sel, setSel] = useState<IntervaloData>({ inicio: valor ?? null, fim: modo === 'intervalo' ? fim ?? null : null })
  const [mes, setMes] = useState(() => { const b = lerData(valor) ?? new Date(); return new Date(b.getFullYear(), b.getMonth(), 1) })
  const [visao, setVisao] = useState<'dia' | 'ano'>('dia')
  const escolher = (v: string) => setSel((atual) => {
    if (modo === 'dia') return { inicio: v, fim: null }
    if (!atual.inicio || atual.fim || v < atual.inicio) return { inicio: v, fim: null }
    return { inicio: atual.inicio, fim: v }
  })
  const andar = (n: number) => setMes((m) => new Date(m.getFullYear(), m.getMonth() + n, 1))
  const ini = lerData(sel.inicio)
  const fimD = lerData(sel.fim)
  const titulo = modo === 'dia' ? (ini ? `${diasAbrev[ini.getDay()]}, ${curto(ini)}` : 'Selecionar data') : ini ? `${curto(ini)} – ${fimD ? curto(fimD) : '...'}` : 'Início – Fim'
  const meses = Array.from({ length: 12 }, (_, i) => new Date(mes.getFullYear(), mes.getMonth() + i, 1))
  const telaCheia = variante === 'tela-cheia'
  return <div className={cn('flex flex-col bg-white text-[#15161F]', telaCheia ? 'h-full w-full' : 'w-[360px] max-w-full rounded-2xl', variante === 'docado' && 'border border-[#E1E7F8] shadow-xl')}>
    {telaCheia && <div className="flex h-14 items-center justify-between px-3">
      <button type="button" aria-label="Fechar" onClick={onCancelar} className="grid size-10 place-items-center rounded-full text-[var(--edu-p-600)] active:bg-[#15161F]/[0.08]"><IconFechar className="size-6" /></button>
      <button type="button" onClick={() => onConfirmar(sel)} disabled={!sel.inicio} className="rounded-full px-3 py-2 text-sm leading-5 font-medium text-[var(--edu-p-600)] disabled:opacity-40">Salvar</button>
    </div>}
    {variante !== 'docado' && <div className={cn('border-b border-[#E1E7F8] pr-3 pb-3 pl-6', telaCheia ? 'pt-2' : 'pt-4')}>
      <p className="text-sm leading-5 font-medium text-[#444655]">{modo === 'dia' ? 'Selecionar data' : 'Selecionar período'}</p>
      <p className={cn('text-[32px] leading-10', telaCheia ? 'mt-2' : 'mt-6')}>{titulo}</p>
    </div>}
    {telaCheia ? <>
      <LinhaDiasSemana />
      <div className="min-h-0 flex-1 overflow-y-auto pb-2">{meses.map((m) => <section key={iso(m)}>
        <h3 className="px-6 py-3 text-sm leading-5 !font-medium !text-[#444655]">{mesesNome[m.getMonth()]} {m.getFullYear()}</h3>
        <GradeMes mes={m} modo={modo} sel={sel} onEscolher={escolher} />
      </section>)}</div>
    </> : <>
      <div className="flex h-14 items-center justify-between pr-3 pl-4">
        <button type="button" aria-expanded={visao === 'ano'} onClick={() => setVisao(visao === 'ano' ? 'dia' : 'ano')} className="flex items-center rounded-full py-2.5 pr-1 pl-2 text-sm leading-5 font-medium text-[#444655] active:bg-[#15161F]/[0.08]">
          {mesesNome[mes.getMonth()]} {mes.getFullYear()}{visao === 'ano' ? <IconAcima className="size-[18px]" /> : <IconAbaixo className="size-[18px]" />}
        </button>
        {visao === 'dia' && <div className="flex text-[#444655]">
          <button type="button" aria-label="Mês anterior" onClick={() => andar(-1)} className="grid size-10 place-items-center rounded-full active:bg-[#15161F]/[0.08]"><IconAnterior className="size-6" /></button>
          <button type="button" aria-label="Próximo mês" onClick={() => andar(1)} className="grid size-10 place-items-center rounded-full active:bg-[#15161F]/[0.08]"><IconProximo className="size-6" /></button>
        </div>}
      </div>
      {visao === 'ano' ? <GradeAnos ano={mes.getFullYear()} onEscolher={(a) => { setMes(new Date(a, mes.getMonth(), 1)); setVisao('dia') }} /> : <>
        <LinhaDiasSemana />
        <GradeMes mes={mes} modo={modo} sel={sel} onEscolher={escolher} />
      </>}
    </>}
    <div className="flex items-center justify-between border-t border-[#E1E7F8] px-3 pt-2 pb-3">
      {comLimpar ? <button type="button" onClick={() => setSel({ inicio: null, fim: null })} className="rounded-full px-3 py-2.5 text-sm leading-5 font-medium text-[var(--edu-p-600)]">Limpar</button> : <span />}
      <div className="flex gap-2"><BotaoContorno onClick={onCancelar}>Cancelar</BotaoContorno><BotaoContorno onClick={() => onConfirmar(sel)} disabled={!sel.inicio}>OK</BotaoContorno></div>
    </div>
  </div>
}
export function SeletorDataModal({ aberto, onFechar, modo = 'dia', variante = 'dialogo', valor, fim, comLimpar, onConfirmar }: {
  aberto: boolean
  onFechar: () => void
  modo?: 'dia' | 'intervalo'
  variante?: 'dialogo' | 'tela-cheia'
  /** Data inicial no formato AAAA-MM-DD. */
  valor?: string
  /** Data final do intervalo (AAAA-MM-DD). */
  fim?: string
  comLimpar?: boolean
  onConfirmar: (v: IntervaloData) => void
}) {
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup className={cn('fixed z-50 outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0', variante === 'tela-cheia' ? 'inset-0' : 'top-1/2 left-1/2 max-h-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl')}>
        <DialogPrimitive.Title className="sr-only">{modo === 'dia' ? 'Selecionar data' : 'Selecionar período'}</DialogPrimitive.Title>
        <PainelSeletor modo={modo} variante={variante} valor={valor} fim={fim} comLimpar={comLimpar} onCancelar={onFechar} onConfirmar={(v) => { onConfirmar(v); onFechar() }} />
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
function CampoRotulado({ rotulo, valor, placeholder, onClick, icone }: { rotulo: string; valor?: string; placeholder: string; onClick: () => void; icone?: React.ReactNode }) {
  return <button type="button" onClick={onClick} aria-label={`${rotulo}: ${valor || 'vazio'}`} className="relative flex h-14 w-full items-center justify-between rounded border border-[#757687] bg-white px-4 text-left text-base leading-6 hover:border-[#15161F] focus-visible:border-2 focus-visible:border-[var(--edu-p-600)]">
    <span className="absolute -top-2 left-3 bg-white px-1 text-xs leading-4 text-[#444655]">{rotulo}</span>
    <span className={valor ? 'text-[#15161F]' : 'text-[#757687]'}>{valor || placeholder}</span>
    {icone}
  </button>
}
export function SeletorDataDocado({ valor, onChange, rotulo = 'Data' }: { valor?: string; onChange: (v: string) => void; rotulo?: string }) {
  const [aberto, setAberto] = useState(false)
  return <div className="relative w-[328px] max-w-full">
    <CampoRotulado rotulo={rotulo} valor={formatarData(valor)} placeholder="dd/mm/aaaa" onClick={() => setAberto(!aberto)} icone={<IconCalendario className="size-6 text-[#444655]" />} />
    {aberto && <div className="absolute top-full left-0 z-20 mt-1"><PainelSeletor modo="dia" variante="docado" valor={valor} comLimpar onCancelar={() => setAberto(false)} onConfirmar={(v) => { if (v.inicio) onChange(v.inicio); setAberto(false) }} /></div>}
  </div>
}
export function SeletorDataHora({ data, hora, titulo = 'Agendar', onConfirmar, onCancelar }: {
  data?: string
  hora?: string
  titulo?: string
  onConfirmar: (v: { data?: string; hora?: string }) => void
  onCancelar?: () => void
}) {
  const [d, setD] = useState(data)
  const [h, setH] = useState(hora)
  const [abrir, setAbrir] = useState<'data' | 'hora' | null>(null)
  return <div className="w-[328px] max-w-full rounded-2xl bg-white text-[#15161F]">
    <div className="flex flex-col gap-9 border-b border-[#E1E7F8] pt-4 pr-3 pb-2 pl-6">
      <p className="text-sm leading-5 font-medium text-[#444655]">Selecionar data e hora</p>
      <div className="flex items-center gap-px"><p className="flex-1 text-[32px] leading-10">{titulo}</p><span className="grid size-10 place-items-center text-[var(--edu-p-600)]"><IconCalendarioHora className="size-6" /></span></div>
    </div>
    <div className="flex gap-3 px-6 pt-[18px] pb-4">
      <CampoRotulado rotulo="Data" valor={formatarData(d)} placeholder="dd/mm/aaaa" onClick={() => setAbrir('data')} />
      <CampoRotulado rotulo="Horário" valor={h} placeholder="--:--" onClick={() => setAbrir('hora')} />
    </div>
    <div className="flex items-center justify-between px-3 pt-2 pb-3">
      <button type="button" onClick={() => { setD(undefined); setH(undefined) }} className="rounded-full px-3 py-2.5 text-sm leading-5 font-medium text-[var(--edu-p-600)]">Limpar</button>
      <div className="flex gap-2"><BotaoContorno onClick={onCancelar}>Cancelar</BotaoContorno><BotaoContorno onClick={() => onConfirmar({ data: d, hora: h })}>OK</BotaoContorno></div>
    </div>
    <SeletorDataModal aberto={abrir === 'data'} onFechar={() => setAbrir(null)} valor={d} onConfirmar={(v) => v.inicio && setD(v.inicio)} />
    {abrir === 'hora' && <div className="fixed inset-0 z-50 grid place-items-center bg-[rgba(0,0,0,0.5)]"><SeletorHorario valor={h ?? '08:00'} onConfirmar={(v) => { setH(v); setAbrir(null) }} onCancelar={() => setAbrir(null)} /></div>}
  </div>
}
