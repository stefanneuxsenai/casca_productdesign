import { useRef, useState, type ComponentType, type KeyboardEvent, type ReactNode, type SVGProps } from 'react'
import { cn } from '@/lib/utils'
import IconArrastar from '~icons/material-symbols/drag-indicator'
import IconInfo from '~icons/material-symbols/info-rounded'
import { DicaRica } from './flutuantes'
// Componentes de Meus dependentes (Figma ↳ Responsável › Meus dependentes, 96910:71898):
//   SeletorDependentes   = faixa de avatares no cabeçalho verde: o ativo com anel branco e nome em negrito, os outros
//                          esmaecidos (foto a 40%, nome a 60%).
//   CartaoDadosDependente= cartão largo "Dados pessoais" (ícone em quadrado de 48px, título 14/20 Bold, apoio 12/16).
//   CartaoAtalho         = cartão 2x2 (Desempenho, Financeiro…): ícone colorido em quadrado de 28px, título 14/20 Bold e apoio 12/16.
//   ListaOpcoes          = "Mais opções": título, botão (i) que abre a dica e linhas reordenáveis (alça de arrastar à
//                          direita; arraste a alça ou use as setas do teclado com ela em foco).
//   EsqueletoDependentes = carregamento (Skeleton Loader) do hub, com a mesma disposição dos cartões.
type Icone = ComponentType<SVGProps<SVGSVGElement>>
export function SeletorDependentes({ itens, ativo, onChange }: { itens: { id: string; curto: string; foto: string }[]; ativo: string; onChange: (id: string) => void }) {
  return <div role="tablist" aria-label="Dependentes" className="flex items-start justify-center gap-6 px-4 pt-3 pb-4">
    {itens.map((d) => {
      const sel = d.id === ativo
      return <button key={d.id} type="button" role="tab" aria-selected={sel} onClick={() => onChange(d.id)} className="flex w-[84px] flex-col items-center gap-1 active:scale-95">
        <img src={d.foto} alt="" className={cn('size-[52px] rounded-full object-cover transition-all', sel ? 'border-2 border-white' : 'opacity-40')} />
        <span className={cn('text-sm leading-5 tracking-[0.1px] text-white', sel ? 'font-bold' : 'font-medium opacity-60')}>{d.curto}</span>
      </button>
    })}
  </div>
}
function QuadroIcone({ icone: Icon, cor, tamanho = 40 }: { icone: Icone; cor: string; tamanho?: number }) {
  return <span aria-hidden className="grid shrink-0 place-items-center rounded-lg bg-[#F2F4F6]" style={{ width: tamanho, height: tamanho, color: cor }}><Icon style={{ width: tamanho / 2, height: tamanho / 2 }} /></span>
}
export function CartaoDadosDependente({ titulo = 'Dados pessoais', apoio, icone, onClick }: { titulo?: string; apoio: string; icone: Icone; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-xl bg-white p-3 text-left active:bg-[#F8FAFC]">
    <QuadroIcone icone={icone} cor="var(--edu-p-600)" />
    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="text-sm leading-5 font-bold tracking-[0.2px] text-[#15161F]">{titulo}</span>
      <span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{apoio}</span>
    </span>
  </button>
}
export function CartaoAtalho({ titulo, apoio, icone, cor, onClick }: { titulo: string; apoio: string; icone: Icone; cor: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex min-w-0 flex-col items-start gap-2 rounded-xl bg-white p-3 text-left active:bg-[#F8FAFC]">
    <QuadroIcone icone={icone} cor={cor} tamanho={32} />
    <span className="flex w-full min-w-0 flex-col gap-0.5">
      <span className="truncate text-sm leading-5 font-bold tracking-[0.2px] text-[#15161F]">{titulo}</span>
      <span className="truncate text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{apoio}</span>
    </span>
  </button>
}
export type OpcaoDependente = { id: string; titulo: string; apoio: string; icone: Icone; onClick?: () => void }
export function ListaOpcoes({ opcoes, onReordenar, titulo = 'Mais opções', dica }: { opcoes: OpcaoDependente[]; onReordenar: (ids: string[]) => void; titulo?: string; dica: ReactNode }) {
  const lista = useRef<HTMLUListElement>(null)
  const [arrastando, setArrastando] = useState<string | undefined>()
  const mover = (id: string, destino: number) => {
    const de = opcoes.findIndex((o) => o.id === id)
    const para = Math.max(0, Math.min(opcoes.length - 1, destino))
    if (de < 0 || de === para) return
    const ids = opcoes.map((o) => o.id)
    ids.splice(para, 0, ids.splice(de, 1)[0])
    onReordenar(ids)
  }
  const aoArrastar = (id: string, y: number) => {
    const itens = [...(lista.current?.children ?? [])] as HTMLElement[]
    const destino = itens.findIndex((el) => { const r = el.getBoundingClientRect(); return y >= r.top && y <= r.bottom })
    if (destino >= 0) mover(id, destino)
  }
  const aoTeclar = (id: string, i: number, e: KeyboardEvent) => {
    if (e.key === 'ArrowUp') { e.preventDefault(); mover(id, i - 1) }
    if (e.key === 'ArrowDown') { e.preventDefault(); mover(id, i + 1) }
  }
  return <section className="flex flex-col gap-3">
    <div className="flex items-center justify-between px-0.5">
      <h2 className="text-sm leading-5 font-bold tracking-[0.2px] !text-[#15161F]">{titulo}</h2>
      <DicaRica descricao={dica} lado="bottom">
        <button type="button" aria-label="Sobre Mais opções" className="grid size-[30px] place-items-center rounded-full bg-white text-[var(--edu-p-600)] active:scale-95"><IconInfo className="size-[18px]" aria-hidden /></button>
      </DicaRica>
    </div>
    <ul ref={lista} className="flex flex-col gap-3">
      {opcoes.map((o, i) => <li key={o.id} className={cn('flex items-center gap-1 rounded-xl bg-white pr-2 transition-shadow', arrastando === o.id && 'shadow-[0_2px_6px_2px_rgb(0_0_0/0.15)]')}>
        <button type="button" onClick={o.onClick} className="flex min-w-0 flex-1 items-center gap-3 rounded-xl p-3 text-left active:bg-[#F8FAFC]">
          <QuadroIcone icone={o.icone} cor="var(--edu-p-600)" />
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-sm leading-5 font-bold tracking-[0.2px] text-[#15161F]">{o.titulo}</span>
            <span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">{o.apoio}</span>
          </span>
        </button>
        <button type="button" aria-label={`Reordenar ${o.titulo}: arraste ou use as setas para cima e para baixo`} title="Arraste para reordenar"
          onKeyDown={(e) => aoTeclar(o.id, i, e)}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setArrastando(o.id) }}
          onPointerMove={(e) => arrastando === o.id && aoArrastar(o.id, e.clientY)}
          onPointerUp={() => setArrastando(undefined)} onPointerCancel={() => setArrastando(undefined)}
          className="grid size-10 shrink-0 cursor-grab touch-none place-items-center rounded-full text-[#757687] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]/40 active:cursor-grabbing"><IconArrastar className="size-6" aria-hidden /></button>
      </li>)}
    </ul>
  </section>
}
const bloco = 'rounded-md bg-[#DCDDDF] animate-pulse'
export function EsqueletoDependentes() {
  return <div role="status" aria-label="Carregando dependente" className="flex flex-col gap-4">
    <div className="flex items-center gap-3 rounded-xl bg-white p-3"><span className={cn(bloco, 'size-10')} /><span className="flex flex-1 flex-col gap-1.5"><span className={cn(bloco, 'h-5')} /><span className={cn(bloco, 'h-3.5')} /></span></div>
    <div className="grid grid-cols-2 gap-2">{[0, 1, 2, 3].map((i) => <div key={i} className="flex h-24 flex-col items-start gap-3 rounded-xl bg-white p-3"><span className={cn(bloco, 'size-8')} /><span className={cn(bloco, 'h-5 w-full')} /></div>)}</div>
    <div className="flex items-center justify-between"><span className={cn(bloco, 'h-5 w-[270px]')} /><span className={cn(bloco, 'size-8')} /></div>
    <div className="flex flex-col gap-3">{[0, 1, 2, 3].map((i) => <div key={i} className="flex items-center gap-3 px-1"><span className={cn(bloco, 'size-10')} /><span className="flex flex-1 flex-col gap-1.5"><span className={cn(bloco, 'h-4')} /><span className={cn(bloco, 'h-8')} /></span></div>)}</div>
  </div>
}
