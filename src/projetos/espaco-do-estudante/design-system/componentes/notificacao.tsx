import type { ReactNode } from 'react'
import IconComentario from '~icons/material-symbols/chat-bubble'
import IconResposta from '~icons/material-symbols/forum'
import IconMencao from '~icons/material-symbols/mark-chat-unread'
import IconAtividade from '~icons/material-symbols/task'
import IconReporte from '~icons/material-symbols/flag'
import IconMedicamento from '~icons/material-symbols/pill'
import IconPublicacao from '~icons/material-symbols/fact-check'
import IconAnexo from '~icons/material-symbols/assignment-add'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'

// Cartão de notificação do EducaUI (Figma Cards: Card_Notification_Content e Icons_Notification). Tela de 360px, padding 16, avatar de 40px com o
// selo do tipo (20px, borda branca de 2px) no canto, título 14 Bold + data 12 `#8B8B97`, descrição 14, citação (barra `#E1E7F8` de 4px + texto
// `#8B8B97`), anexo (chip `#F8FAFC`, raio 4) e linhas de apoio (turma, ID, status). O layout vem do conteúdo informado, como nas variantes do Figma
// (Default, Medicamento, Publicação, Atividade, Saída, Geral, Específica e Destaque). `naoLida` (View=True no Figma) pinta o fundo de `#F2F4F6`,
// `selecionada` (Select=True) de `#E1E7F8` e `destaque` de `#E1EBF5` a 12%. Se View=True significa "visualizada" e não "não lida", troque só o nome da prop.
export type TipoNotificacao = 'comentario' | 'resposta' | 'mencao' | 'atividade' | 'reporte' | 'medicamento' | 'publicacao' | 'geral'
const tipos: Record<TipoNotificacao, { cor: string; Icone?: typeof IconComentario }> = {
  comentario: { cor: 'bg-[var(--edu-p-800)]', Icone: IconComentario },
  resposta: { cor: 'bg-[var(--edu-pal-blue-baby-700)]', Icone: IconResposta },
  mencao: { cor: 'bg-[#BB6401]', Icone: IconMencao },
  atividade: { cor: 'bg-[#27862C]', Icone: IconAtividade },
  reporte: { cor: 'bg-[#D41F1F]', Icone: IconReporte },
  medicamento: { cor: 'bg-[var(--edu-pal-blue-baby-700)]', Icone: IconMedicamento },
  publicacao: { cor: 'bg-[#E6136E]', Icone: IconPublicacao },
  geral: { cor: 'bg-[var(--edu-pal-aqua-700)]' },
}

/** Icons_Notification: selo redondo de 20px na cor do tipo, com o ícone branco. */
export function SeloNotificacao({ tipo, className }: { tipo: TipoNotificacao; className?: string }) {
  const { cor, Icone } = tipos[tipo]
  return <span aria-hidden className={cn('grid size-5 place-items-center rounded-full text-white ring-2 ring-white [&>svg]:size-3', cor, className)}>{Icone && <Icone />}</span>
}

export function CartaoNotificacao({ tipo = 'comentario', avatar, titulo, data, descricao, citacao, anexo, linhas, naoLida, selecionada, destaque, onClick, className }: {
  tipo?: TipoNotificacao
  /** Slot do avatar (padrão: AvatarEdu com a inicial do título). */
  avatar?: ReactNode
  titulo: string
  data: string
  descricao?: string
  /** Mensagem citada, com a barra lateral. */
  citacao?: string
  /** Título do anexo (chip de atividade). */
  anexo?: string
  /** Linhas de apoio em 12/16: turma, ID • turma, status. */
  linhas?: string[]
  naoLida?: boolean
  selecionada?: boolean
  destaque?: boolean
  onClick?: () => void
  className?: string
}) {
  const fundo = selecionada ? 'bg-[#E1E7F8]' : naoLida ? 'bg-[#F2F4F6]' : destaque ? 'bg-[#E1EBF5]/[0.12]' : 'bg-transparent'
  const conteudo = <>
    <span className="relative size-10 shrink-0">
      {avatar ?? <AvatarEdu letra={titulo} className="ring-1 ring-[#E1E7F8]" />}
      <SeloNotificacao tipo={tipo} className="absolute -right-1 -bottom-1" />
    </span>
    <span className="flex min-w-0 flex-1 flex-col gap-2 text-left">
      <span className="flex flex-col">
        <span className="flex items-start gap-3"><span className="min-w-0 flex-1 text-sm leading-5 font-bold text-[#15161F]">{titulo}</span><span className="shrink-0 text-xs leading-4 text-[#8B8B97]">{data}</span></span>
        {descricao && <span className="text-sm leading-5 text-[#15161F]">{descricao}</span>}
      </span>
      {citacao && <span className="flex gap-2.5"><span aria-hidden className="w-1 shrink-0 rounded-[1px] bg-[#E1E7F8]" /><span className="min-w-0 text-sm leading-5 text-[#8B8B97]">{citacao}</span></span>}
      {anexo && <span className="inline-flex w-fit max-w-full items-center gap-1 rounded bg-[#F8FAFC] px-2 py-0.5 text-xs leading-4 text-[#444655]"><IconAnexo className="size-4 shrink-0" aria-hidden /><span className="truncate">{anexo}</span></span>}
      {linhas?.map((l) => <span key={l} className="text-xs leading-4 text-[#8B8B97]">{l}</span>)}
    </span>
  </>
  const classes = cn('flex w-full gap-3 p-4 text-left transition-colors', fundo, onClick && 'active:bg-[#15161F]/[0.08]', className)
  return onClick
    ? <button type="button" onClick={onClick} aria-pressed={selecionada} className={classes}>{conteudo}</button>
    : <div className={classes}>{conteudo}</div>
}
