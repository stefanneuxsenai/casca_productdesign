import IconExpandir from '~icons/material-symbols/keyboard-arrow-down-rounded'
import { X } from '@/components/icons'
import { Alerta } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import IconAvancar from '~icons/material-symbols/arrow-forward-ios-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-ios-rounded'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconCalendario from '~icons/material-symbols/calendar-month-rounded'
import IconFiltro from '~icons/material-symbols/filter-list-rounded'
import IconCracha from '~icons/material-symbols/badge-rounded'
import IconAnterior from '~icons/material-symbols/chevron-left-rounded'
import IconProximo from '~icons/material-symbols/chevron-right-rounded'
import IconBaixar from '~icons/material-symbols/download-rounded'
import { IconeCirculo } from '../icones/icone-educa'
import { FabFechar } from './acoes'
import { MarcadorBadge } from './chips'
// Conteúdo das abas de Desempenho (Figma ↳ Estudante › Desempenho). Componentes do produto, com as medidas do Figma:
//   Etiqueta          = Tag_Basic Variant=Secondary: sm (pílula 20px) e md (24px, raio 8); esquemas info, positivo,
//                       perigo, aviso, neutro e marca.
//   CartaoDisciplina  = Card_UC_Action_Status_Title-Sub: situação, nome 14/20 Medium e seta.
//   ListaInfo/ItemInfo= List_Info_Details (Type=Default com seta, Type=Tag com valor), linhas com divisória.
//   CartaoNota        = cartão de avaliação (Type=Base): título, professor • data, conceito e observação.
//   ResumoFrequencia  = Frame Type=Frequencia: barra de presenças/faltas/justificadas e legenda.
//   CartaoFrequencia  = Card_Attendance_DateTime_Status (Falta, Presença, Ocorrência de prova).
//   PainelInfo        = Card_Info_Details_Typesetting (Info Panel / Class Details): blocos com contorno.
//   CampoSelecao      = Text_Field_Search Type=Fill com menu suspenso (Dropdown: #EDEFF1, raio 4, itens de 40px).
//   BarraAcoes        = {local} Botton bar - salvar: barra branca 70% com desfoque e botões de 40px.
//   Paginacao         = Pagination Group (anterior, números, próxima).
//   SeletorMes        = Month (Modal_Date_Picker): ano com setas, 12 meses, Cancelar e OK.
//   VisualizadorBoletim = Modal visualizar boletim (Tipo=Botão de ação): título, baixar, fechar, imagem e "Enviar por e-mail".

// Tag_Basic (Figma Chips/Tags): esquema (cor) x variante x tamanho. Primario = preenchido, secundario = container suave (padrão das telas),
// terciario = só texto em negrito, quaternario = fundo branco com texto na cor. sm 20 (pílula), md 24 e lg 28 (raio 8).
const esquemas = {
  info: { primario: 'bg-[var(--edu-pal-blue-baby-700)] text-white', secundario: 'bg-[#D6EDFF] text-[#003C6B]', quaternario: 'bg-white text-[var(--edu-pal-blue-baby-700)]', terciario: 'text-[var(--edu-pal-blue-baby-700)]' },
  positivo: { primario: 'bg-[#27862C] text-white', secundario: 'bg-[#D0FFD2] text-[#154617]', quaternario: 'bg-white text-[#154617]', terciario: 'text-[#27862C]' },
  perigo: { primario: 'bg-[#D41F1F] text-white', secundario: 'bg-[#FFEBEB] text-[#900303]', quaternario: 'bg-white text-[#D41F1F]', terciario: 'text-[#D41F1F]' },
  aviso: { primario: 'bg-[#BB6401] text-white', secundario: 'bg-[#FFE8CD] text-[#773F00]', quaternario: 'bg-white text-[#BB6401]', terciario: 'text-[#BB6401]' },
  neutro: { primario: 'bg-[#EDEFF1] text-[#15161F]', secundario: 'bg-[#D9DBDC] text-[#15161F]', quaternario: 'bg-white text-[#15161F]', terciario: 'text-[#15161F]' },
  marca: { primario: 'bg-[var(--edu-p-600)] text-white', secundario: 'bg-[#E1E7F8] text-[var(--edu-p-800)]', quaternario: 'bg-white text-[var(--edu-p-800)]', terciario: 'text-[var(--edu-p-600)]' },
  secundaria: { primario: 'bg-[#F86EAB] text-white', secundario: 'bg-[#F9E0F1] text-[#8F0041]', quaternario: 'bg-white text-[#F86EAB]', terciario: 'text-[#F86EAB]' },
} as const
export type EsquemaEtiqueta = keyof typeof esquemas
export type VarianteEtiqueta = 'primario' | 'secundario' | 'terciario' | 'quaternario'
export function Etiqueta({ children, esquema = 'info', variante = 'secundario', tamanho = 'sm', onRemover, className }: { children: ReactNode; esquema?: EsquemaEtiqueta; variante?: VarianteEtiqueta; tamanho?: 'sm' | 'md' | 'lg'; /** Figma: Removable. Mostra o X e chama onRemover. */ onRemover?: () => void; className?: string }) {
  const forte = variante === 'primario' || (variante === 'secundario' && tamanho === 'md' && (esquema === 'marca' || esquema === 'neutro'))
  const caixa = variante === 'terciario' ? 'h-4 gap-1' : cn('gap-1 px-2', tamanho === 'sm' ? 'h-5 rounded-full py-0.5' : tamanho === 'md' ? 'h-6 rounded-lg py-1' : 'h-7 rounded-lg py-1')
  return <span className={cn('inline-flex w-fit shrink-0 items-center justify-center', tamanho === 'lg' ? 'text-sm leading-5' : 'text-xs leading-4', variante === 'terciario' ? 'font-bold tracking-[0.4px]' : forte ? 'font-medium tracking-[0.5px]' : 'tracking-[0.4px]', caixa, esquemas[esquema][variante], className)}>
    {children}
    {onRemover && <button type="button" onClick={onRemover} aria-label="Remover" className="grid size-4 shrink-0 place-items-center rounded-full active:opacity-70"><X className="size-3.5" aria-hidden /></button>}
  </span>
}

const SetaItem = () => <span aria-hidden className="grid size-[30px] shrink-0 place-items-center text-[#444655]"><IconAvancar className="size-[18px]" /></span>

/** Cartão de unidade curricular do boletim (Card_UC_Action_Status_Title-Sub). */
/** `desktop` = Figma desktop (Boletim D1): linha única de 56px com o título à esquerda e, à direita, a situação e a seta para baixo. */
export function CartaoDisciplina({ situacao, esquema = 'info', titulo, onClick, desktop }: { situacao: string; esquema?: EsquemaEtiqueta; titulo: string; onClick?: () => void; desktop?: boolean }) {
  if (desktop) return <button type="button" onClick={onClick} className="flex min-h-14 w-full items-center gap-3 rounded-xl bg-white px-6 py-3 text-left active:bg-[#F8FAFC]">
    <span className="min-w-0 flex-1 text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{titulo}</span><Etiqueta esquema={esquema} tamanho="md">{situacao}</Etiqueta><IconExpandir aria-hidden className="size-6 shrink-0 text-[#444655]" />
  </button>
  return <button type="button" onClick={onClick} className="flex w-full flex-col justify-center gap-1 rounded-xl bg-white px-4 py-3 text-left active:bg-[#F8FAFC]">
    <Etiqueta esquema={esquema}>{situacao}</Etiqueta>
    <span className="flex items-center gap-2"><span className="min-w-0 flex-1 py-[5px] text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F]">{titulo}</span><SetaItem /></span>
  </button>
}

export function ListaInfo({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-col overflow-hidden rounded-xl bg-white [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]', className)}>{children}</div>
}
/** Linha de List_Info_Details: título 16/24 Bold, apoio 12/16 e, no fim, seta ou um valor (Etiqueta md). */
export function ItemInfo({ titulo, apoio, fim, desativado, onClick, pesoTitulo = 'bold', aviso, contador }: { titulo: string; apoio?: string; fim?: ReactNode; desativado?: boolean; onClick?: () => void; pesoTitulo?: 'bold' | 'medium'; /** Ponto vermelho de novidade antes do título (Type=Badge). */ aviso?: boolean; /** Contador (Badge_Marker Neutra md) antes da seta (Type=Badge). */ contador?: number }) {
  const conteudo = <>
    <span className="flex min-w-0 flex-1 flex-col justify-center gap-1">
      <span className="flex items-center justify-between gap-1"><span className="flex min-w-0 items-center gap-1.5">{aviso && <span aria-label="com novidades" className="size-1.5 shrink-0 rounded-full bg-[#D41F1F]" />}<span className={cn('text-base leading-6 tracking-[0.5px]', pesoTitulo === 'bold' ? 'font-bold' : 'text-sm leading-5 font-medium tracking-[0.1px]', desativado ? 'text-[#444655]' : 'text-[#15161F]')}>{titulo}</span></span>{contador !== undefined && <MarcadorBadge valor={contador} hierarquia="neutra" />}</span>
      {apoio && <span className={cn('text-xs leading-4 tracking-[0.4px]', desativado ? 'text-[#444655]' : 'text-[#8B8B97]')}>{apoio}</span>}
    </span>
    {fim ?? (onClick || desativado ? <SetaItem /> : null)}
  </>
  const classe = cn('flex w-full items-center gap-3 p-4 text-left', desativado && 'bg-[#EDEFF1]')
  if (onClick && !desativado) return <button type="button" onClick={onClick} className={cn(classe, 'active:bg-[#F8FAFC]')}>{conteudo}</button>
  return <div className={classe}>{conteudo}</div>
}

/** Bloco com contorno (título opcional 16/24 e texto 14/20), usado nos painéis e nas observações. */
export function BlocoTexto({ titulo, pesoTitulo = 'regular', children }: { titulo?: string; pesoTitulo?: 'regular' | 'bold'; children: ReactNode }) {
  return <div className="flex flex-col gap-1 rounded-xl border border-[#E1E7F8] p-3">
    {titulo && <p className={cn('text-base leading-6 tracking-[0.5px] text-[#15161F]', pesoTitulo === 'bold' && 'font-bold')}>{titulo}</p>}
    <div className="flex flex-col gap-3 text-sm leading-5 tracking-[0.3px] text-[#15161F]">{children}</div>
  </div>
}

/** Cartão de avaliação na folha de notas: título, professor • data, conceito e observação opcional. */
/** Cartão de avaliação. Com `onAbrir` (aluno conceito, folha 11200) troca o conceito pela seta e abre a avaliação. */
export function CartaoNota({ titulo, professor, data, nota, esquema, observacao, onAbrir }: { titulo: string; professor: string; data: string; nota?: string; esquema?: EsquemaEtiqueta; observacao?: string; onAbrir?: () => void }) {
  return <article onClick={onAbrir} className={cn('flex flex-col gap-4 rounded-xl border border-[#E1E7F8] bg-white p-4', onAbrir && 'cursor-pointer active:bg-[#F8FAFC]')}>
    <div className={cn('flex gap-3', onAbrir && 'items-center')}>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{titulo}</p>
        <p className="flex flex-wrap gap-1 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]"><span>{professor}</span><span aria-hidden>•</span><span>{data}</span></p>
      </div>
      {onAbrir
        ? <button type="button" aria-label={`Abrir ${titulo}`} onClick={(e) => { e.stopPropagation(); onAbrir() }} className="grid size-[30px] shrink-0 place-items-center rounded-full text-[#444655] active:bg-[#15161F]/10"><IconAvancar className="size-[18px]" /></button>
        : nota && <Etiqueta esquema={esquema} tamanho="md">{nota}</Etiqueta>}
    </div>
    {observacao && <BlocoTexto titulo="Observação">{observacao}</BlocoTexto>}
  </article>
}

/** Painel de informações (Card_Info_Details_Typesetting): título e blocos com contorno. */
export function PainelInfo({ titulo, apoio, children }: { titulo: string; apoio?: ReactNode; children: ReactNode }) {
  return <section className="flex flex-col gap-4 rounded-xl bg-white p-4">
    <div className="flex flex-col gap-1"><h2 className="text-base leading-6 font-normal tracking-[0.5px] !text-[#15161F]">{titulo}</h2>{apoio}</div>
    <div className="flex flex-col gap-2">{children}</div>
  </section>
}

export const coresFrequencia = { presenca: '#27862C', falta: '#D41F1F', justificada: '#BB6401' } as const
/** Resumo de frequência do período: barra dividida e legenda (presenças, faltas, justificadas). */
export function ResumoFrequencia({ titulo, presencas, faltas, justificadas }: { titulo: string; presencas: number; faltas: number; justificadas: number }) {
  const total = Math.max(1, presencas + faltas + justificadas)
  const itens = [{ n: presencas, rotulo: 'presenças', cor: coresFrequencia.presenca }, { n: faltas, rotulo: 'Faltas', cor: coresFrequencia.falta }, { n: justificadas, rotulo: 'Justificadas', cor: coresFrequencia.justificada }]
  return <section className="flex flex-col justify-center gap-3 rounded-xl bg-white px-4 py-2">
    <p className="text-sm leading-5 tracking-[0.3px] text-[#15161F]">{titulo}</p>
    <div className="flex h-2 overflow-hidden rounded-full" role="img" aria-label={`${presencas} presenças, ${faltas} faltas e ${justificadas} justificadas`}>{itens.map((i) => <span key={i.rotulo} style={{ width: `${(i.n / total) * 100}%`, background: i.cor }} />)}</div>
    <div className="flex justify-between gap-3 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{itens.map((i) => <span key={i.rotulo} className="flex items-center gap-1"><span aria-hidden className="size-2 rounded-full" style={{ background: i.cor }} />{i.n} {i.rotulo}</span>)}</div>
  </section>
}

/** Percentual de faltas da unidade curricular (Frame Type=Faltas): barra com marca do limite. */
export function PercentualFaltas({ presenca, limite }: { presenca: number; limite: number }) {
  return <section className="flex flex-col justify-center gap-3 rounded-lg border border-[#E1E7F8] bg-white px-4 py-2">
    <p className="text-sm leading-5 tracking-[0.3px] text-[#15161F]">Percentual de Faltas Total da UC</p>
    <div className="relative flex flex-col gap-2">
      <span aria-hidden className="absolute -top-[3px] h-0.5 w-3.5 -translate-x-1/2 rounded-lg bg-[#ABAAB4]" style={{ left: `${limite}%` }} />
      <div className="flex h-2 overflow-hidden rounded-full"><span style={{ width: `${presenca}%`, background: coresFrequencia.presenca }} /><span className="flex-1 bg-gradient-to-r from-[#D41F1F] to-[#FF7352]" /></div>
      <div className="flex justify-between gap-3 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">
        <span className="flex items-center gap-1"><span aria-hidden className="size-2 rounded-full bg-[#27862C]" />{presenca}% Presença</span>
        <span>Limite {limite}%</span>
        <span className="flex items-center gap-1"><span aria-hidden className="size-2 rounded-full bg-[#D41F1F]" />{100 - presenca}% Faltas</span>
      </div>
    </div>
  </section>
}

export type TipoRegistro = 'Falta' | 'Presença' | 'Justificada'
const esquemaRegistro: Record<TipoRegistro, EsquemaEtiqueta> = { Falta: 'perigo', Presença: 'positivo', Justificada: 'aviso' }
/** Registro de frequência de um dia (Card_Attendance_DateTime_Status); com `prova`, mostra a avaliação aplicada. */
export function CartaoFrequencia({ dia, semana, titulo, apoio, tipo, prova, onClick, onSegundaChamada }: { dia: string; semana: string; titulo: string; apoio: string; tipo: TipoRegistro; prova?: boolean; onClick?: () => void; onSegundaChamada?: () => void }) {
  const linha = <span className="flex items-center gap-4">
    <span className="flex min-w-0 flex-1 items-center gap-3">
      <span className="flex h-10 min-w-9 flex-col items-center justify-center rounded bg-[#F2F4F6] px-2 py-1 text-xs leading-4 font-bold tracking-[0.4px] text-[#15161F]"><span>{dia}</span><span>{semana}</span></span>
      <span className="flex min-w-0 flex-col gap-0.5"><span className="truncate text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F]">{titulo}</span><span className="truncate text-xs leading-4 tracking-[0.4px] text-[#15161F]">{apoio}</span></span>
    </span>
    <Etiqueta esquema={esquemaRegistro[tipo]}>{tipo}</Etiqueta>
  </span>
  return <div className="flex flex-col gap-2 p-2">
    {onClick ? <button type="button" onClick={onClick} className="w-full text-left active:opacity-80">{linha}</button> : linha}
    {prova && <div className="flex items-center justify-between gap-4 rounded-lg border border-[#E1E7F8] p-2 text-xs leading-4">
      <span className="tracking-[0.4px] text-[#D41F1F]">Avaliação aplicada</span>
      <button type="button" onClick={onSegundaChamada} className="font-medium tracking-[0.5px] text-[var(--edu-p-600)]">Solicitar segunda chamada</button>
    </div>}
  </div>
}

/** Aviso com ação (Alert_Action Type=Aviso, Hierarchy=Secundária): fundo #FFE8CD, ícone, texto 12/16 Bold e link. */
export function AlertaAcao({ texto, acao, onAcao }: { texto: string; acao: string; onAcao?: () => void }) {
  return <Alerta tipo="warning" titulo={texto} acao={{ rotulo: acao, onClick: onAcao }} />
}

/** Paginação (Pagination Group): anterior, páginas e próxima; página atual na cor principal forte. */
export function Paginacao({ total, atual, onChange }: { total: number; atual: number; onChange: (p: number) => void }) {
  const borda = 'border border-[#DDE4EB] bg-white'
  return <nav aria-label="Paginação" className="flex justify-center gap-1">
    <button type="button" aria-label="Página anterior" disabled={atual <= 1} onClick={() => onChange(atual - 1)} className={cn('grid size-10 place-items-center rounded-full text-[#444655] disabled:opacity-40', borda)}><IconVoltar className="size-5" /></button>
    {Array.from({ length: total }, (_, i) => i + 1).map((p) => <button key={p} type="button" aria-current={p === atual ? 'page' : undefined} onClick={() => onChange(p)} className={cn('grid size-10 place-items-center rounded-full text-sm leading-5 font-medium', p === atual ? 'bg-[var(--edu-p-700)] text-white' : 'border border-[#E1E7F8] bg-white text-[#15161F]')}>{p}</button>)}
    <button type="button" aria-label="Próxima página" disabled={atual >= total} onClick={() => onChange(atual + 1)} className={cn('grid size-10 place-items-center rounded-full text-[#444655] disabled:opacity-40', borda)}><IconAvancar className="size-5" /></button>
  </nav>
}

/** Barra de ações fixa embaixo ({local} Botton bar - salvar): branca 70% com desfoque, padding 8/10. */
export function BarraAcoes({ children }: { children: ReactNode }) {
  return <div className="flex gap-2 border-t border-[#E1E7F8] bg-white/70 px-2.5 py-2 backdrop-blur-[50px] [&>*]:flex-1">{children}</div>
}
export function BotaoContorno({ children, icone, onClick, disabled, className, pequeno }: { children: ReactNode; icone?: ReactNode; onClick?: () => void; disabled?: boolean; className?: string; /** Tamanho sm do Figma Buttons (32px), usado nos cabecalhos de painel; o padrao e o md de 40px. */ pequeno?: boolean }) {
  return <Button variant="outline" size={pequeno ? 'sm' : 'default'} onClick={onClick} disabled={disabled} semTooltip className={cn('gap-1 [&_svg]:size-[18px]', className)}>{icone}{children}</Button>
}
export function BotaoCheio({ children, onClick, className, pequeno }: { children: ReactNode; onClick?: () => void; className?: string; /** Tamanho sm do Figma Buttons (32px). */ pequeno?: boolean }) {
  return <Button size={pequeno ? 'sm' : 'default'} onClick={onClick} className={className}>{children}</Button>
}
export { IconFiltro }

/** Campo de seleção preenchido (Text_Field_Search Type=Fill) com menu suspenso. */
export function CampoSelecao({ rotulo, valor, opcoes, onChange, abrirPara = 'cima', branco }: { rotulo: string; valor: string; opcoes: string[]; onChange: (v: string) => void; /** Lado em que o menu abre (cima: barra de filtro no rodapé; baixo: campos dentro de folhas). */ abrirPara?: 'cima' | 'baixo'; /** Fundo branco, para campos sobre a página cinza (filtros em linha do Financeiro no desktop). */ branco?: boolean }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!aberto) return
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberto(false) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])
  return <div ref={caixa} className="relative">
    <button type="button" aria-haspopup="listbox" aria-expanded={aberto} onClick={() => setAberto((v) => !v)} className={cn('flex h-12 w-full items-center gap-3 rounded-lg px-3 py-1 text-left', branco ? 'bg-white' : 'bg-[#F2F4F6]')}>
      <span className="flex min-w-0 flex-1 flex-col"><span className="truncate text-xs leading-4 tracking-[0.4px] text-[#15161F]">{rotulo}</span><span className="truncate text-base leading-6 tracking-[0.5px] text-[#15161F]">{valor}</span></span>
      <IconSeta className="size-6 shrink-0 text-[#444655]" aria-hidden />
    </button>
    {aberto && <ul role="listbox" aria-label={rotulo} className={cn('absolute inset-x-0 z-10 max-h-[200px]', abrirPara === 'cima' ? 'bottom-full mb-1' : 'top-full mt-1', 'overflow-y-auto rounded bg-[#EDEFF1] py-2 shadow-(--edu-elevacao-2)')}>
      {opcoes.map((o) => <li key={o}><button type="button" role="option" aria-selected={o === valor} onClick={() => { onChange(o); setAberto(false) }} className="flex min-h-10 w-full items-center px-3 py-2 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#15161F]/[0.08]">{o}</button></li>)}
    </ul>}
  </div>
}

/** Chip de mês (Tag_Types Style=Brand): ícone de calendário, mês e seta. */
export function ChipMes({ rotulo, onClick }: { rotulo: string; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="flex h-6 items-center gap-1 rounded-full bg-[#E1E7F8] px-1 py-0.5 text-sm leading-5 tracking-[0.3px] text-[var(--edu-p-600)] [&_svg]:size-[18px]"><IconCalendario aria-hidden />{rotulo}<IconSeta aria-hidden /></button>
}

export const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
/** Seletor de mês (Month / Modal_Date_Picker): ano com setas, grade de meses, Cancelar e OK. */
export function SeletorMes({ aberto, onFechar, mes, ano, onConfirmar }: { aberto: boolean; onFechar: () => void; mes: number; ano: number; onConfirmar: (mes: number, ano: number) => void }) {
  const [m, setM] = useState(mes)
  const [a, setA] = useState(ano)
  const caixa = useRef<HTMLDivElement>(null)
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="seletor-mes-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="seletor-mes" className="fixed top-1/2 left-1/2 z-50 w-[328px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-white text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0">
        <div className="flex items-end gap-2 border-b border-[#E1E7F8] pt-4 pr-3 pb-3 pl-6">
          <div className="flex min-w-0 flex-1 flex-col gap-9"><DialogPrimitive.Title className="text-sm leading-4 !font-medium !text-[#444655]">Selecionar mês</DialogPrimitive.Title><p className="text-[32px] leading-10">{a}</p></div>
          <div className="flex text-[#444655]">
            <button type="button" aria-label="Ano anterior" onClick={() => setA(a - 1)} className="grid size-10 place-items-center rounded-full active:bg-[#15161F]/[0.08]"><IconAnterior className="size-6" /></button>
            <button type="button" aria-label="Próximo ano" onClick={() => setA(a + 1)} className="grid size-10 place-items-center rounded-full active:bg-[#15161F]/[0.08]"><IconProximo className="size-6" /></button>
          </div>
        </div>
        <div className="grid h-[272px] grid-cols-3 content-center gap-x-2 px-3">{meses.map((nome, i) => <button key={nome} type="button" aria-pressed={i === m} onClick={() => setM(i)} className="flex h-[68px] items-center justify-center"><span className={cn('flex h-9 min-w-[88px] items-center justify-center rounded-full px-3 text-sm leading-5', i === m ? 'bg-[var(--edu-p-600)] font-medium text-white' : 'text-[#15161F] active:bg-[#15161F]/[0.08]')}>{nome}</span></button>)}</div>
        <div className="flex justify-end gap-2 border-t border-[#E1E7F8] px-3 pt-2 pb-3">
          <BotaoContorno onClick={onFechar}>Cancelar</BotaoContorno>
          <BotaoContorno onClick={() => onConfirmar(m, a)}>OK</BotaoContorno>
        </div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

/** Cabeçalho da UC no plano de ensino (Card_Top_Info_Details): nome e professor com Icon_Circle secundário. */
export function CartaoUcProfessor({ uc, professor }: { uc: string; professor: string }) {
  return <section className="flex flex-col gap-2 rounded-lg bg-white p-3">
    <p className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{uc}</p>
    <p className="flex items-center gap-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><IconeCirculo icone={IconCracha} estilo="secundario" tamanho="sm" />{professor}</p>
  </section>
}

/** Visualização do boletim do período (Modal visualizar boletim): fundo escuro, título, baixar e "Enviar por e-mail". */
export function VisualizadorBoletim({ aberto, onFechar, titulo, imagem, documento = 'boletim' }: { aberto: boolean; onFechar: () => void; titulo: string; imagem: string; /** Nome do documento no download e na leitura de tela (ex.: "boleto"). */ documento?: string }) {
  const caixa = useRef<HTMLDivElement>(null)
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="visualizador-boletim-overlay" className="fixed inset-0 z-50 bg-black/75 duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="visualizador-boletim" className="fixed inset-0 z-50 flex flex-col outline-none duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0">
        <FabFechar className="absolute top-[var(--safe-top,0px)] right-0.5 z-10" onClick={onFechar} />
        {/* o fechar fica no canto, logo abaixo da barra de status; título e baixar descem para não ficar por baixo dele */}<div className="flex shrink-0 items-center gap-2 px-4 pt-[calc(var(--safe-top,0px)+46px)]">
          <DialogPrimitive.Title className="min-w-0 flex-1 text-base leading-6 !font-normal tracking-[0.5px] !text-white">{titulo}</DialogPrimitive.Title>
          <a href={imagem} download={`${documento}-${titulo}.png`} aria-label={`Baixar ${documento}`} className="grid size-10 place-items-center rounded-full bg-white text-[#444655]"><IconBaixar className="size-6" /></a>
        </div>
        <div className="grid min-h-0 flex-1 place-items-center py-6"><img src={imagem} alt={`${documento[0].toUpperCase()}${documento.slice(1)} ${titulo}`} className="max-h-[544px] w-full max-w-[480px] object-contain" /></div>
        <div className="shrink-0 px-2.5 pt-2 pb-[calc(var(--safe-bottom,0px)+8px)]"><button type="button" onClick={onFechar} className="h-10 w-full rounded-full bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-800)]">Enviar por e-mail</button></div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
