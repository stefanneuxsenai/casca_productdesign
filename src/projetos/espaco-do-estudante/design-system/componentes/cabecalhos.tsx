import { BotaoIcone } from './acoes'
import type { ReactNode } from 'react'
import { ArrowLeft, ChevronLeft, X } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Cabeçalhos do EducaUI (Figma "EducaUI - Design System"):
//   CabecalhoApp   = Nav/Top bars → Top_App_Bar (Container Default/Tertiary/Primary/Secundary, Elevation flat/on-scroll/Gradient)
//                    + Header_Types (Voltar/Cancelar à esquerda, título 16/24 Bold, ações à direita; Cor Default/Inversa)
//   CabecalhoFolha = Modais → Header_ModalSheet (Type Close/Back/Double; título 16/24 Medium, linha inferior Outline Variant)
// A cor principal acompanha o tema do perfil (var(--primary) / --edu-p-*).

type AcaoTexto = { rotulo: string; onClick?: () => void; destaque?: boolean }

/** Botão de texto do cabeçalho ("Voltar", "Cancelar", "Salvar"): rótulo 14/20 Medium na cor principal (ou branco na cor inversa). */
export function BotaoCabecalho({ rotulo, onClick, destaque, voltar, inversa }: AcaoTexto & { voltar?: boolean; inversa?: boolean }) {
  if (destaque) return <Button type="button" size="sm" onClick={onClick}>{rotulo}</Button>
  return <button type="button" onClick={onClick} className={cn('inline-flex h-8 shrink-0 items-center gap-0.5 rounded-full px-2 text-sm font-medium transition-colors active:scale-95', inversa ? 'text-white hover:bg-white/10' : 'text-primary hover:bg-[var(--edu-p-100,#E1E7F8)]')}>
    {voltar && <ChevronLeft className="size-[18px]" aria-hidden />}{rotulo}
  </button>
}

/** Botão de ícone do cabeçalho (Button_Icon 40px, ícone 24px na cor principal). */
export function IconeCabecalho({ rotulo, children, onClick, inversa }: { rotulo: string; children: ReactNode; onClick?: () => void; inversa?: boolean }) {
  return <button type="button" aria-label={rotulo} title={rotulo} onClick={onClick} className={cn('grid size-10 shrink-0 place-items-center rounded-full transition-colors active:scale-95 [&_svg]:size-6', inversa ? 'text-white hover:bg-white/10' : 'text-primary hover:bg-[var(--edu-p-100,#E1E7F8)]')}>{children}</button>
}

const tamanhos = {
  // Top_App_Bar Container: Default (só a linha do cabeçalho), Tertiary, Primary e Secundary (título grande abaixo)
  padrao: null,
  pequeno: 'pt-1 pb-3 text-[22px] leading-7',
  medio: 'pt-2 pb-4 text-[28px] leading-9',
  grande: 'pt-10 pb-4 text-[32px] leading-10',
} as const

export type CabecalhoAppProps = {
  /** Título do cabeçalho ({headline}, 16/24 Bold). */
  titulo?: string
  /** Linha de apoio abaixo do título ({subheadline}, 12/16). */
  subtitulo?: string
  /** Título grande abaixo da linha do cabeçalho ({title} do Top_App_Bar). */
  tituloGrande?: string
  /** Tamanho do título grande: pequeno (Tertiary), medio (Primary), grande (Secundary). */
  tamanho?: keyof typeof tamanhos
  /** Lado esquerdo: "Voltar", "Cancelar" ou um nó próprio (ex.: IconeCabecalho). */
  inicio?: 'voltar' | 'cancelar' | ReactNode
  onInicio?: () => void
  /** Lado direito: ações (IconeCabecalho, BotaoCabecalho). */
  acoes?: ReactNode
  /** Título centralizado (padrão quando há início) ou à esquerda. */
  alinhamento?: 'centro' | 'esquerda'
  /** inversa: texto branco, para fundo colorido ou com imagem. */
  cor?: 'padrao' | 'inversa'
  /** flat (sem fundo), rolagem (fundo branco e sombra, on-scroll) ou gradiente (sobre imagem). */
  elevacao?: 'flat' | 'rolagem' | 'gradiente'
  className?: string
}

/** Cabeçalho de tela do app (Top_App_Bar + Header_Types). Use no topo das telas mobile e nas folhas de tela cheia. */
export function CabecalhoApp({ titulo, subtitulo, tituloGrande, tamanho = 'padrao', inicio, onInicio, acoes, alinhamento, cor = 'padrao', elevacao = 'flat', className }: CabecalhoAppProps) {
  const inversa = cor === 'inversa' || elevacao === 'gradiente'
  const esquerda = inicio === 'voltar' ? <BotaoCabecalho rotulo="Voltar" voltar inversa={inversa} onClick={onInicio} />
    : inicio === 'cancelar' ? <BotaoCabecalho rotulo="Cancelar" inversa={inversa} onClick={onInicio} />
    : inicio
  const centro = (alinhamento ?? (esquerda ? 'centro' : 'esquerda')) === 'centro'
  const grande = tamanhos[tamanho]
  return <header data-cabecalho-app className={cn('w-full', elevacao === 'rolagem' && 'bg-white shadow-[0_1px_3px_1px_rgb(0_0_0/0.15),0_1px_2px_0_rgb(0_0_0/0.3)]', elevacao === 'gradiente' && 'bg-gradient-to-b from-black/50 to-transparent', inversa ? 'text-white' : 'text-[#15161F]', className)}>
    <div className="relative flex min-h-10 items-center gap-1.5 px-4 py-1">
      {esquerda && <div className="flex shrink-0 items-center">{esquerda}</div>}
      {(titulo || subtitulo) && <div className={cn('min-w-0', centro ? 'pointer-events-none absolute inset-x-24 text-center' : 'flex-1')}>
        {titulo && <h1 className={cn('truncate text-base leading-6 font-bold', inversa ? '!text-white' : '!text-[#15161F]')}>{titulo}</h1>}
        {subtitulo && <p className={cn('truncate text-xs leading-4', inversa ? 'text-white/80' : 'text-[#8B8B97]')}>{subtitulo}</p>}
      </div>}
      {acoes && <div className="ml-auto flex shrink-0 items-center gap-1">{acoes}</div>}
    </div>
    {grande && tituloGrande && <p className={cn('px-4 font-normal', grande, inversa ? 'text-white' : 'text-[#15161F]')}>{tituloGrande}</p>}
  </header>
}

/** Cabeçalho de página no desktop (Header_Types "Desktop"): botão circular de voltar e título 20/28 Bold. */
export function CabecalhoDesktop({ titulo, onVoltar, acoes, className }: { titulo: string; onVoltar?: () => void; acoes?: ReactNode; className?: string }) {
  return <header className={cn('flex min-h-10 items-center gap-3', className)}>
    {onVoltar && <BotaoIcone rotulo="Voltar" tamanho="pequeno" onClick={onVoltar} icone={<ArrowLeft aria-hidden />} />}
    <h1 className="min-w-0 flex-1 truncate text-xl leading-7 font-bold !text-[#15161F]">{titulo}</h1>
    {acoes && <div className="flex shrink-0 items-center gap-2">{acoes}</div>}
  </header>
}

export type CabecalhoFolhaProps = {
  titulo?: string
  /** fechar: título à esquerda + X (Close); voltar: seta + título (Back); duplo: Voltar, título central e X (Double). */
  tipo?: 'fechar' | 'voltar' | 'duplo'
  onFechar?: () => void
  onVoltar?: () => void
  className?: string
}

/** Cabeçalho de folha e modal (Header_ModalSheet). No modo Mobile a alça de arraste é desenhada pela casca. */
export function CabecalhoFolha({ titulo, tipo = 'fechar', onFechar, onVoltar, className }: CabecalhoFolhaProps) {
  const fechar = onFechar && <button type="button" aria-label="Fechar" title="Fechar" onClick={onFechar} className="grid size-[30px] shrink-0 place-items-center rounded-full bg-[#F2F4F6] text-[#444655] transition-colors hover:bg-[#E1E3E5] active:scale-95 [&_svg]:size-[18px]"><X aria-hidden /></button>
  return <div data-cabecalho-folha className={cn('relative flex min-h-12 items-center gap-2.5 border-b border-[#E1E7F8] px-4 py-3', className)}>
    {tipo === 'voltar' && onVoltar && <BotaoIcone rotulo="Voltar" tamanho="pequeno" onClick={onVoltar} icone={<ChevronLeft aria-hidden />} />}
    {tipo === 'duplo' && <div className="shrink-0">{onVoltar && <BotaoCabecalho rotulo="Voltar" voltar onClick={onVoltar} />}</div>}
    {titulo && <h2 className={cn('min-w-0 truncate text-base leading-6 font-medium !text-[#15161F]', tipo === 'duplo' ? 'pointer-events-none absolute inset-x-24 text-center' : 'flex-1')}>{titulo}</h2>}
    {tipo !== 'voltar' && <div className="ml-auto shrink-0">{fechar}</div>}
  </div>
}
