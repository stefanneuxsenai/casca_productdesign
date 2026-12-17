import { useState, type ComponentType, type CSSProperties, type ReactNode, type SVGProps } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import IconSeta from '~icons/material-symbols/arrow-drop-down'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconMemorias from '~icons/material-symbols/filter-rounded'
import { cn } from '@/lib/utils'
import { MenuSuspenso } from './menu-suspenso'
import colagem from '../ilustracoes/img/agenda/memorias-colagem.png'
import iconeMemorias from '../ilustracoes/img/agenda/memorias-icone.png'
// Memórias da Agenda digital (app: memories_screen e pre_memories_screen em digital_agenda_screen).
//   CartaoMemoria       = foto da memória com cantos 12; "Nova" (pílula branca no canto) enquanto não foi aberta.
//   SecaoMemorias       = mês (22/28) e as fotos; desktop (isLg): grade de 3 colunas, proporção 16:10; mobile: 2 colunas com
//                         alturas que se alternam (180, 220, 160, 200, 240, 170).
//   FiltroMesMemorias   = "Todos" e os meses, à direita, acima da lista.
//   BotaoTituloAgenda   = botão em contorno do título da página desktop (Memórias com selo, Buscar publicações).
//   TelaPreMemorias     = abertura animada na primeira vez: gradiente, ícone, "Apresentamos", "Memórias", grade de fotos e Acessar.
export function CartaoMemoria({ imagem, titulo, nova, onClick, className, style }: { imagem: string; titulo: string; nova?: boolean; onClick?: () => void; className?: string; style?: CSSProperties }) {
  return <button type="button" onClick={onClick} aria-label={`Abrir memória de ${titulo}${nova ? ' (nova)' : ''}`} style={style} className={cn('relative block w-full overflow-hidden rounded-xl bg-[#E1E7F8] active:opacity-90', className)}>
    <img src={imagem} alt="" className="size-full object-cover" />
    {nova && <span className="absolute top-2 right-2 rounded-xl bg-white px-2 py-1 text-xs leading-4 tracking-[0.4px] text-[#444655] shadow-[0_2px_4px_rgba(0,0,0,0.1)]">Nova</span>}
  </button>
}
const alturas = [180, 220, 160, 200, 240, 170]
export type ItemCartaoMemoria = { chave: string; imagem: string; titulo: string; nova: boolean }
export function SecaoMemorias({ mes, itens, desktop, onAbrir, acao }: { mes: string; itens: ItemCartaoMemoria[]; desktop?: boolean; onAbrir?: (chave: string) => void; /** Desktop: controle à direita do título do mês (o filtro, no primeiro mês). */ acao?: ReactNode }) {
  return <section className="flex flex-col gap-3">
    <div className="flex items-center justify-between gap-4"><h2 className="text-[22px] leading-7 !font-normal !text-[#15161F]">{mes}</h2>{acao}</div>
    {desktop
      ? <div className="grid grid-cols-3 gap-2.5">{itens.map((m) => <CartaoMemoria key={m.chave} {...m} onClick={() => onAbrir?.(m.chave)} className="aspect-[292/205] rounded-lg border border-[#E1E7F8]" />)}</div>
      : <div className="columns-2 gap-2">{itens.map((m, i) => <CartaoMemoria key={m.chave} {...m} onClick={() => onAbrir?.(m.chave)} className="mb-2 break-inside-avoid" style={{ height: alturas[i % alturas.length] }} />)}</div>}
  </section>
}
export function FiltroMesMemorias({ valor, opcoes, onChange }: { valor: string; opcoes: { id: string; rotulo: string }[]; onChange: (id: string) => void }) {
  const [aberto, setAberto] = useState(false)
  const atual = opcoes.find((o) => o.id === valor)?.rotulo ?? opcoes[0]?.rotulo
  return <div className="relative inline-flex">
    <button type="button" aria-haspopup="listbox" aria-expanded={aberto} aria-label={`Filtrar por mês: ${atual}`} onClick={() => setAberto((v) => !v)} className="inline-flex h-8 items-center gap-1 rounded-lg pl-2 text-sm leading-5 font-medium tracking-[0.1px] text-[#444655] hover:bg-[#15161F]/[0.04]">{atual}<IconSeta className="size-6" aria-hidden /></button>
    {aberto && <>
      <button type="button" aria-label="Fechar filtro" className="fixed inset-0 z-10 cursor-default" onClick={() => setAberto(false)} />
      <MenuSuspenso rotulo="Mês" className="absolute top-full right-0 z-20 mt-1 w-[200px] max-w-none min-w-[200px] bg-[#EDEFF1]" onEscolher={(id) => { onChange(id); setAberto(false) }} opcoes={opcoes.map((o) => ({ ...o, selecionado: o.id === valor }))} />
    </>}
  </div>
}
export function BotaoTituloAgenda({ rotulo, icone: Icone, selo, onClick }: { rotulo: string; icone: ComponentType<SVGProps<SVGSVGElement>>; selo?: boolean; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)] hover:bg-[var(--edu-p-100)] active:opacity-90">
    <Icone className="size-5" aria-hidden />{rotulo}
    {selo && <span role="status" aria-label="Novidades" className="absolute -top-2 -right-1.5 rounded bg-[#D41F1F] px-1.5 text-[10px] leading-4 font-bold text-white">Novo</span>}
  </button>
}
export { IconMemorias }
const posicoes = ['-rotate-3 translate-y-2', 'rotate-2 -translate-y-1', '-rotate-2', 'rotate-3 translate-y-3']
export function TelaPreMemorias({ imagens, onAcessar, onFechar, desktop }: { imagens: string[]; onAcessar: () => void; onFechar: () => void; /** Versão do Figma Desktop (degradê rosa e colagem de fotos). */ desktop?: boolean }) {
  const fotos = Array.from({ length: 8 }, (_, i) => imagens[i % imagens.length]).filter(Boolean)
  if (desktop) return <DialogPrimitive.Root open onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      {/* Desktop (Figma 96950:107155, Memorias): degradê rosa, ícone em quadrado rosa, "Apresentamos" e "Memórias" grande, colagem de fotos, frase e Acessar */}
      <DialogPrimitive.Popup data-slot="pre-memorias" className="fixed inset-0 z-50 flex flex-col items-center overflow-y-auto px-6 pt-[67px] pb-10 text-center outline-none" style={{ background: 'linear-gradient(to bottom, #FF9AC9 0%, #FFE2CD 100%)' }}>
        <button type="button" aria-label="Fechar" onClick={onFechar} className="absolute top-3 right-3 grid size-[30px] place-items-center rounded-full bg-white text-[#444655] hover:bg-white/80 active:opacity-90"><IconFechar className="size-[18px]" aria-hidden /></button>
        <img src={iconeMemorias} alt="" aria-hidden draggable={false} className="animate-in fade-in-0 zoom-in-90 size-[72px] duration-500" />
        <p className="animate-in fade-in-0 slide-in-from-top-2 mt-2 text-2xl leading-8 font-bold text-[#5B3140] delay-150 duration-500 fill-mode-both">Apresentamos</p>
        <DialogPrimitive.Title className="animate-in fade-in-0 zoom-in-90 text-[56px] leading-16 !font-bold !text-white delay-500 duration-700 fill-mode-both">Memórias</DialogPrimitive.Title>
        <img src={colagem} alt="" aria-hidden draggable={false} className="animate-in fade-in-0 zoom-in-90 mt-6 h-[375px] w-[469px] max-w-full object-contain delay-700 duration-700 fill-mode-both" />
        <div className="mt-auto flex flex-col items-center gap-8 pt-10">
          <p className="animate-in fade-in-0 text-base leading-5 tracking-[0.5px] text-[#5B3140] delay-500 duration-500 fill-mode-both">Todos os melhores momentos em um só lugar</p>
          <button type="button" onClick={onAcessar} className="animate-in fade-in-0 h-12 w-[234px] rounded-full bg-white text-base leading-6 font-medium tracking-[0.15px] text-[#444655] delay-500 duration-500 fill-mode-both hover:bg-white/90 active:opacity-90">Acessar</button>
        </div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
  return <DialogPrimitive.Root open onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Popup data-slot="pre-memorias" className="fixed inset-x-0 top-[var(--safe-top,0px)] bottom-0 z-50 flex flex-col items-center overflow-hidden px-6 pt-[5vh] text-center outline-none md:px-10"
        style={{ background: 'linear-gradient(to bottom, var(--edu-p-200, #D6DCFF), #FFE8CD)' }}>
        <button type="button" aria-label="Fechar" onClick={onFechar} className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-white text-[#444655] active:opacity-90"><IconFechar className="size-[18px]" aria-hidden /></button>
        <span className="animate-in fade-in-0 slide-in-from-top-4 grid size-12 place-items-center rounded-xl bg-white/40 text-[var(--edu-p-600)] duration-500 md:size-14"><IconMemorias className="size-6 md:size-8" aria-hidden /></span>
        <p className="animate-in fade-in-0 slide-in-from-top-4 mt-4 text-[22px] leading-7 font-bold text-[#444655] delay-150 duration-500 fill-mode-both md:mt-6">Apresentamos</p>
        <DialogPrimitive.Title className="animate-in fade-in-0 zoom-in-75 mt-2 text-[44px] leading-[52px] !font-bold !text-white delay-300 duration-700 fill-mode-both md:mt-3 md:text-[57px] md:leading-[64px]">Memórias</DialogPrimitive.Title>
        <div aria-hidden className="relative mt-4 min-h-0 w-full max-w-[640px] flex-1 overflow-hidden">
          <div className="grid grid-cols-4 gap-3 px-2 pt-2">{fotos.map((src, i) => <img key={i} src={src} alt="" className={cn('animate-in fade-in-0 zoom-in-90 aspect-square w-full rounded-2xl object-cover shadow-md duration-700 fill-mode-both', posicoes[i % posicoes.length])} style={{ animationDelay: `${400 + i * 90}ms` }} />)}</div>
        </div>
        <p className="animate-in fade-in-0 slide-in-from-bottom-4 text-base leading-6 tracking-[0.5px] text-[#15161F] delay-500 duration-500 fill-mode-both">Todos os melhores momentos<br />em um só lugar</p>
        <button type="button" onClick={onAcessar} className="animate-in fade-in-0 slide-in-from-bottom-4 mt-6 mb-[4vh] h-12 w-full max-w-[300px] rounded-full bg-white text-base leading-6 font-medium tracking-[0.15px] text-[#444655] delay-500 duration-500 fill-mode-both active:opacity-90">Acessar</button>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
