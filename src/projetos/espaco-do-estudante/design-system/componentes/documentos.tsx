import { useRef, useState } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import IconBaixar from '~icons/material-symbols/download-rounded'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import { cn } from '@/lib/utils'
import { IconeEduca } from '../icones/icone-educa'
import iconePasta from '../ilustracoes/img/documentos/pasta.svg'
import { FabFechar } from './acoes'

// Componentes da área Documentos (Figma ↳ Estudante › Documentos, nó 96862:7262; componente Card_File_Folder 96862:3158):
//   CartaoPasta   = Type=Vertical Folder: pasta amarela 52×42 (Icon_Folder) e o título 16/24 Bold centralizado, 98px de
//                   largura, 12px entre os dois, sem fundo.
//   CartaoArquivo = Type=File Container: 56px de altura, branco, borda #E1E7F8, raio 16, padding 8, gap 12; ícone do tipo
//                   (PDF) em caixa #EDEFF1 raio 8 padding 8; título 16/24 Bold e "data • tamanho" 12/16 #8B8B97.

export function CartaoPasta({ titulo, onClick }: { titulo: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-[98px] shrink-0 flex-col items-center gap-3 rounded-lg text-center active:opacity-70">
    <img src={iconePasta} alt="" className="h-[41.9px] w-[52px]" />
    <span className="w-full text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{titulo}</span>
  </button>
}

/** `desktop` (homolog): linha de 70px, ícone de 36px no bloco e título regular. */
export function CartaoArquivo({ titulo, data, tamanho, onClick, desktop }: { titulo: string; data: string; tamanho: string; onClick?: () => void; desktop?: boolean }) {
  return <button type="button" onClick={onClick} className={cn('flex w-full items-center gap-3 border border-[#E1E7F8] bg-white p-2 text-left active:bg-[#F8FAFC]', desktop ? 'h-[70px] rounded-xl' : 'h-14 rounded-2xl')}>
    <span className="flex shrink-0 items-center justify-center rounded-lg bg-[#EDEFF1] p-2"><IconeEduca nome="arquivos-pdf-alt" tamanho={desktop ? 36 : 28.8} /></span>
    <span className="flex min-w-0 flex-1 flex-col justify-center">
      <span className={cn('truncate text-base leading-6 tracking-[0.5px] text-[#15161F]', desktop ? 'font-normal' : 'font-bold')}>{titulo}</span>
      <span className="flex gap-0.5 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]"><span>{data}</span><span>•</span><span>{tamanho}</span></span>
    </span>
  </button>
}

/** Card_Arquivo_Date_Size (Device=Mobile, Certificados 96862:3188): 160px, branco, borda #E1E7F8, raio 16, padding 8,
 *  gap 8; miniatura 94px (raio 12, borda, cover); título 12/16 e "data • tamanho" 12/16 #8B8B97. */
export function CartaoArquivoMiniatura({ titulo, data, tamanho, miniatura, onClick }: { titulo: string; data: string; tamanho: string; miniatura: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-40 shrink-0 flex-col gap-2 rounded-2xl border border-[#E1E7F8] bg-white p-2 text-left active:bg-[#F8FAFC]">
    <img src={miniatura} alt="" className="h-[94.26px] w-full rounded-xl border border-[#E1E7F8] object-cover" />
    <span className="flex flex-col text-xs leading-4 tracking-[0.4px]">
      <span className="text-[#15161F]">{titulo}</span>
      <span className="flex gap-0.5 text-[#8B8B97]"><span>{data}</span><span>•</span><span>{tamanho}</span></span>
    </span>
  </button>
}

/** Seletor do curso (Certificados): curso 16/24 Bold numa linha só (reticências), turma/matrícula 12/16 #8B8B97 e o
 *  botão com arrow_drop_down (Button_Icon Standard Small, padding 6, ícone 18). `caixa`: borda #E1E7F8, raio 8,
 *  padding 8 (lista com certificados); sem caixa no estado vazio, como no Figma. */
export function SeletorCurso({ curso, detalhe, caixa = true, onClick }: { curso: string; detalhe: string; caixa?: boolean; onClick?: () => void }) {
  return <button type="button" onClick={onClick} aria-haspopup="dialog" className={cn('flex w-full items-center gap-4 text-left', caixa && 'rounded-lg border border-[#E1E7F8] p-2', 'active:bg-[#15161F]/[0.04]')}>
    <span className="flex h-[42px] min-w-0 flex-1 flex-col justify-center gap-0.5">
      <span className="truncate text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{curso}</span>
      <span className="truncate text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{detalhe}</span>
    </span>
    <span aria-hidden className="grid size-[30px] shrink-0 place-items-center rounded-full text-[#757687]"><IconSeta className="size-[18px]" /></span>
  </button>
}

export type ArquivoVisualizado = { titulo: string; imagem: string; nomeDownload: string }
/** ModalView_Image_File_Types (96862:3022): sobreposição de tela cheia (preto 50%, sem animação, como o Overlay do
 *  protótipo). Fechar (Small FAB_Button_Close) no canto superior direito; linha do título (16/24 branco) com o botão
 *  de baixar (Button_Icon Filled Big Light: círculo branco 40, ícone download 24 na cor principal) a 64px do topo;
 *  imagem 360×544 a 130px do topo (Tipo=Default: cover; certificados: `ajuste="contain"`, FIT no Figma). Variante
 *  "Botão de ação": `acao` mostra a barra inferior de 80px com o botão branco em pílula (340×40, 14 Medium na cor
 *  principal), ex.: "Enviar por e-mail". Baixar simula o download salvando a imagem do documento. */
export function VisualizadorArquivo({ arquivo, onFechar, ajuste = 'cover', acao, aoBaixar }: { arquivo?: ArquivoVisualizado; onFechar: () => void; ajuste?: 'cover' | 'contain'; acao?: { rotulo: string; onClick?: () => void }; /** Chamado depois de iniciar o download (ex.: confirmação de sucesso). */ aoBaixar?: () => void }) {
  const [ultimo, setUltimo] = useState(arquivo)
  const caixa = useRef<HTMLDivElement>(null)
  if (arquivo && arquivo !== ultimo) setUltimo(arquivo)
  const baixar = () => {
    if (!ultimo) return
    const a = document.createElement('a')
    a.href = ultimo.imagem
    a.download = ultimo.nomeDownload
    document.body.appendChild(a)
    a.click()
    a.remove()
    aoBaixar?.()
  }
  return <DialogPrimitive.Root open={!!arquivo} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="visualizador-arquivo-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)]" />
      {/* No celular da casca, as posições do Figma contam a partir de baixo da barra de status (--safe-top). */}
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="visualizador-arquivo" className="fixed inset-x-0 top-[var(--safe-top,0px)] bottom-0 z-50 text-white outline-none">
        {ultimo && <>
          <FabFechar className="absolute top-0 right-0.5 z-10" onClick={onFechar} />
          {/* a linha começa a 64px do topo (e não com padding a partir do 0) para não cobrir o botão fechar */}
          <div className="absolute inset-x-0 top-16 flex items-center justify-end gap-2 px-4">
            <DialogPrimitive.Title className="min-w-0 flex-1 text-base leading-6 !font-normal tracking-[0.5px] !text-white">{ultimo.titulo}</DialogPrimitive.Title>
            <button type="button" onClick={baixar} aria-label={`Baixar ${ultimo.titulo}`} title="Baixar" className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[var(--edu-p-600)] active:bg-[#EDEFF1]"><IconBaixar className="size-6" aria-hidden /></button>
          </div>
          <img src={ultimo.imagem} alt={ultimo.titulo} className={cn('absolute inset-x-0 top-[130px] h-[544px] w-full', ajuste === 'contain' ? 'object-contain' : 'object-cover')} />
          {acao && <div className="absolute inset-x-0 bottom-0 flex h-20 justify-center px-2.5 pt-2">
            <button type="button" onClick={acao.onClick} className="h-10 w-full rounded-full bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)] active:bg-[#EDEFF1]">{acao.rotulo}</button>
          </div>}
        </>}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

