import type { ReactNode } from 'react'
import type { LucideIcon } from '@/components/icons'
import { ArrowLeft } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { modoMobile } from '@/hooks/use-mobile'
import { PreviewDeviceFrame } from './preview-device-frame'
import { BarraAcessoComo } from './barra-acesso-como'
import { useArrastarHorizontal } from '@/hooks/use-arrastar-horizontal'

export type AbaMobile = { id: string; rotulo: string; icone: LucideIcon }

// Padrão de tela de app mobile. No modo Desktop da casca aparece dentro da moldura de celular (PreviewDeviceFrame);
// no modo Mobile ocupa a tela do aparelho (360 x 800). Estrutura de cima para baixo, como num celular:
//  1. Barra de status do sistema: é da casca (MobileDevice), não desta tela. Fixa, 44px (--safe-top), fundo sólido
//     na cor do topo desta tela e contraste automático.
//  2. Cabeçalho opcional da tela (é do projeto, rola com o conteúdo), logo abaixo da barra de status. À esquerda o Voltar
//     (44x44) nas telas internas ou `inicio` (saudação/avatar) na inicial; título curto com truncamento; à direita
//     `acoes` (notificações, busca, menu). A área rolável começa abaixo da barra de status (--safe-top).
//  3. Conteúdo: rola por baixo da barra de status.
//  4. Barra de abas inferior opcional, acima do indicador de início (--safe-bottom).
// Medidas: tela de 360px, margem do corpo de 16px, cabeçalho de 56px, barra de abas de 56px (Figma EducaUI).
export function TelaMobile({
  titulo,
  onVoltar,
  inicio,
  acoes,
  alinhamentoTitulo = 'esquerda',
  barraSuperior = true,
  classeTopo = 'border-b border-outline-variant bg-background text-foreground',
  semMargem,
  abas,
  abaAtiva,
  onAba,
  flutuante,
  rodape,
  alturaClassName = 'h-[640px]',
  conteudoClassName,
  children,
  className,
}: {
  titulo?: string
  onVoltar?: () => void // telas internas: mostra o botão Voltar à esquerda
  inicio?: ReactNode // tela inicial: saudação/avatar à esquerda (no lugar do Voltar)
  acoes?: ReactNode // ícones de ação rápida à direita (use botões de 44x44)
  alinhamentoTitulo?: 'esquerda' | 'centro' // esquerda = Material Design; centro = iOS
  barraSuperior?: boolean // false: sem cabeçalho do app (só a faixa da barra de status, com o fundo de classeTopo)
  classeTopo?: string // fundo e cor do cabeçalho (ex.: 'bg-primary text-primary-foreground'); também preenche a área segura
  semMargem?: boolean
  abas?: AbaMobile[]
  abaAtiva?: string
  onAba?: (id: string) => void
  flutuante?: ReactNode
  rodape?: ReactNode // barra inferior própria do projeto (no lugar de `abas`), acima do indicador de início
  alturaClassName?: string
  conteudoClassName?: string
  children: ReactNode
  className?: string
}) {
  const arrastar = useArrastarHorizontal()
  const esquerda = onVoltar
    ? <Button type="button" variant="ghost" className="size-11 shrink-0 rounded-full p-0 text-current hover:bg-current/10" aria-label="Voltar" onClick={onVoltar}><ArrowLeft className="size-6" /></Button>
    : inicio ? <div className="flex min-w-0 shrink items-center gap-3 pl-3">{inicio}</div> : null

  const tela = (
    <div className={cn('relative flex flex-col bg-background pt-[var(--safe-top,0px)] text-foreground', modoMobile ? 'h-dvh' : alturaClassName)} data-component="tela-mobile" onPointerDown={arrastar}>
      {/* Área rolável, abaixo da barra de status (a única parte fixa); o cabeçalho do app rola junto com o conteúdo */}
      <BarraAcessoComo />
      <div className={cn('min-h-0 flex-1 overflow-y-auto overscroll-contain', conteudoClassName)}>
        {barraSuperior && (
          <header data-mobile-app-header className={cn('relative flex h-14 shrink-0 items-center gap-1 pr-1', !esquerda && 'pl-4', esquerda && onVoltar && 'pl-1', classeTopo)}>
            {esquerda}
            {titulo
              ? <h2 className={cn('min-w-0 truncate text-title-lg', alinhamentoTitulo === 'centro' ? 'pointer-events-none absolute inset-x-16 bottom-0 flex h-14 items-center justify-center' : 'flex-1 pl-1')}>{titulo}</h2>
              : <span className="flex-1" />}
            {acoes && <div className="flex shrink-0 items-center">{acoes}</div>}
          </header>
        )}
        <div className={cn(!semMargem && 'p-4')}>{children}</div>
      </div>
      {flutuante && <div className={cn('absolute right-3 z-10', (rodape || (abas && abas.length > 0)) ? 'bottom-[calc(4.5rem+var(--safe-bottom,0px))]' : 'bottom-[calc(1rem+var(--safe-bottom,0px))]')}>{flutuante}</div>}
      {rodape && <div className="shrink-0 bg-white pb-[var(--safe-bottom,0px)]">{rodape}</div>}
      {!rodape && abas && abas.length > 0 && (
        <nav aria-label="Navegação principal" className="flex h-[calc(3.5rem+var(--safe-bottom,0px))] shrink-0 border-t border-outline-variant bg-background/70 pb-[var(--safe-bottom,0px)] backdrop-blur-[25px]">
          {abas.map(({ id, rotulo, icone: Icone }) => {
            const ativa = id === abaAtiva
            return (
              <button
                key={id}
                type="button"
                aria-current={ativa ? 'page' : undefined}
                onClick={() => onAba?.(id)}
                className={cn('flex min-h-11 flex-1 flex-col items-center justify-center gap-1 text-label-sm', ativa ? 'font-semibold text-primary' : 'text-muted-foreground')}
              >
                <Icone className="size-6" />
                {rotulo}
              </button>
            )
          })}
        </nav>
      )}
    </div>
  )
  return modoMobile
    ? <div className={className}>{tela}</div>
    : <PreviewDeviceFrame device="mobile" className={className}>{tela}</PreviewDeviceFrame>
}
