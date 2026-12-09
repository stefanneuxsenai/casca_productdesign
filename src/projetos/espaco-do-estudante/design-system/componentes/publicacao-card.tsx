import type { ReactNode } from 'react'
import IconGeral from '~icons/material-symbols/campaign'
import IconAlimentacao from '~icons/material-symbols/restaurant'
import IconBanheiro from '~icons/material-symbols/bathtub'
import IconSono from '~icons/material-symbols/bedtime'
import IconTarefa from '~icons/material-symbols/task'
import IconMedicamento from '~icons/material-symbols/pill'
import IconAcesso from '~icons/material-symbols/door-front'
import IconOcorrencia from '~icons/material-symbols/flag'
import IconPublico from '~icons/material-symbols/public'
import IconAgendado from '~icons/material-symbols/calendar-clock'
import IconGrupo from '~icons/material-symbols/group'
import IconEditar from '~icons/material-symbols/edit-outline'
import IconExcluir from '~icons/material-symbols/delete-outline'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { BotaoIcone } from './acoes'

// Cards de publicação do app de agenda digital (Figma Cards, grupo Publi). Cabeçalho (Publi_Header_Types): círculo de 40px na cor da categoria com
// ícone de 16px, rótulo 14 Bold na cor da categoria, privacidade 12 `#444655`, autor 14 Bold e cargo 12. Corpo recuado em 48px, texto 14 `#15161F`.
// Os ícones de cada categoria são derivados (o Figma usa Icons_Types_AgendaDigital, não extraído); cores e rótulos vêm do Figma.
const categorias = {
  geral: { rotulo: 'Recado', fundo: '#CEF5ED', texto: 'var(--edu-pal-aqua-700)', Icone: IconGeral },
  alimentacao: { rotulo: 'Alimentação', fundo: '#FFEDE0', texto: '#D7641D', Icone: IconAlimentacao },
  banheiro: { rotulo: 'Banheiro', fundo: '#EEE4FF', texto: '#596FE4', Icone: IconBanheiro },
  sono: { rotulo: 'Sono', fundo: '#FFE9FC', texto: '#C243B5', Icone: IconSono },
  tarefas: { rotulo: 'Tarefas e Avaliações', fundo: '#D0FFD2', texto: '#429923', Icone: IconTarefa },
  medicamentos: { rotulo: 'Medicamento', fundo: '#D6EDFF', texto: '#614AED', Icone: IconMedicamento },
  acesso: { rotulo: 'Entradas e Saídas', fundo: '#FFF6E5', texto: '#C48709', Icone: IconAcesso },
  cardapio: { rotulo: 'Cardápio', fundo: '#FFEDE0', texto: '#AA4607', Icone: IconAlimentacao },
  ocorrencia: { rotulo: 'Ocorrência', fundo: '#FFCACA', texto: '#900303', Icone: IconOcorrencia },
} as const
export type CategoriaPublicacao = keyof typeof categorias

/** Rótulo e cores de uma categoria de publicação (Publi_Header_Types). */
export function infoCategoria(categoria: CategoriaPublicacao) {
  const { rotulo, fundo, texto } = categorias[categoria]
  return { rotulo, fundo, texto }
}

/** Círculo de 40px na cor da categoria com o ícone de 16px (Icons_Types_Categories_AgendaDigital; ícones derivados). */
export function IconeCategoriaPublicacao({ categoria }: { categoria: CategoriaPublicacao }) {
  const c = categorias[categoria]
  return <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full [&>svg]:size-4" style={{ background: c.fundo, color: c.texto }}><c.Icone /></span>
}

/** Publi_Header_Types (Type=Normal): categoria, privacidade, autor e cargo. */
export function CabecalhoPublicacao({ categoria, privacidade, autor, cargo, data }: { categoria: CategoriaPublicacao; privacidade?: string; autor?: string; cargo?: string; data?: string }) {
  const c = categorias[categoria]
  return <div className="flex w-full items-center gap-2">
    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full [&>svg]:size-4" style={{ background: c.fundo, color: c.texto }}><c.Icone /></span>
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="flex items-center gap-1"><span className="text-sm leading-5 font-bold" style={{ color: c.texto }}>{c.rotulo}</span>{privacidade && <span className="flex min-w-0 items-center gap-1 text-xs leading-4 text-[#444655]"><IconPublico className="size-4 shrink-0" aria-hidden /><span className="truncate">{privacidade}</span></span>}</span>
      {(autor || cargo || data) && <span className="flex items-center gap-0.5 text-xs leading-4 text-[#444655]">{autor && <b className="text-sm leading-5 text-[#15161F]">{autor}</b>}{cargo && <><span aria-hidden>•</span>{cargo}</>}{data && <><span aria-hidden>•</span>{data}</>}</span>}
    </span>
  </div>
}

/** Card_Edit_Publi_Scheduled: faixa `#F2F4F6` de 38px com o agendamento ("13, Qua • 13:30pm") e os botões editar e excluir. */
export function LinhaAgendamento({ texto, onEditar, onExcluir }: { texto: string; onEditar?: () => void; onExcluir?: () => void }) {
  return <div className="flex w-full items-center gap-4 rounded-lg bg-[#F2F4F6] px-2 py-1">
    <span className="flex min-w-0 flex-1 items-center gap-3 text-xs leading-4 text-[#444655]"><IconAgendado className="size-5 shrink-0" aria-hidden /><span className="truncate">{texto}</span></span>
    <span className="flex"><BotaoIcone rotulo="Editar agendamento" tamanho="pequeno" estilo="padrao" cor="neutra" onClick={onEditar} icone={<IconEditar aria-hidden />} /><BotaoIcone rotulo="Excluir agendamento" tamanho="pequeno" estilo="padrao" cor="neutra" onClick={onExcluir} icone={<IconExcluir aria-hidden />} /></span>
  </div>
}

/** Publi_Line_Details_Metadata: linha de 32px com ícone, identificador 14 `#8B8B97` e texto 14 (tipo Link em cor principal). */
export function LinhaDetalhePost({ identificador, texto, icone, link, onClick, aoFim }: { identificador: string; texto: string; icone?: ReactNode; link?: boolean; onClick?: () => void; /** Valor alinhado à direita (feed do responsável). */ aoFim?: boolean }) {
  const corpo = <><span className="flex shrink-0 items-center gap-1 text-sm leading-5 text-[#8B8B97]"><span className="grid [&>svg]:size-4">{icone ?? <IconGrupo aria-hidden />}</span>{identificador}</span><span className={cn('min-w-0 flex-1 truncate text-sm leading-5', aoFim && 'text-right', link ? 'text-primary' : 'text-[#15161F]')}>{texto}</span></>
  const classes = 'flex min-h-8 w-full items-center gap-4 rounded-lg py-1.5 pr-4 pl-2 text-left'
  return link ? <button type="button" onClick={onClick} className={classes}>{corpo}</button> : <div className={classes}>{corpo}</div>
}

/** Card_Alert_Task_Feedback_Positive: faixa rosa `#F9E0F1`, raio 8, "Parabéns! Tarefa feita" 14 Bold `#8F0041` (sem a ilustração). */
export function AvisoTarefaFeita({ children = 'Parabéns! Tarefa feita' }: { children?: ReactNode }) {
  return <div role="status" className="relative overflow-hidden rounded-lg bg-[#F9E0F1] px-4 py-3 text-sm leading-5 font-bold text-[#8F0041]">{children}
    {/* Arte do check (aproximada: o Figma usa uma ilustração) */}
    <svg aria-hidden viewBox="0 0 64 46" className="pointer-events-none absolute top-0 right-0 h-full" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M28 -6 A26 26 0 0 0 28 52" strokeWidth="6" /><path d="M32 22 L44 34 L62 12" strokeWidth="7" /></svg></div>
}

/** Card_Publi_User_Creator e Card_Publi_User_CompletView: publicação com agendamento opcional, cabeçalho, texto, mídia, detalhes, ação, feedback e interações.
 *  `inativa` apaga o cartão (opacidade 60%, derivada). `contorno` usa o contorno `#F2F4F6` da visão do responsável. */
export function CartaoPublicacao({ categoria, privacidade, autor, cargo, data, agendamento, texto, midia, detalhes, acao, feedback, interacoes, inativa, contorno, className }: {
  categoria: CategoriaPublicacao
  privacidade?: string
  autor?: string
  cargo?: string
  data?: string
  agendamento?: { texto: string; onEditar?: () => void; onExcluir?: () => void }
  texto?: ReactNode
  /** Imagens ou anexos (Group_Image, Upload_Document). */
  midia?: ReactNode
  detalhes?: ReactNode
  acao?: { rotulo: string; onClick?: () => void }
  feedback?: ReactNode
  /** Normalmente um `GrupoInteracaoPost`. */
  interacoes?: ReactNode
  inativa?: boolean
  contorno?: boolean
  className?: string
}) {
  return <article className={cn('flex w-full flex-col gap-2 bg-white px-4 py-3', contorno && 'border border-[#F2F4F6] py-2', inativa && 'opacity-60', className)}>
    {agendamento && <LinhaAgendamento {...agendamento} />}
    <CabecalhoPublicacao categoria={categoria} privacidade={privacidade} autor={autor} cargo={cargo} data={data} />
    <div className="flex flex-col gap-2 pl-12">
      {texto && <p className="text-sm leading-5 text-[#15161F]">{texto}</p>}
      {midia}
      {detalhes}
      {acao && <Button variant="outline" size="sm" onClick={acao.onClick} className="w-full">{acao.rotulo}</Button>}
      {feedback}
      {interacoes}
    </div>
  </article>
}

/** Card_Publi_Approve: publicação dentro de um cartão com contorno `#E1E7F8` (raio 16) e os botões Rejeitar e Aprovar (40px, em dois). */
export function CartaoAprovacaoPublicacao({ children, onRejeitar, onAprovar }: { children: ReactNode; onRejeitar?: () => void; onAprovar?: () => void }) {
  return <section className="flex w-full flex-col rounded-2xl border border-[#E1E7F8] bg-white px-4 py-3">
    {children}
    <div className="flex gap-2"><Button variant="outline" onClick={onRejeitar} className="flex-1">Rejeitar</Button><Button onClick={onAprovar} className="flex-1">Aprovar</Button></div>
  </section>
}
