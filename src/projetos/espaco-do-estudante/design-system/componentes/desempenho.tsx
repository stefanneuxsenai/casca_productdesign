import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-rounded'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconAvancar from '~icons/material-symbols/arrow-right-rounded'
import IconInfo from '~icons/material-symbols/info-rounded'
import IconEscola from '~icons/material-symbols/school-rounded'
import IconPessoa from '~icons/material-symbols/person-rounded'
import IconRadio from '~icons/material-symbols/radio-button-unchecked'
import IconRadioMarcado from '~icons/material-symbols/radio-button-checked'
import { IconeCirculo } from '../icones/icone-educa'
import { FabFechar } from './acoes'
import { FolhaModal } from './folha-modal'
// Componentes de Desempenho do app (Figma ↳ Estudante › seção Desempenho, nó 96862:10089):
//   BarraTopoApp       = Top_App_Bar Tertiary + Header_Types (Tipo=11): Voltar (arrow_back_ios + rótulo 14/20 Medium) e
//                        título 16 Bold centralizado; fixa no topo. Cor "clara" (#F2F4F6) ou "branca" (telas internas), com Voltar na cor principal forte, ou
//                        "inversa" (cor principal, texto branco).
//   CartaoCurso        = Card_Course_Type_Status (Device=Mobile, Type=Course): situação, curso, modalidade e matrícula.
//   CabecalhoDesempenho= [local] Header Desempenho / Header_Course_Performance: situação, curso 22/28 Bold, turma, tipo e
//                        matrícula com Icon_Circle, e as abas M3 (Primary tabs, Color=Inverse) que deslizam.
//   AbasPrimarias      = Building Blocks/Primary tabs/Label only (Inverse): 48px, rótulo 14/20 Medium branco, inativas a 60%,
//                        indicador de 3px com cantos de cima arredondados.
//   SeletorPeriodo     = pílula "Período ▾" (Hierarquia=Neutral, Tamanho=md): 14/20 Medium #444655 + arrow_drop_down; na tela do curso abre o menu suspenso do app.
//   FolhaPeriodo       = Modal sheet - Período: FolhaModal com raio 16, título e divisória, itens de 56px com radio.
//   DialogoPeriodo     = Modal - Período: diálogo central 328px, raio 18, padding 24, "Selecione o período" 22/28 Bold e
//                        itens de 56px com arrow_right (ex.: baixar o boletim do período).
export type SituacaoCurso = 'Matriculado' | 'Concluinte' | 'Evadido' | 'Trancado' | 'Não Concluinte'

/** Barra fixa do topo das telas do app com Voltar e título (Top_App_Bar + Header_Types). */
export function BarraTopoApp({ titulo, onVoltar, cor = 'clara', className }: { titulo: string; onVoltar?: () => void; cor?: 'clara' | 'branca' | 'inversa'; className?: string }) {
  const inversa = cor === 'inversa'
  return <div data-barra-topo className={cn('sticky top-0 z-20 h-[31px] shrink-0 pt-1', inversa ? 'bg-[var(--edu-p-600)] text-white shadow-[0_1px_0_var(--edu-p-600)]' : cor === 'branca' ? 'bg-white text-[#15161F] shadow-[0_1px_0_#FFFFFF]' : 'bg-[#F2F4F6] text-[#15161F] shadow-[0_1px_0_#F2F4F6]', className)}>
    <div className="relative flex h-[27px] items-center justify-center px-4">
      {onVoltar && <button type="button" onClick={onVoltar} className={cn('absolute top-[-2px] left-0 flex h-8 items-center rounded-full text-sm leading-5 font-medium tracking-[0.1px]', inversa ? 'gap-1 px-4 py-1.5 text-white active:bg-white/10' : 'px-2 py-1.5 text-[var(--edu-p-800)] active:bg-[var(--edu-p-100)]')}>
        <IconVoltar className="size-[18px]" aria-hidden />Voltar
      </button>}
      <h1 className={cn('w-[198px] truncate text-center text-base leading-[19px] font-bold', inversa ? '!text-white' : '!text-[#15161F]')}>{titulo}</h1>
    </div>
  </div>
}

/** Tag de situação do curso (Tag_Basic Scheme=Info, Variant=Secondary, Size=sm). */
export function TagSituacao({ situacao }: { situacao: string }) {
  return <span className="inline-flex h-5 w-fit items-center rounded-full bg-[#D6EDFF] px-2 py-0.5 text-xs leading-4 tracking-[0.4px] text-[#003C6B]">{situacao}</span>
}

export type CursoResumo = { situacao: string; curso: string; modalidade: string; matricula: string; /** Turma: no desktop o app mostra "Turma - …" acima da modalidade. */ turma?: string }
/** Cartão do curso na lista de Desempenho (Card_Course_Type_Status). `desktop`: selo de situação à direita do nome do
 *  curso, como o app na web (performance_enrollment_widget com !isXs). */
export function CartaoCurso({ curso, onClick, desktop }: { curso: CursoResumo; onClick?: () => void; desktop?: boolean }) {
  return <button type="button" onClick={onClick} className="flex w-full flex-col rounded-xl bg-white px-4 py-3 text-left active:bg-[#F8FAFC] hover:bg-[#F8FAFC]">
    <span className="flex flex-col gap-1 pb-2">
      {!desktop && <TagSituacao situacao={curso.situacao} />}
      {desktop
        ? <span className="flex items-start justify-between gap-4"><span className="min-w-0 text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{curso.curso}</span><span className="shrink-0"><TagSituacao situacao={curso.situacao} /></span></span>
        : <span className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{curso.curso}</span>}
      {desktop && curso.turma && <span className="flex items-center gap-2"><IconeCirculo icone={IconInfo} estilo="brand" tamanho="sm" /><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{curso.turma}</span></span>}
      <span className="flex items-center gap-2"><IconeCirculo icone={IconEscola} estilo="brand" tamanho="sm" /><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{curso.modalidade}</span></span>
    </span>
    <span className="flex gap-1 border-t border-[#E1E7F8] pt-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><span>Matrícula:</span><span>{curso.matricula}</span></span>
  </button>
}

export type AbaPrimaria = { id: string; rotulo: string }
/** Abas M3 primárias na cor inversa (sobre a cor principal), em fila que desliza. */
export function AbasPrimarias({ abas, valor, onChange, rotulo, cor = 'inversa', compacta, densa, className }: { abas: AbaPrimaria[]; valor: string; onChange: (id: string) => void; rotulo?: string; /** inversa: sobre a cor principal; clara: sobre fundo branco (ativa na cor principal, inativas #444655). */ cor?: 'inversa' | 'clara'; /** Abas com 8px de cada lado (Avaliação por competência), em vez de 12px. */ compacta?: boolean; /** Seis abas ou mais no desktop (Aprendizagem Industrial): 6px de cada lado e rótulo de 13px, para caberem no cartão. */ densa?: boolean; className?: string }) {
  const fila = useRef<HTMLDivElement>(null)
  // Mantém a aba ativa à vista na fila (como no Figma, com a última aba selecionada a fila aparece rolada)
  useEffect(() => {
    const el = fila.current?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (el && fila.current) fila.current.scrollTo({ left: Math.max(0, el.offsetLeft + el.offsetWidth - fila.current.clientWidth + 16) })
  }, [valor])
  return <div ref={fila} role="tablist" aria-label={rotulo} className={cn('flex h-12 overflow-x-auto [scrollbar-width:none]', className)}>
    {abas.map((aba) => {
      const ativa = aba.id === valor
      return <button key={aba.id} type="button" role="tab" aria-selected={ativa} onClick={() => onChange(aba.id)}
        className={cn('flex h-12 shrink-0 items-center justify-center text-sm', densa ? 'px-1.5 text-[13px]' : compacta ? 'px-2' : 'px-3', 'leading-5 font-medium tracking-[0.1px] whitespace-nowrap', cor === 'clara' ? (ativa ? 'text-[var(--edu-p-600)]' : 'text-[#444655]') : cn('text-white', !ativa && 'opacity-60'))}>
        <span className="relative flex h-12 items-center">{aba.rotulo}{ativa && <span aria-hidden className={cn('absolute inset-x-[2px] bottom-0 h-[3px] rounded-t-full', cor === 'clara' ? 'bg-[var(--edu-p-600)]' : 'bg-white')} />}</span>
      </button>
    })}
  </div>
}

export type CursoCabecalho = { situacao: string; curso: string; turma: string; tipo: string; matricula: string }
/** Cabeçalho das telas de Desempenho com os dados do curso e as abas (Header_Course_Performance). */
export function CabecalhoDesempenho({ curso, abas = [], aba = '', onAba = () => undefined, abasCompactas, etiqueta }: { curso: CursoCabecalho; /** Etiqueta no lugar da situação (ex.: instituição SENAI/SESI no contrato). */ etiqueta?: ReactNode; /** Sem abas (ex.: detalhe do contrato no Financeiro), o cabeçalho fecha com 16px embaixo. */ abas?: AbaPrimaria[]; aba?: string; onAba?: (id: string) => void; abasCompactas?: boolean }) {
  const linha = (icone: typeof IconInfo, texto: string) => <span className="flex h-6 items-center gap-2"><IconeCirculo icone={icone} estilo="brand" tamanho="sm" /><span className="text-xs leading-4 font-medium tracking-[0.5px] text-white">{texto}</span></span>
  return <div data-cabecalho-desempenho className="flex flex-col gap-2 bg-[var(--edu-p-600)] px-4 pt-[21px] text-white">
    <div className="flex flex-col gap-2">
      {etiqueta ?? <TagSituacao situacao={curso.situacao} />}
      <p className="text-[22px] leading-7 font-bold">{curso.curso}</p>
      <div className="flex flex-col gap-1.5">{linha(IconInfo, curso.turma)}{linha(IconEscola, curso.tipo)}{linha(IconPessoa, curso.matricula)}</div>
    </div>
    {abas.length > 0 ? <AbasPrimarias abas={abas} valor={aba} onChange={onAba} rotulo="Seções do desempenho" compacta={abasCompactas} className="-mx-4 px-4" /> : <span aria-hidden className="block h-2" />}
  </div>
}

/** Períodos disponíveis para o SeletorPeriodo. Dentro do provider (tela do curso) o seletor vira menu suspenso, como o `PeriodDropdown` do app. */
export const PeriodoContexto = createContext<{ periodo?: string; periodos: string[]; escolher: (periodo: string) => void } | null>(null)
/** Pílula "Período ▾". Com `PeriodoContexto` abre um menu suspenso (app); sem ele chama `onClick` (folha de períodos do Figma). */
export function SeletorPeriodo({ rotulo = 'Período', onClick }: { rotulo?: string; onClick: () => void }) {
  const ctx = useContext(PeriodoContexto)
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!aberto) return
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberto(false) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])
  const botao = 'flex h-5 items-center text-sm leading-5 font-medium tracking-[0.1px] text-[#444655]'
  if (!ctx) return <button type="button" onClick={onClick} className={botao}>{rotulo}<IconSeta className="size-5" aria-hidden /></button>
  return <span ref={caixa} className="relative inline-flex">
    <button type="button" aria-haspopup="listbox" aria-expanded={aberto} onClick={() => setAberto((v) => !v)} className={botao}>{rotulo}<IconSeta className="size-5" aria-hidden /></button>
    {aberto && <ul role="listbox" aria-label="Período" className="absolute top-full left-0 z-30 mt-1 max-h-[240px] min-w-[200px] overflow-y-auto rounded bg-[#EDEFF1] py-2 shadow-(--edu-elevacao-2)">
      {ctx.periodos.map((p) => <li key={p}><button type="button" role="option" aria-selected={p === ctx.periodo} onClick={() => { ctx.escolher(p); setAberto(false) }} className={cn('flex min-h-10 w-full items-center px-3 py-2 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#15161F]/[0.08]', p === ctx.periodo && 'font-bold')}>{p}</button></li>)}
    </ul>}
  </span>
}

/** Folha "Período" (Modal sheet - Período): escolha do período por radio; fecha ao escolher. */
export function FolhaPeriodo({ aberto, onFechar, titulo = 'Período', periodos, valor, onEscolher }: { aberto: boolean; onFechar: () => void; titulo?: string; periodos: string[]; valor?: string; onEscolher: (periodo: string) => void }) {
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo={titulo} divisoria className="rounded-t-2xl">
    <div role="radiogroup" aria-label={titulo} className={cn('flex flex-col px-4 py-2', periodos.length <= 2 ? 'min-h-[244px]' : 'min-h-[524px]')}>
      {periodos.map((p) => { const sel = p === valor; return <button key={p} type="button" role="radio" aria-checked={sel} onClick={() => onEscolher(p)} className="flex h-14 items-center gap-4 rounded-none px-4 py-2 text-left active:bg-[#15161F]/[0.06]">
        <span className="min-w-0 flex-1 text-base leading-6 tracking-[0.5px] text-[#15161F]">{p}</span>
        {sel ? <IconRadioMarcado className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-hidden /> : <IconRadio className="size-6 shrink-0 text-[#444655]" aria-hidden />}
      </button> })}
    </div>
  </FolhaModal>
}

/** Diálogo "Selecione o período" (Modal - Período): itens com seta; usado para baixar o boletim do período. */
export function DialogoPeriodo({ aberto, onFechar, titulo = 'Selecione o período', periodos, onEscolher, children }: { aberto: boolean; onFechar: () => void; titulo?: string; periodos: string[]; onEscolher: (periodo: string) => void; children?: ReactNode }) {
  const caixa = useRef<HTMLDivElement>(null)
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="dialogo-periodo-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="dialogo-periodo"
        className="fixed top-1/2 left-1/2 z-50 flex w-[328px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-6 rounded-[18px] bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
        <DialogPrimitive.Title className="pr-6 text-[22px] leading-7 !font-bold !text-[#15161F]">{titulo}</DialogPrimitive.Title>
        <FabFechar className="absolute top-0 right-0.5" onClick={onFechar} />
        <div className="flex flex-col">
          {periodos.map((p) => <button key={p} type="button" onClick={() => onEscolher(p)} className="flex h-14 items-center gap-4 px-4 py-2 text-left active:bg-[#15161F]/[0.06]">
            <span className="min-w-0 flex-1 text-base leading-6 tracking-[0.5px]">{p}</span><IconAvancar className="size-6 shrink-0 text-[#444655]" aria-hidden />
          </button>)}
        </div>
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

/** Estado local do período escolhido + abertura da folha (atalho para as telas de Desempenho). */
export function usePeriodo() {
  const [periodo, setPeriodo] = useState<string | undefined>()
  const [aberta, setAberta] = useState(false)
  return { periodo, aberta, abrir: () => setAberta(true), fechar: () => setAberta(false), escolher: (p: string) => { setPeriodo(p); setAberta(false) } }
}
