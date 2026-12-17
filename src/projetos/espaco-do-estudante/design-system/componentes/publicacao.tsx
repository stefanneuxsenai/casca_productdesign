import type { ReactNode } from 'react'
import IconComentario from '~icons/material-symbols/chat-bubble-outline'
import IconDetalhes from '~icons/material-symbols/visibility-outline'
import IconCompartilhar from '~icons/material-symbols/share-outline'
import IconCurtida from '~icons/material-symbols/favorite-outline'
import IconCurtidaCheia from '~icons/material-symbols/favorite'
import IconPolegar from '~icons/material-symbols/thumb-up-outline'
import IconFixado from '~icons/material-symbols/keep'
import IconIA from '~icons/material-symbols/auto-awesome'
import IconMais from '~icons/material-symbols/more-horiz'
import { cn } from '@/lib/utils'
import { BotaoIcone } from './acoes'

// Publicações do app de agenda digital (Figma Cards, grupo Publi): botões de reação, informação e rótulos do post. Texto em 12/16 `#757687`
// nas contagens e 14/20 nos botões de texto; ícones de 20px.

const reacoes = {
  comentario: { Icone: IconComentario, rotulo: 'Comentários' },
  detalhes: { Icone: IconDetalhes, rotulo: 'Visualizações' },
  compartilhar: { Icone: IconCompartilhar, rotulo: 'Compartilhar' },
  curtida: { Icone: IconCurtida, rotulo: 'Curtidas' },
  polegar: { Icone: IconPolegar, rotulo: 'Útil' },
} as const
export type TipoReacaoPost = keyof typeof reacoes

/** Button_Publi_React_Post: ícone de 20px e contagem 12/16 (comentário, detalhes, compartilhar, curtida e polegar). `ativo` marca o estado interagido (cor principal; curtida cheia): derivado, o Figma só traz o estado Default na leitura. */
export function BotaoReacaoPost({ tipo, contagem, ativo, onClick }: { tipo: TipoReacaoPost; contagem?: number | string; ativo?: boolean; onClick?: () => void }) {
  const { Icone, rotulo } = reacoes[tipo]
  const Glifo = tipo === 'curtida' && ativo ? IconCurtidaCheia : Icone
  return <button type="button" aria-label={contagem === undefined ? rotulo : `${rotulo}: ${contagem}`} aria-pressed={ativo} onClick={onClick}
    className={cn('inline-flex h-7 items-center gap-0.5 py-1 text-xs leading-4 active:opacity-70', ativo ? 'text-primary' : 'text-[#757687]')}><Glifo className="size-5" aria-hidden />{contagem !== undefined && <span>{contagem}</span>}</button>
}

/** Group_Buttons_Interaction_Publi: linha de reações (espaço de 16px) com o menu "mais" no fim. */
export function GrupoInteracaoPost({ children, onMais, menu, espalhado }: { children: ReactNode; onMais?: () => void; /** Menu aberto a partir do botão "mais" (ex.: MenuSuspenso absoluto). */ menu?: ReactNode; /** Desktop (Figma): as reações se distribuem por toda a largura, com o "mais" no extremo direito. */ espalhado?: boolean }) {
  return <div className={cn('flex items-center', espalhado ? 'justify-between pr-1' : 'gap-4')}>{children}<span className={cn('relative', !espalhado && 'ml-auto')}><BotaoIcone rotulo="Mais opções" tamanho="pequeno" estilo="padrao" onClick={onMais} icone={<IconMais aria-hidden />} />{menu}</span></div>
}

/** Button_Info_Day_Time_Text: chip clicável de 28px (`#F8FAFC`, raio 4, texto 14 `#1932D4`) com dia, horário ou texto. */
export function BotaoInfoPost({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="inline-flex h-7 items-center rounded bg-[#F8FAFC] px-2 py-1 text-sm leading-5 text-[var(--edu-p-600)] active:bg-[#E1E7F8]">{children}</button>
}

/** Button_Alternate_Title_Post (Tittle_Link_Buttom): botão de texto de 36px com ícone, para alternar agendamento e privacidade. `ativo` destaca em cor principal. */
export function BotaoTituloPost({ rotulo, icone, ativo, onClick }: { rotulo: string; icone?: ReactNode; ativo?: boolean; onClick?: () => void }) {
  return <button type="button" onClick={onClick} aria-pressed={ativo} className={cn('inline-flex h-9 items-center gap-2 py-2 text-sm leading-5 font-medium [&>svg]:size-5', ativo ? 'text-primary' : 'text-[#444655]')}>{icone}{rotulo}</button>
}

/** Button_Special_AI: "Gerar texto" com faísca rosa `#F86EAB` e texto em gradiente (rosa para azul: gradiente derivado, o Figma usa imagem). */
export function BotaoGerarTexto({ onClick, rotulo = 'Gerar texto' }: { onClick?: () => void; rotulo?: string }) {
  return <button type="button" onClick={onClick} className="inline-flex h-5 items-center gap-1 text-sm leading-5 active:opacity-70"><IconIA className="size-3 text-[#F86EAB]" aria-hidden /><span className="bg-gradient-to-r from-[#F86EAB] to-[var(--edu-p-600)] bg-clip-text text-transparent">{rotulo}</span></button>
}

/** Badge_fixed: selo "fixado" com o ícone de alfinete, 12/16 `#444655`. */
export function SeloFixado({ rotulo = 'fixado' }: { rotulo?: string }) {
  return <span className="inline-flex h-4 items-center gap-1 text-xs leading-4 text-[#444655]"><IconFixado className="size-4" aria-hidden />{rotulo}</span>
}
