import { useRef, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconVoltar from '~icons/material-symbols/arrow-back-rounded'
// Sheets do EducaUI (Figma Sheets).
//   SideSheet        = Side Sheet 320px: `tipo="standard"` (fundo #F8FAFC, divisória vertical à esquerda) ou `modal` (fundo #F2F4F6, raio 16, sobre o scrim).
//                      Cabeçalho com título 22/28 e fechar; com `onVoltar` o voltar entra à esquerda (padding 12/12/16/4; sem ele 12/12/16/24).
//                      `acoes` põe o rodapé com Salvar (pílula azul) e Cancelar (contorno), com linha em cima.
//   SideSheetModal   = o Side Sheet modal num Dialog ancorado à direita, com scrim `#121010` a 32%; com `largura` 432/500/570/600/692 vira a gaveta do app no Desktop.
//   BottomSheet      = Bottom sheet: #F2F4F6 com topo arredondado (28) e alça de 32x4 opcional; `modal` o ancora na base sobre o scrim (BottomSheetModal).
export function SideSheet({ tipo = 'standard', titulo, onFechar, onVoltar, acoes, children, className }: {
  tipo?: 'standard' | 'modal'; titulo: string; onFechar?: () => void; onVoltar?: () => void; acoes?: { salvar?: string; cancelar?: string; onSalvar?: () => void; onCancelar?: () => void }; children?: ReactNode; className?: string
}) {
  return <aside className={cn('flex h-[700px] w-[320px] max-w-full flex-col', tipo === 'modal' ? 'rounded-2xl bg-[#F2F4F6]' : 'border-l border-[#E1E7F8] bg-[#F8FAFC]', className)}>
    <div className={cn('flex items-center gap-2 pt-3 pr-3 pb-4', onVoltar ? 'pl-1' : 'pl-6')}>
      {onVoltar && <button type="button" aria-label="Voltar" onClick={onVoltar} className="grid size-10 place-items-center rounded-full text-[#444655] hover:bg-[#15161F]/[0.08]"><IconVoltar className="size-6" /></button>}
      <h2 className="min-w-0 flex-1 truncate text-[22px] leading-7 !font-normal !text-[#444655]">{titulo}</h2>
      {onFechar && <button type="button" aria-label="Fechar" onClick={onFechar} className="grid size-10 place-items-center rounded-full text-[#444655] hover:bg-[#15161F]/[0.08]"><IconFechar className="size-6" /></button>}
    </div>
    <div className="min-h-0 flex-1 overflow-y-auto px-6">{children}</div>
    {acoes && <div className="flex gap-2 border-t border-[#E1E7F8] px-6 py-4">
      <button type="button" onClick={acoes.onSalvar} className="h-10 rounded-full bg-[var(--edu-p-600)] px-6 text-sm leading-5 font-medium text-white">{acoes.salvar ?? 'Salvar'}</button>
      <button type="button" onClick={acoes.onCancelar ?? onFechar} className="h-10 rounded-full border border-[#757687] px-6 text-sm leading-5 font-medium text-[var(--edu-p-600)]">{acoes.cancelar ?? 'Cancelar'}</button>
    </div>}
  </aside>
}
/** Larguras de gaveta: 320 = Side Sheet do Figma; as demais são as gavetas (endDrawer) do app real no Desktop:
 *  432 Notificações e Identificação, 500 cancelar requerimento e subtelas de dependentes, 570 pesquisas e PPE,
 *  600 visualizador de documento e termo da carteira, 692 Central de ajuda e comentários da agenda. */
export type LarguraGaveta = 320 | 432 | 500 | 570 | 600 | 692
const larguraGaveta: Record<LarguraGaveta, string> = { 320: 'w-[320px]', 432: 'w-[432px]', 500: 'w-[500px]', 570: 'w-[570px]', 600: 'w-[600px]', 692: 'w-[692px]' }
/** Side Sheet modal à direita.
 *  `largura` 320 (padrão) = Side Sheet do Figma, solto 12px das bordas, raio 16, scrim #121010 32%.
 *  Outras larguras = gaveta do app no Desktop: altura toda, colada à direita, fundo branco, scrim preto 50%.
 *  `fecharFora={false}`: clicar fora não fecha (Novo requerimento e Rematrícula no app); Esc e o X continuam fechando.
 *  `semCabecalho`: o conteúdo desenha o próprio cabeçalho (ex.: Central de ajuda, Identificação).
 *  `semEntrada`: abre já no lugar, sem deslizar nem escurecer aos poucos (troca de etapa de um fluxo que já estava na gaveta). */
export function SideSheetModal({ aberto, onFechar, largura = 320, fecharFora = true, semCabecalho, semEntrada, abaixoDaBarra, ...props }: {
  aberto: boolean; onFechar: () => void; titulo: string; largura?: LarguraGaveta; fecharFora?: boolean; semCabecalho?: boolean; semEntrada?: boolean; /** A gaveta começa abaixo da barra do topo (67px) e a barra continua visível, como no Novo requerimento do homolog. */ abaixoDaBarra?: boolean
  onVoltar?: () => void; acoes?: { salvar?: string; cancelar?: string; onSalvar?: () => void; onCancelar?: () => void }; children?: ReactNode
}) {
  const gaveta = largura !== 320
  // Foco inicial no próprio painel: sem isso o Base UI foca o primeiro botão (Voltar) e mostra o anel de foco ao abrir.
  const painel = useRef<HTMLDivElement>(null)
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()} disablePointerDismissal={!fecharFora}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="side-sheet-overlay" className={cn('fixed inset-0 z-50 duration-200 data-closed:animate-out data-closed:fade-out-0', !semEntrada && 'data-open:animate-in data-open:fade-in-0', gaveta ? 'bg-[rgba(0,0,0,0.5)]' : 'bg-[#121010]/[0.32]', abaixoDaBarra && 'top-[67px]')} />
      <DialogPrimitive.Popup ref={painel} tabIndex={-1} initialFocus={painel} className={cn('fixed z-50 max-w-full outline-none duration-300 data-closed:animate-out data-closed:slide-out-to-right', !semEntrada && 'data-open:animate-in data-open:slide-in-from-right', gaveta ? (abaixoDaBarra ? 'top-[67px] bottom-0 right-0' : 'inset-y-0 right-0') : 'top-3 right-3 bottom-3')}>
        <DialogPrimitive.Title className="sr-only">{props.titulo}</DialogPrimitive.Title>
        {semCabecalho
          ? <div className={cn('flex h-full max-w-full flex-col overflow-y-auto bg-white', larguraGaveta[largura], !gaveta && 'rounded-2xl')}>{props.children}</div>
          : <SideSheet tipo="modal" onFechar={onFechar} className={cn('h-full', larguraGaveta[largura], gaveta && 'rounded-none bg-white')} {...props} />}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
export function BottomSheet({ alca = true, sombra, children, className }: { alca?: boolean; sombra?: boolean; children?: ReactNode; className?: string }) {
  return <section className={cn('w-[400px] max-w-full rounded-t-[28px] bg-[#F2F4F6] pb-6', sombra && 'shadow-[0_-2px_8px_rgba(0,0,0,0.2)]', className)}>
    {alca && <div className="flex justify-center pt-3 pb-3" aria-hidden><span className="h-1 w-8 rounded-full bg-[#7B7D8E]" /></div>}
    {children}
  </section>
}
export function BottomSheetModal({ aberto, onFechar, titulo, children }: { aberto: boolean; onFechar: () => void; titulo: string; children?: ReactNode }) {
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-[#121010]/[0.32] duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup className="fixed inset-x-0 bottom-0 z-50 mx-auto w-[400px] max-w-full outline-none duration-300 data-open:animate-in data-open:slide-in-from-bottom data-closed:animate-out data-closed:slide-out-to-bottom">
        <DialogPrimitive.Title className="sr-only">{titulo}</DialogPrimitive.Title>
        <BottomSheet className="w-full">{children}</BottomSheet>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
