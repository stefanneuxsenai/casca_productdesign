import { Play } from '@/components/icons'
import { cn } from '@/lib/utils'
// GrupoImagens (Figma Group_Image): miniaturas de mídia de uma publicação, 124px de altura, raio 8 e borda Outline Variant.
//   1 imagem: largura total · 2: lado a lado · 3: uma de 191px e duas empilhadas · mais de 3: igual a 3, com "+N" sobre a última.
//   video: uma imagem com botão de play (59px, preto 30%).
// Sem `src`, a miniatura mostra um fundo cinza (mock).
export type ImagemGrupo = { src?: string; alt?: string }
function Miniatura({ imagem, className, children }: { imagem?: ImagemGrupo; className?: string; children?: React.ReactNode }) {
  return <div className={cn('relative overflow-hidden rounded-lg border border-[#E1E7F8] bg-[#E1E3E5]', className)}>
    {imagem?.src && <img src={imagem.src} alt={imagem.alt ?? ''} className="size-full object-cover" />}
    {children}
  </div>
}
export function GrupoImagens({ imagens, video, className }: { imagens: ImagemGrupo[]; video?: boolean; className?: string }) {
  const total = imagens.length
  if (total === 0) return null
  if (video || total === 1) {
    return <div className={cn('w-[285px]', className)}>
      <Miniatura imagem={imagens[0]} className="h-[124px]">
        {video && <span aria-label="Reproduzir vídeo" role="img" className="absolute left-1/2 top-1/2 grid size-[59px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-white"><Play className="size-8" fill="currentColor" /></span>}
      </Miniatura>
    </div>
  }
  if (total === 2) {
    return <div className={cn('flex w-[285px] gap-2', className)}>{imagens.map((im, i) => <Miniatura key={i} imagem={im} className="h-[124px] flex-1" />)}</div>
  }
  const extras = total - 3
  return <div className={cn('flex h-[124px] w-[285px] gap-2', className)}>
    <Miniatura imagem={imagens[0]} className="h-full w-[191px] shrink-0" />
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <Miniatura imagem={imagens[1]} className="min-h-0 flex-1" />
      <Miniatura imagem={imagens[2]} className="min-h-0 flex-1">
        {extras > 0 && <span className="absolute inset-0 grid place-items-center bg-black/50 text-base text-white">+{extras}</span>}
      </Miniatura>
    </div>
  </div>
}
