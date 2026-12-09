import type { ReactElement, ReactNode } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { MarcadorBadge } from './chips'

// Elementos flutuantes do EducaUI:
//   Fab   = Buttons → FAB_Small (Small 40, Medium 56, Large 96) e FAB_Small_Label (Extended, 56px, raio 16):
//           primária (cor principal), secundária #E6136E, terciária #C85134 ou superfície (branca com ícone na cor principal).
//   BotaoSuporte = Button_Icon da Home (Icon-Suport): círculo de 44px na cor principal, ícone de atendimento branco 33x29
//           com os pontos na cor principal e contador vermelho (Badges Large, 16px) no canto. Fica fixo sobre a tela.
//   DicaRica = Tooltips → Tooltip (EducaUI: Primary Container, raio 8, título e descrição brancos, com seta) e
//           Rich Tooltip (M3: Surface Container #EDEFF1, raio 12, subtítulo 14/20 Medium, texto e ação).

const coresFab = {
  primaria: 'bg-primary text-white',
  secundaria: 'bg-[#E6136E] text-white',
  terciaria: 'bg-[#C85134] text-white',
  superficie: 'bg-[#F8FAFC] text-primary',
} as const
const tamanhosFab = { pequeno: 'size-10 rounded-xl [&_svg]:size-6', medio: 'size-14 rounded-2xl [&_svg]:size-6', grande: 'size-24 rounded-[28px] [&_svg]:size-9' } as const

export function Fab({ icone, rotulo, onClick, hierarquia = 'primaria', tamanho = 'medio', estendido, className }: {
  icone: ReactNode
  /** Rótulo: aparece no Extended FAB e vira aria-label no FAB só de ícone. */
  rotulo: string
  onClick?: () => void
  hierarquia?: keyof typeof coresFab
  tamanho?: keyof typeof tamanhosFab
  /** Extended FAB: ícone + rótulo (56px, raio 16). */
  estendido?: boolean
  className?: string
}) {
  const sombra = 'shadow-[0_1px_3px_0_rgb(0_0_0/0.3),0_4px_8px_3px_rgb(0_0_0/0.15)] hover:shadow-[0_2px_3px_0_rgb(0_0_0/0.3),0_6px_10px_4px_rgb(0_0_0/0.15)]'
  if (estendido) return <button type="button" onClick={onClick} className={cn('inline-flex h-14 items-center gap-3 rounded-2xl pr-5 pl-4 text-sm leading-5 font-medium transition-[box-shadow,transform] active:scale-95 [&_svg]:size-6', coresFab[hierarquia], sombra, className)}>{icone}{rotulo}</button>
  return <button type="button" aria-label={rotulo} title={rotulo} onClick={onClick} className={cn('grid place-items-center transition-[box-shadow,transform] active:scale-95', coresFab[hierarquia], tamanhosFab[tamanho], sombra, className)}>{icone}</button>
}

export function BotaoSuporte({ contador, onClick, rotulo = 'Atendimento', className }: { contador?: number; onClick?: () => void; rotulo?: string; className?: string }) {
  return <button type="button" onClick={onClick} aria-label={contador ? `${rotulo}: ${contador} mensagens` : rotulo} title={rotulo} className={cn('relative grid size-11 place-items-center rounded-full bg-[var(--edu-p-600)] transition-transform active:scale-95', className)}>
    <svg width="33" height="29" viewBox="0 0 33 29" fill="none" aria-hidden>
      <path fill="#fff" d="M30.4796 10.7173C30.3605 10.1184 29.8455 9.68185 29.2226 9.64911C28.7539 8.44431 28.109 7.3138 27.3043 6.28696C27.697 5.76105 27.6554 5.0234 27.1954 4.54198C25.8388 3.12333 24.235 2.00667 22.4283 1.22306C20.5573 0.411534 18.5626 0 16.5001 0C14.4376 0 12.4434 0.411534 10.5724 1.22327C8.76564 2.00688 7.16179 3.12354 5.80519 4.54219C5.34478 5.02382 5.30343 5.76189 5.69614 6.28717C4.89165 7.31401 4.24656 8.44431 3.77779 9.64911C3.15498 9.68122 2.6395 10.1175 2.52017 10.7173C1.0106 11.2615 0 12.6776 0 14.2582C0 15.8389 1.0106 17.2548 2.52038 17.799C2.63179 18.3583 3.09327 18.782 3.66959 18.8575C4.43959 20.9828 5.76213 22.8975 7.49773 24.3978C9.24319 25.9065 11.3601 26.9543 13.6239 27.4315C13.6982 28.3167 14.4494 29 15.3655 29C16.1597 29 16.8596 28.4655 17.0576 27.7192H17.0593L17.0747 27.6487C17.1006 27.5304 17.1139 27.4091 17.1139 27.288C17.1139 27.2128 17.1088 27.1354 17.0985 27.0584V27.058L17.0874 26.9746H17.0848C16.9329 26.1713 16.2085 25.5753 15.3657 25.5753C14.6265 25.5753 13.9784 26.0213 13.7258 26.6932C12.9663 26.5293 12.2171 26.296 11.4977 25.9978C9.96755 25.3642 8.59317 24.4566 7.41225 23.2998C6.23111 22.1429 5.30429 20.7964 4.65748 19.2976C4.5765 19.1096 4.50151 18.923 4.43359 18.7413C4.83659 18.5538 5.12368 18.1792 5.19159 17.7446C5.20209 17.6798 5.20745 17.6116 5.20745 17.5417V10.9746C5.20745 10.9049 5.20209 10.8367 5.19159 10.7721C5.1481 10.4925 5.01634 10.2378 4.81024 10.0348C4.72411 9.95089 4.6277 9.87974 4.52358 9.82182C4.56664 9.71312 4.61099 9.6042 4.65748 9.49738C5.08126 8.51545 5.63101 7.5906 6.29174 6.74697C6.46014 6.81538 6.64353 6.85106 6.82693 6.85106C7.21278 6.85106 7.58536 6.69282 7.84909 6.41665C10.1143 4.04734 13.1866 2.74265 16.4999 2.74265C19.8132 2.74265 22.8859 4.04755 25.1511 6.41665C25.4144 6.69282 25.787 6.85106 26.1735 6.85106C26.3567 6.85106 26.5399 6.81517 26.708 6.74697C27.3679 7.58871 27.9179 8.51356 28.343 9.49717C28.3924 9.61217 28.4364 9.71857 28.4771 9.82119C28.3725 9.87974 28.2757 9.95089 28.1893 10.035C27.9834 10.2378 27.8517 10.4927 27.8084 10.7716C27.7979 10.8365 27.7926 10.9047 27.7926 10.9746V17.5417C27.7926 17.6116 27.7979 17.6798 27.8084 17.744C27.8765 18.1797 28.1641 18.5545 28.5673 18.7419L28.5664 18.7444L28.6517 18.7778C28.6832 18.7901 28.7153 18.8008 28.7477 18.8107C28.8764 18.8502 29.011 18.8703 29.1492 18.8703C29.1856 18.8703 29.2248 18.8686 29.2689 18.8655L29.3306 18.8609L29.3319 18.8575C29.9078 18.7818 30.3686 18.358 30.48 17.7992C31.9898 17.255 33.0004 15.8389 33.0004 14.2585C33.0004 12.678 31.9898 11.2619 30.48 10.7177L30.4796 10.7173Z" />
      <path fill="#fff" d="M16.4899 5.55957C11.1217 5.55957 6.75391 9.48309 6.75391 14.3057C6.75391 19.1282 11.1217 23.0517 16.4899 23.0517C17.4045 23.0517 18.3109 22.9374 19.1853 22.7116L20.724 24.7216L20.7917 24.5843C20.8015 24.5652 21.7616 22.6314 23.0396 20.7771C25.065 19.1217 26.226 16.7637 26.226 14.3057C26.226 9.48309 21.8586 5.55957 16.4901 5.55957H16.4899Z" />
      <g fill="var(--edu-p-600, var(--edu-p-600))"><circle cx="11.7" cy="14.31" r="1.57" /><circle cx="16.5" cy="14.31" r="1.57" /><circle cx="21.3" cy="14.31" r="1.57" /></g>
    </svg>
    {contador !== undefined && contador > 0 && <span aria-hidden className="absolute -top-0.5 left-[30px] [&>span]:text-[11px] [&>span]:font-medium"><MarcadorBadge valor={contador} hierarquia="alerta" tamanho="sm" /></span>}
  </button>
}
export function DicaRica({ children, titulo, descricao, acao, estilo = 'destaque', lado = 'bottom', alinhar = 'center' }: {
  /** Elemento que abre a dica ao clicar ou tocar (ex.: um botão de ícone de informação). */
  children: ReactElement
  titulo?: string
  descricao: ReactNode
  acao?: ReactNode
  /** destaque: azul do EducaUI (Primary Container); superficie: Rich Tooltip do M3. */
  estilo?: 'destaque' | 'superficie'
  lado?: 'top' | 'bottom' | 'left' | 'right'
  /** Alinhamento da dica em relação ao botão (Figma: Arrow Position = direita → 'end'). */
  alinhar?: 'start' | 'center' | 'end'
}) {
  const destaque = estilo === 'destaque'
  // Seta (losango de 8px) na borda voltada para o botão; alinhada ao centro de um botão de 30px nas pontas.
  const seta = destaque && (lado === 'top' || lado === 'bottom') ? cn('absolute size-2 rotate-45 bg-[var(--edu-p-700)]', lado === 'bottom' ? '-top-1' : '-bottom-1', alinhar === 'end' ? 'right-[11px]' : alinhar === 'start' ? 'left-[11px]' : 'left-1/2 -translate-x-1/2') : null
  return <Popover>
    <PopoverTrigger render={children} />
    <PopoverContent side={lado} align={alinhar} sideOffset={8} className={cn('relative w-80 max-w-[calc(100vw-32px)] gap-1 border-0 p-3 ring-0', destaque ? 'rounded-lg bg-[var(--edu-p-700)] text-white shadow-[0_1px_3px_1px_rgb(0_0_0/0.15)]' : 'rounded-xl bg-[#EDEFF1] px-4 pt-3 pb-2 text-[#444655] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_2px_6px_2px_rgb(0_0_0/0.15)]')}>
      {seta && <span aria-hidden className={seta} />}
      {titulo && <p className={cn('text-sm leading-5', destaque ? 'font-normal' : 'font-medium')}>{titulo}</p>}
      <div className="text-sm leading-5">{descricao}</div>
      {acao && <div className="-ml-2 pt-2">{acao}</div>}
    </PopoverContent>
  </Popover>
}
