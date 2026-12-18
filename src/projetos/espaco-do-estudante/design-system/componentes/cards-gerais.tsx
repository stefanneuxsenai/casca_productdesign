import type { ReactNode } from 'react'
import IconAtualizado from '~icons/material-symbols/check-circle-outline'
import { ChevronDown } from '@/components/icons'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'

// Cards gerais e de notificações (Figma Cards): Card_Notification_News, Card_Alert_Feedback_Updated, Card_File_Folder_Collapsible,
// Card_Perfil_Responsible_Status e os cartões M3 Stacked card e Horizontal card (estilos Outlined, Elevated e Filled, raio 12).

/** Card_Notification_News: notícia com data em bloco rosa (`#F9E0F1`, mês 14 Bold e dia 22 `#F86EAB`), título 14 Medium e data 12 `#8B8B97`; contorno `#E1E7F8`, raio 12. */
export function CartaoNoticiaData({ mes, dia, titulo, data, onClick }: { mes: string; dia: string; titulo: string; data: string; onClick?: () => void }) {
  const corpo = <>
    <span className="grid h-14 min-w-[67px] shrink-0 place-content-center rounded-lg bg-[#F9E0F1] px-3 py-1 text-center text-[#F86EAB]"><span className="text-sm leading-5 font-bold">{mes}</span><span className="text-[22px] leading-7">{dia}</span></span>
    <span className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="text-sm leading-5 font-medium text-[#15161F]">{titulo}</span><span className="text-xs leading-4 text-[#8B8B97]">{data}</span></span>
  </>
  const classes = 'flex w-full items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white p-2 text-left'
  return onClick ? <button type="button" onClick={onClick} className={classes}>{corpo}</button> : <div className={classes}>{corpo}</div>
}

/** Card_Alert_Feedback_Updated: estado "tudo atualizado" (ícone verde de 48px, título 14 Bold `#27862C` e apoio 12 `#8B8B97`), com contorno `#F2F4F6`. */
export function EstadoAtualizado({ titulo = 'Você já está atualizado', apoio = 'Você já viu todas as novas publicações' }: { titulo?: string; apoio?: string }) {
  return <div role="status" className="flex w-full flex-col items-center gap-3 border-y border-[#F2F4F6] py-4 text-center"><IconAtualizado className="size-12 text-[#27862C]" aria-hidden /><span className="flex flex-col gap-1"><span className="text-sm leading-5 font-bold text-[#27862C]">{titulo}</span><span className="text-xs leading-4 text-[#8B8B97]">{apoio}</span></span></div>
}

/** Card_File_Folder_Collapsible: pasta (`Card_File_Folder`) em cartão de 540px (raio 12, padding 16/24) com a seta; aberto mostra os arquivos em `children`. */
/** `desktop` (homolog): a seta é invertida (para cima com a pasta fechada, para baixo aberta) e os arquivos ficam a 16px da pasta, com 16px entre eles. */
export function CartaoPastaColapsavel({ pasta, aberto, onAlternar, children, desktop }: { pasta: ReactNode; aberto?: boolean; onAlternar?: () => void; children?: ReactNode; desktop?: boolean }) {
  return <section className="w-full rounded-xl bg-white">
    <button type="button" onClick={onAlternar} aria-expanded={!!aberto} className="flex w-full items-center gap-4 px-6 py-4 text-left"><span className="min-w-0 flex-1">{pasta}</span><ChevronDown className={cn('size-6 shrink-0 text-[#444655]', (desktop ? !aberto : aberto) && 'rotate-180')} aria-hidden /></button>
    {aberto && <div className={desktop ? 'flex flex-col gap-4 px-6 pt-4 pb-4' : 'flex flex-col gap-3 px-6 pb-4'}>{children}</div>}
  </section>
}

/** Card_Perfil_Responsible_Status: responsável com avatar de 74px, nome 14 e etiqueta de situação (padrão perigo `#FFEBEB`). */
export function PerfilResponsavelStatus({ nome, situacao, esquema = 'perigo', imagem }: { nome: string; situacao: string; esquema?: EsquemaEtiqueta; imagem?: string }) {
  return <div className="flex w-[104px] flex-col items-center gap-3 text-center">
    {imagem ? <AvatarEdu tamanho="lg" tipo="imagem" src={imagem} alt={nome} className="ring-1 ring-[#E1E7F8]" /> : <AvatarEdu tamanho="lg" letra={nome} className="ring-1 ring-[#E1E7F8]" />}
    <span className="flex flex-col items-center gap-2"><span className="text-sm leading-5 text-[#15161F]">{nome}</span><Etiqueta esquema={esquema}>{situacao}</Etiqueta></span>
  </div>
}

type EstiloCartao = 'contorno' | 'elevado' | 'preenchido'
const estilos: Record<EstiloCartao, string> = {
  contorno: 'border border-[#E1E7F8] bg-white',
  elevado: 'bg-white shadow-(--edu-elevacao-1)',
  preenchido: 'border border-[#E1E7F8] bg-[#F8FAFC]',
}

/** Stacked card (M3): cabeçalho de 72px com ação, mídia de 188px, texto (título, apoio 14 `#444655`) e ações. Estilos contorno, elevado (sombra derivada) e preenchido (`#F8FAFC`). */
export function CartaoEmpilhado({ estilo = 'contorno', cabecalho, acaoCabecalho, midia, titulo, apoio, acoes, className }: { estilo?: EstiloCartao; cabecalho?: ReactNode; acaoCabecalho?: ReactNode; midia?: ReactNode; titulo: ReactNode; apoio?: ReactNode; acoes?: ReactNode; className?: string }) {
  return <article className={cn('flex w-full flex-col overflow-hidden rounded-xl', estilos[estilo], className)}>
    {(cabecalho || acaoCabecalho) && <header className="flex min-h-[72px] items-center gap-4 py-3 pr-1 pl-4"><div className="min-w-0 flex-1">{cabecalho}</div>{acaoCabecalho}</header>}
    {midia && <div className="h-[188px] w-full overflow-hidden bg-[#F2F4F6] [&>img]:size-full [&>img]:object-cover">{midia}</div>}
    <div className="flex flex-col gap-8 p-4"><div className="flex flex-col gap-2"><p className="text-base leading-6 text-[#15161F]">{titulo}</p>{apoio && <p className="text-sm leading-5 text-[#444655]">{apoio}</p>}</div>{acoes && <div className="flex gap-2">{acoes}</div>}</div>
  </article>
}

/** Horizontal card (M3): monograma de 40px e texto à esquerda (padding 16, 16px de espaço) e mídia quadrada de 80px à direita. */
export function CartaoHorizontal({ estilo = 'contorno', monograma, titulo, apoio, midia, onClick, className }: { estilo?: EstiloCartao; monograma?: ReactNode; titulo: ReactNode; apoio?: ReactNode; midia?: ReactNode; onClick?: () => void; className?: string }) {
  const corpo = <>
    <span className="flex min-w-0 flex-1 items-center gap-4 p-4">{monograma && <span className="shrink-0">{monograma}</span>}<span className="flex min-w-0 flex-col gap-1"><span className="text-base leading-6 text-[#15161F]">{titulo}</span>{apoio && <span className="text-sm leading-5 text-[#444655]">{apoio}</span>}</span></span>
    {midia && <span className="size-20 shrink-0 overflow-hidden border-l border-[#E1E7F8] bg-[#F2F4F6] [&>img]:size-full [&>img]:object-cover">{midia}</span>}
  </>
  const classes = cn('flex min-h-20 w-full items-stretch overflow-hidden rounded-xl text-left', estilos[estilo], className)
  return onClick ? <button type="button" onClick={onClick} className={classes}>{corpo}</button> : <div className={classes}>{corpo}</div>
}
