import { useRef, useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import IconHistorico from '~icons/material-symbols/history-rounded'
import IconEditar from '~icons/material-symbols/edit-rounded'
import IconLixeira from '~icons/material-symbols/delete-rounded'
import IconRelogio from '~icons/material-symbols/schedule-rounded'
import IconMais from '~icons/material-symbols/add'
import { Etiqueta } from './desempenho-conteudo'
import { useModoDesktop } from './modo-desktop'
import { SeletorRelogio } from './relogio'
// Medicamentos do dependente (Figma ↳ Responsável › Meus dependentes › Medicamentos, 96910:73232):
//   CartaoMedicamento   = Nome 16/24 Bold, "Uso …" com a etiqueta de situação (Ativo, Desativado ou Expirado), dosagem, dias,
//                         prazo final e as ações Histórico (pílula), editar e deletar (botões redondos de contorno).
//   RodapeAssistente    = barra do assistente "Novo medicamento": Cancelar / Voltar, barra de progresso rosa (#F86EAB sobre
//                         #FBD5E5, 4px) e Próximo / Concluir (cinza enquanto faltar preencher algo).
//   OpcaoPeriodicidade  = cartão de contorno com rádio (selecionado: contorno e rádio na cor principal).
//   CampoToque          = campo Fill de 48px com o rótulo pequeno e o valor (ou dica) que abre um seletor ao tocar.
//   CampoHorario        = CampoToque que abre o seletor de relógio (SeletorRelogio 24h) em um diálogo.
//   CalendarioMes       = mês do Histórico de administração: título em faixa #F8FAFC, dias da semana (Dom e Sáb em cinza) e os
//                         dias com dose em pílula verde (tocar abre o Detalhamento de data).
//   LinhaDose           = linha do Detalhamento de data: miniatura menta, "Horário" com relógio e a hora à direita.
export type SituacaoMedicamento = 'Ativo' | 'Desativado' | 'Expirado'
const esquemaSituacao = { Ativo: 'info', Desativado: 'perigo', Expirado: 'aviso' } as const
const botaoRedondo = 'grid h-8 w-12 shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] active:bg-[#F9FAFB]'
export function CartaoMedicamento({ imagem, nome, uso, situacao, dosagem, dias, prazo, onHistorico, onEditar, onExcluir }: {
  imagem: string; nome: string; uso: string; situacao: SituacaoMedicamento; dosagem: string; dias: string; prazo: string
  onHistorico: () => void; onEditar: () => void; onExcluir?: () => void
}) {
  const desktop = useModoDesktop()
  return <article className="flex items-stretch gap-4 overflow-hidden rounded-xl bg-white p-2">
    <span className="grid w-[62px] shrink-0 place-items-center self-stretch rounded-md bg-[#CDF5EC]"><img src={imagem} alt="" aria-hidden className="size-[52px] object-cover" /></span>
    <div className="flex min-w-0 flex-1 flex-col gap-1 py-1 pr-1">
      <h3 className="text-base leading-6 font-bold tracking-[0.5px] !text-[#15161F]">{nome}</h3>
      <p className="flex items-center gap-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]">{uso}<Etiqueta esquema={esquemaSituacao[situacao]}>{situacao}</Etiqueta></p>
      <p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">{dosagem}</p>
      <p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Dias: {dias}</p>
      <p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Prazo final: até {prazo}</p>
      <div className="flex items-center gap-2 pt-2">
        <button type="button" onClick={onHistorico} className={cn('flex h-8 items-center justify-center gap-1 rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)] active:bg-[#F9FAFB]', onExcluir && !desktop ? '' : 'flex-1')}><IconHistorico className="size-[18px]" aria-hidden />Histórico</button>
        <button type="button" aria-label={`Editar ${nome}`} onClick={onEditar} className={botaoRedondo}><IconEditar className="size-[18px]" aria-hidden /></button>
        {onExcluir && <button type="button" aria-label={`Deletar ${nome}`} onClick={onExcluir} className={botaoRedondo}><IconLixeira className="size-[18px]" aria-hidden /></button>}
      </div>
    </div>
  </article>
}
export function RodapeAssistente({ rotuloEsquerda, onEsquerda, progresso, rotuloDireita, onDireita, desativado }: { rotuloEsquerda: string; onEsquerda: () => void; progresso: number; rotuloDireita: string; onDireita: () => void; desativado?: boolean }) {
  const desktop = useModoDesktop()
  // Desktop (Figma Novo medicamento): rodapé limpo, sem sombra nem contorno
  return <div className={cn('flex items-center gap-4 bg-white px-4 py-3', !desktop && 'rounded-t-[28px] border-t border-[#E1E7F8] shadow-[0_-1px_3px_rgb(0_0_0/0.1)]')}>
    <button type="button" onClick={onEsquerda} className="h-10 shrink-0 rounded-full border border-[#E1E7F8] bg-white px-6 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)] active:bg-[#F9FAFB]">{rotuloEsquerda}</button>
    <div role="progressbar" aria-valuenow={Math.round(progresso)} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso do cadastro" className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-[#FBD5E5]"><div className="h-full rounded-full bg-[#F86EAB] transition-[width] duration-300" style={{ width: `${progresso}%` }} /></div>
    <button type="button" onClick={onDireita} disabled={desativado} className="h-10 shrink-0 rounded-full bg-[var(--edu-p-600)] px-6 text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#E1E3E5] disabled:text-[#8B8B97]">{rotuloDireita}</button>
  </div>
}
export function OpcaoPeriodicidade({ titulo, descricao, selecionado, onClick }: { titulo: string; descricao: string; selecionado: boolean; onClick: () => void }) {
  return <button type="button" role="radio" aria-checked={selecionado} onClick={onClick} className={cn('flex w-full items-center gap-3 rounded-xl border bg-white p-4 text-left transition-colors', selecionado ? 'border-[var(--edu-p-600)]' : 'border-[#E1E7F8]')}>
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]">{titulo}</span>
      <span className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{descricao}</span>
    </span>
    <span aria-hidden className={cn('grid size-6 shrink-0 place-items-center rounded-full border-2', selecionado ? 'border-[var(--edu-p-600)]' : 'border-[#444655]')}>{selecionado && <span className="size-3 rounded-full bg-[var(--edu-p-600)]" />}</span>
  </button>
}
export function CampoToque({ rotulo, valor, dica, onClick, className }: { rotulo: string; valor?: string; dica: string; onClick: () => void; className?: string }) {
  return <button type="button" onClick={onClick} className={cn('flex min-h-12 w-full flex-col justify-center rounded-lg bg-[#F2F4F6] px-3 py-1.5 text-left', className)}>
    <span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{rotulo}</span>
    <span className={cn('text-base leading-6 tracking-[0.5px]', valor ? 'text-[#15161F]' : 'text-[#8B8B97]')}>{valor || dica}</span>
  </button>
}
export function CampoHorario({ rotulo = 'Horário', valor, onChange, className }: { rotulo?: string; valor?: string; onChange: (v: string) => void; className?: string }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  return <>
    <CampoToque rotulo={rotulo} valor={valor} dica="00:00" onClick={() => setAberto(true)} className={className} />
    <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && setAberto(false)}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="fixed inset-0 z-[60] bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} aria-label="Selecionar horário" className="fixed top-1/2 left-1/2 z-[60] -translate-x-1/2 -translate-y-1/2 outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
          <DialogPrimitive.Title className="sr-only">Selecionar horário</DialogPrimitive.Title>
          <SeletorRelogio formato="24h" valor={valor || '08:00'} onConfirmar={(h) => { onChange(h); setAberto(false) }} onCancelar={() => setAberto(false)} />
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  </>
}
export function BotaoTexto({ children, onClick, icone = true }: { children: ReactNode; onClick: () => void; icone?: boolean }) {
  return <button type="button" onClick={onClick} className="mx-auto flex h-10 items-center gap-1 rounded-full px-3 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)] active:bg-[var(--edu-p-100)]">{icone && <IconMais className="size-[18px]" aria-hidden />}{children}</button>
}
const nomesMes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab']
export function CalendarioMes({ ano, mes, marcados, onDia }: { ano: number; mes: number; marcados: Set<number>; onDia: (dia: number) => void }) {
  const primeiro = new Date(ano, mes, 1).getDay()
  const total = new Date(ano, mes + 1, 0).getDate()
  const celulas: (number | null)[] = [...Array(primeiro).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]
  return <section aria-label={`${nomesMes[mes]} de ${ano}`}>
    <h2 className="bg-[#F8FAFC] px-4 py-2 text-[22px] leading-7 !font-bold !text-[#15161F]">{nomesMes[mes]}</h2>
    <div className="grid grid-cols-7 gap-y-1 px-4 pt-2 pb-3 text-center">
      {diasSemana.map((d, i) => <span key={d} className={cn('text-xs leading-8 tracking-[0.4px]', i === 0 || i === 6 ? 'font-medium text-[#8B8B97]' : 'font-bold text-[#15161F]')}>{d}</span>)}
      {celulas.map((dia, i) => {
        if (dia === null) return <span key={`v${i}`} />
        const fim = i % 7 === 0 || i % 7 === 6
        const marcado = marcados.has(dia)
        return marcado
          ? <button key={dia} type="button" onClick={() => onDia(dia)} aria-label={`Dia ${dia}: ver horários`} className="mx-auto grid h-8 w-[52px] place-items-center rounded-full bg-[var(--edu-p-600)] text-base leading-6 font-bold text-white active:opacity-90">{dia}</button>
          : <span key={dia} className={cn('grid h-8 place-items-center text-base leading-6 tracking-[0.5px]', fim ? 'text-[#8B8B97]' : 'text-[#15161F]')}>{dia}</span>
      })}
    </div>
  </section>
}
export function LinhaDose({ imagem, hora }: { imagem: string; hora: string }) {
  return <div className="flex items-center gap-4 rounded-xl border border-[#E1E7F8] bg-white p-2">
    <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#CDF5EC]"><img src={imagem} alt="" aria-hidden className="size-8 object-cover" /></span>
    <span className="flex flex-1 items-center gap-2 text-sm leading-5 tracking-[0.25px] text-[#8B8B97]"><IconRelogio className="size-4" aria-hidden />Horário</span>
    <span className="pr-2 text-sm leading-5 font-medium tracking-[0.25px] text-[#15161F]">{hora}</span>
  </div>
}
