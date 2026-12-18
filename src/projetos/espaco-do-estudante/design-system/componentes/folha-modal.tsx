import { useRef, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import { FabFechar } from './acoes'
import IconVoltar from '~icons/material-symbols/arrow-back-rounded'
import { useGavetaFolhas, useModoDesktop } from './modo-desktop'
// Folha modal do app (Figma "Modal sheet - …" do Espaço do Estudante, com Header_ModalSheet Device=Mobile):
// folha branca que sobe da base (Move in, 300ms, Ease in) sobre scrim preto 50%, cantos de cima com raio 28; fecha no
// botão, ao tocar fora ou com Esc. No topo, a alça (42x5, #444655 a 20%) e o fechar (Button_Icon Tonal 30px, a 10px da
// direita e 11px do topo).
//   titulo   → Header_ModalSheet Type=Double: barra de 52px com o título 16/24 Bold centralizado (ex.: "Aviso").
//   sem titulo → alça e fechar ficam por cima do conteúdo (ex.: foto no topo da folha).
//   rotulo   → nome acessível quando não há título visível.
//   rodape   → barra fixa embaixo (ex.: botão "Saiba mais").
// Usa o Dialog do Base UI direto (data-slot próprio): o estilo de folha da casca (#EAEFF3, padding) não se aplica.
// Numa página Desktop (useModoDesktop) vira o diálogo do app na web (showSenaiModal com WoltDialogType): 500px centralizado,
// raio 28, título 16 Bold à esquerda, sem alça e sempre com o fechar.
export function FolhaModal({ aberto, onFechar, titulo, rotulo, divisoria, semFechar, voltarCirculo, fecharX, rodapeJunto, rodape, children, className }: {
  aberto: boolean
  onFechar: () => void
  titulo?: string
  rotulo?: string
  /** Linha Outline Variant embaixo da barra do título (ex.: folha Período). */
  divisoria?: boolean
  /** Sem o botão de fechar (Header_ModalSheet só com a alça, 26px): fecha tocando fora ou com Esc. */
  semFechar?: boolean
  /** Na gaveta do desktop: botão de voltar circular com borda (Novo requerimento no homolog). */
  voltarCirculo?: boolean
  /** Na gaveta do desktop: título à esquerda e X redondo à direita, sem seta de voltar (Figma Meus dependentes › Detalhes). */
  fecharX?: boolean
  /** Na gaveta: o rodapé acompanha o fim do conteúdo, em vez de ficar na base (botões do Detalhes). */
  rodapeJunto?: boolean
  rodape?: ReactNode
  children: ReactNode
  className?: string
}) {
  const folha = useRef<HTMLDivElement>(null)
  const desktop = useModoDesktop()
  const gaveta = useGavetaFolhas()
  // Dentro de uma gaveta com navegação própria (app: Navigator.push no endDrawer): painel empilhado que cobre a gaveta,
  // com Voltar e o título; entra pela direita
  if (desktop && gaveta) return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal container={gaveta}>
      <DialogPrimitive.Popup ref={folha} tabIndex={-1} initialFocus={folha} data-slot="folha-modal"
        className="absolute inset-0 z-30 flex flex-col bg-white text-[#15161F] outline-none duration-300 data-open:animate-in data-open:slide-in-from-right data-closed:animate-out data-closed:slide-out-to-right">
        {fecharX ? <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[#E1E7F8] pr-4 pl-6">
          <DialogPrimitive.Title className="min-w-0 flex-1 truncate text-base leading-6 !font-medium !text-[#15161F]">{titulo ?? rotulo}</DialogPrimitive.Title>
          <FabFechar onClick={onFechar} />
        </div> : <div className={cn('flex h-14 shrink-0 items-center gap-1 px-2', divisoria && 'border-b border-[#E1E7F8]')}>
          <button type="button" aria-label="Voltar" onClick={onFechar} className={cn("grid place-items-center rounded-full text-[#444655] hover:bg-[#15161F]/[0.08]", voltarCirculo ? "size-9 border border-[#E1E7F8] text-[var(--edu-p-600)]" : "size-10")}><IconVoltar className="size-6" aria-hidden /></button>
          <DialogPrimitive.Title className="min-w-0 flex-1 truncate text-base leading-6 !font-bold tracking-[0.2px] !text-[#15161F]">{titulo ?? rotulo}</DialogPrimitive.Title>
        </div>}
        <div className={rodapeJunto ? 'shrink-0' : 'min-h-0 flex-1 overflow-y-auto overscroll-contain'}>{children}</div>
        {rodape && <div className="shrink-0">{rodape}</div>}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
  if (desktop) return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="folha-modal-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={folha} tabIndex={-1} initialFocus={folha} data-slot="folha-modal"
        className={cn('fixed top-1/2 left-1/2 z-50 flex max-h-[85vh] w-[500px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[28px] bg-white text-[#15161F] outline-none duration-200 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95', className, 'rounded-[28px]')}>
        {titulo
          ? <DialogPrimitive.Title className={cn('flex h-14 shrink-0 items-center pr-14 pl-6 text-base leading-6 !font-bold tracking-[0.2px] !text-[#15161F]', divisoria && 'border-b border-[#E1E7F8]')}>{titulo}</DialogPrimitive.Title>
          : <><DialogPrimitive.Title className="sr-only">{rotulo}</DialogPrimitive.Title>{semFechar && <span aria-hidden className="block h-12 shrink-0" />}</>}
        <FabFechar className="absolute top-[7px] right-2 z-10" onClick={onFechar} />
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {rodape && <div className="shrink-0">{rodape}</div>}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="folha-modal-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-300 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={folha} tabIndex={-1} initialFocus={folha} data-slot="folha-modal"
        className={cn('fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[calc(100dvh-var(--safe-top,0px)-8px)] w-full max-w-[480px] flex-col overflow-hidden rounded-t-[28px] bg-white pb-[var(--safe-bottom,0px)] text-[#15161F] outline-none duration-300 ease-in data-open:animate-in data-open:slide-in-from-bottom data-closed:animate-out data-closed:slide-out-to-bottom', className)}>
        {titulo
          ? <DialogPrimitive.Title className={cn('flex h-[52px] shrink-0 items-center justify-center px-12 pt-2 text-center text-base leading-6 !font-bold tracking-[0.2px] !text-[#15161F]', divisoria && 'border-b border-[#E1E7F8]')}>{titulo}</DialogPrimitive.Title>
          : <DialogPrimitive.Title className="sr-only">{rotulo}</DialogPrimitive.Title>}
        <span aria-hidden className="pointer-events-none absolute top-1 left-1/2 z-10 h-[5.2px] w-[42px] -translate-x-1/2 rounded-full bg-[#444655]/20" />
        {!semFechar && <FabFechar className="absolute top-[3px] right-[2px] z-10" onClick={onFechar} />}
        {semFechar && !titulo && <span aria-hidden className="block h-[26px] shrink-0" />}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {rodape && <div className="shrink-0">{rodape}</div>}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

/** Hospeda um painel pronto de `folhas-produto` (PainelFolha e as ModalSheet_*) sobre o scrim de 50%: o painel já traz alça, título e fechar. Fecha ao tocar fora ou com Esc. */
export function FolhaPainel({ aberto, onFechar, rotulo, children, largura = 500 }: { aberto: boolean; onFechar: () => void; rotulo: string; children: ReactNode; /** Largura do diálogo no desktop (570 nos modais da Agenda digital). */ largura?: 500 | 570 }) {
  // Desktop (ModoDesktop): o painel no centro, num diálogo de 500 com raio 28 (showSenaiModal do app no Desktop); a alça some
  if (useModoDesktop()) return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="folha-modal-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup data-slot="folha-modal" aria-label={rotulo} className={cn('fixed top-1/2 left-1/2 z-50 flex max-h-[85vh] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[28px] bg-white outline-none [&_[data-indicador]]:hidden [&>*]:w-full [&>*]:max-w-none', largura === 570 ? 'w-[570px]' : 'w-[500px]', 'duration-200 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95')}>
        <DialogPrimitive.Title className="sr-only">{rotulo}</DialogPrimitive.Title>
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="folha-modal-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-300 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup data-slot="folha-modal" aria-label={rotulo} className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[calc(100dvh-var(--safe-top,0px)-8px)] w-full max-w-[360px] flex-col overflow-hidden rounded-t-3xl bg-white pb-[var(--safe-bottom,0px)] outline-none [&_[data-indicador]]:hidden duration-300 ease-in data-open:animate-in data-open:slide-in-from-bottom data-closed:animate-out data-closed:slide-out-to-bottom">
        <DialogPrimitive.Title className="sr-only">{rotulo}</DialogPrimitive.Title>
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}