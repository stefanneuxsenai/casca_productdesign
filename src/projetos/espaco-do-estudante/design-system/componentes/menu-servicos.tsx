import { useRef, useState, type ComponentType, type SVGProps } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import IconHistory from '~icons/material-symbols/history-rounded'
import { IconeDestaque } from '../icones/icone-educa'
import { FabFechar } from './acoes'
import { EmptyState } from '@/components/wf'
import { Ilustracao } from '../ilustracoes/ilustracao'
import simbolo from '../marca/svg/simbolo-espaco-estudante.svg'
// Menu de serviços do app (Figma Nav-Mobile_Menu_Line, variantes Tipo=Estudante e Tipo=Pesquisa ativa).
// Cartão branco de 328x619 centralizado sobre scrim preto 50%, raio 16, sombra 0 12 16 6 preto 10%. No topo o símbolo
// do Espaço do Estudante (32px, a 16px do topo) e o fechar (Small FAB_Button_Close) no canto. Busca de 36px com contorno
// Outline Variant a 16px das bordas; abaixo a lista que rola (Line_Body_Links_Menu: Icon_Highlight de 40px, título 14/20
// Bold e descrição 12/16, 12px entre os itens).
// Pesquisa ativa (toque na busca): a busca encolhe e aparece "Cancelar"; sem texto mostra "Em alta" (buscas recentes com
// ícone history); com texto filtra os serviços pelo título e descrição.
// Usa o Dialog do Base UI direto (data-slot próprio) para não herdar a folha inferior que a casca aplica aos dialogs no
// modo mobile: no Figma o menu abre centralizado.
type Icone = ComponentType<SVGProps<SVGSVGElement>>
export type ServicoMenu = { id: string; rotulo: string; apoio: string; icone: Icone }
export type BuscaEmAlta = { id: string; rotulo: string }
const normaliza = (v: string) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const IconeBusca = () => <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-4 shrink-0 text-[#15161F]"><circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="2" /><path d="M14 14l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
export function MenuServicos({ aberto, onFechar, servicos, emAlta = [], onSelecionar, onSelecionarEmAlta, buscaAtiva: buscaAtivaInicial, desktop }: {
  /** Desktop: diálogo de 705x466 do app real (NavMenuComponent no \maisOpcoes\ da barra web), serviços em duas colunas. */
  desktop?: boolean
  aberto: boolean
  onFechar: () => void
  servicos: ServicoMenu[]
  emAlta?: BuscaEmAlta[]
  onSelecionar: (id: string) => void
  onSelecionarEmAlta?: (id: string) => void
  /** Abre já na variante Pesquisa ativa, com o campo focado (busca da Home). */
  buscaAtiva?: boolean
}) {
  const [ativa, setAtiva] = useState(!!buscaAtivaInicial)
  const [busca, setBusca] = useState('')
  const campo = useRef<HTMLInputElement>(null)
  const cartao = useRef<HTMLDivElement>(null)
  const lista = servicos.filter((s) => !busca || normaliza(`${s.rotulo} ${s.apoio}`).includes(normaliza(busca)))
  const cancelar = () => { setBusca(''); setAtiva(false); campo.current?.blur() }
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="menu-servicos-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={cartao} tabIndex={-1} data-slot="menu-servicos" initialFocus={buscaAtivaInicial ? campo : cartao}
        className={`fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100%-32px)] max-w-[calc(100%-32px)] ${desktop ? 'h-[466px] w-[705px]' : 'h-[619px] w-[328px]'} -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-white text-[#15161F] shadow-(--edu-elevacao-5) duration-150 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95`}>
        <DialogPrimitive.Title className="sr-only">Mais opções</DialogPrimitive.Title>
        <FabFechar className="absolute top-0 right-0.5" onClick={onFechar} />
        <img src={simbolo} alt="Espaço do Estudante" className="mx-auto mt-4 h-8 w-[31.3px] shrink-0" />
        <div className="mx-4 mt-7 flex shrink-0 items-center gap-3">
          <label className="flex h-9 min-w-0 flex-1 items-center gap-3 rounded-[28px] border border-[#E1E7F8] px-3 py-2">
            <IconeBusca />
            <input ref={campo} type="search" value={busca} onFocus={() => setAtiva(true)} onChange={(e) => setBusca(e.target.value)} placeholder="Pesquisar" aria-label="Pesquisar serviço"
              className="min-w-0 flex-1 bg-transparent text-sm leading-5 tracking-[0.3px] text-[#15161F] caret-[var(--edu-p-600)] outline-none placeholder:text-black/50 [&::-webkit-search-cancel-button]:hidden" />
          </label>
          {ativa && <button type="button" onClick={cancelar} className="shrink-0 text-sm leading-5 font-medium tracking-[0.1px] text-[#444655]">Cancelar</button>}
        </div>
        {ativa && !busca
          ? <div className="mt-4 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto">
            <p className="px-4 text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Em alta</p>
            <ul>
              {emAlta.map((b) => <li key={b.id}><button type="button" onClick={() => (onSelecionarEmAlta ? onSelecionarEmAlta(b.id) : setBusca(b.rotulo))} className="flex h-9 w-full items-center gap-3 px-4 py-2 text-left active:bg-[#15161F]/[0.06]">
                <IconHistory className="size-5 shrink-0 text-[#8B8B97]" aria-hidden />
                <span className="min-w-0 flex-1 truncate text-sm leading-5 tracking-[0.25px]">{b.rotulo}</span>
              </button></li>)}
            </ul>
          </div>
          : <ul className={`mt-[15px] min-h-0 flex-1 gap-3 overflow-y-auto overscroll-contain px-4 pb-px [scrollbar-width:none] ${desktop ? 'grid grid-cols-2 content-start gap-x-2 gap-y-3' : 'flex flex-col'}`}>
            {lista.map((s) => <li key={s.id}><button type="button" onClick={() => onSelecionar(s.id)} className="flex w-full items-center gap-3 text-left active:opacity-70">
              <IconeDestaque icone={s.icone} hierarquia="neutra" tamanho="md" />
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-sm leading-5 font-bold tracking-[0.3px] text-[#15161F]">{s.rotulo}</span>
                <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{s.apoio}</span>
              </span>
            </button></li>)}
            {!lista.length && <li><EmptyState semBorda ilustracao={<Ilustracao nome="vazio-busca" tamanho={88} />} title="Nenhum serviço encontrado" /></li>}
          </ul>}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
