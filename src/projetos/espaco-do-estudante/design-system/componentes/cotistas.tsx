import type { ReactNode } from 'react'
import IconPessoa from '~icons/material-symbols/person'
import IconPeriodo from '~icons/material-symbols/calendar-month'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'
import { MarcadorBadge } from './chips'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'

// Acompanhamento de cotistas (Figma Cards, grupo Cotista): linhas e cartões de estudante com ficha avaliativa, ocorrências e curso. Cartões brancos
// (raio 12, ou 8 com contorno `#E1E7F8`), nome 14 Medium ou 16 Regular `#15161F`, apoio 12 `#8B8B97`. Os ícones dos círculos são derivados.

/** Icon_Circle de 24px com o ícone de 14px (fundo `#F2F4F6` ou rosa `#F9E0F1`). */
function CirculoIcone({ rosa, children }: { rosa?: boolean; children: ReactNode }) {
  return <span aria-hidden className={cn('grid size-6 shrink-0 place-items-center rounded-full text-[#444655] [&>svg]:size-3.5', rosa ? 'bg-[#F9E0F1] text-[#8F0041]' : 'bg-[#F2F4F6]')}>{children}</span>
}

/** Body_Title_Tag_Cotista: avatar de 32px, nome 14 e situação com ponto de 4px e texto 11 Medium na cor da situação (padrão `#BB6401`). */
export function LinhaEstudanteCotista({ nome, situacao, corSituacao = '#BB6401' }: { nome: string; situacao?: string; corSituacao?: string }) {
  return <div className="flex w-full items-center gap-3">
    <AvatarEdu tamanho="sm" letra={nome} className="ring-1 ring-[#E1E7F8]" />
    <span className="flex min-w-0 flex-1 flex-col gap-1 py-2"><span className="truncate text-sm leading-5 text-[#15161F]">{nome}</span>{situacao && <span className="flex items-center gap-1 text-[11px] leading-4 font-medium" style={{ color: corSituacao }}><span aria-hidden className="size-1 shrink-0 rounded-full" style={{ background: corSituacao }} />{situacao}</span>}</span>
  </div>
}

/** Card_Interative_Types_Cotista (Evaluation form, Incident e Course): etiqueta de situação, nome da ficha 14 Medium, período e o link de ação. */
export function CartaoFichaCotista({ etiqueta, esquema = 'perigo', titulo, periodo, acao, onAcao }: { etiqueta: string; esquema?: EsquemaEtiqueta; titulo: string; periodo?: string; acao?: string; onAcao?: () => void }) {
  return <article className="flex w-full flex-col gap-2 rounded-xl bg-white p-3">
    <Etiqueta esquema={esquema}>{etiqueta}</Etiqueta>
    <span className="text-sm leading-5 font-medium text-[#15161F]">{titulo}</span>
    {(periodo || acao) && <div className="flex items-center gap-1.5">
      {periodo && <span className="flex min-w-0 flex-1 items-center gap-2 text-xs leading-4 text-[#15161F]"><CirculoIcone><IconPeriodo /></CirculoIcone>{periodo}</span>}
      {acao && <Button variant="link" onClick={onAcao} className="h-4 px-0 hover:no-underline">{acao}</Button>}
    </div>}
  </article>
}

/** Card_Interative_Types_Cotista (lista de estudantes): nome 16, matrícula 12 `#8B8B97` com círculo rosa e contador à direita. */
export function CartaoEstudanteCotista({ nome, matricula, contagem, onClick }: { nome: string; matricula: string; contagem?: number; onClick?: () => void }) {
  const corpo = <>
    <span className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="truncate text-base leading-6 text-[#15161F]">{nome}</span><span className="flex items-center gap-2 text-xs leading-4 text-[#8B8B97]"><CirculoIcone rosa><IconPessoa /></CirculoIcone>Matrícula {matricula}</span></span>
    {contagem !== undefined && <MarcadorBadge valor={contagem} />}
  </>
  const classes = 'flex w-full items-center gap-3.5 rounded-lg border border-[#E1E7F8] bg-white px-3 py-2 text-left'
  return onClick ? <button type="button" onClick={onClick} className={classes}>{corpo}</button> : <div className={classes}>{corpo}</div>
}

/** Card_StatusNumber_Interative_Types_Cotista: estudante com matrícula no topo e, embaixo, os contadores de Ficha Avaliativa e Ocorrências. */
export function CartaoResumoCotista({ nome, matricula, contadores }: { nome: string; matricula: string; contadores: { rotulo: string; valor: number | string }[] }) {
  return <article className="flex w-full flex-col overflow-hidden rounded-xl bg-white">
    <header className="flex flex-col gap-1 border-b border-[#E1E7F8] px-4 py-2"><span className="truncate text-base leading-6 text-[#15161F]">{nome}</span><span className="flex items-center gap-2 text-xs leading-4 text-[#8B8B97]"><CirculoIcone rosa><IconPessoa /></CirculoIcone>Matrícula {matricula}</span></header>
    <div className="flex items-center gap-4 px-4 py-2">{contadores.map((c) => <span key={c.rotulo} className="flex items-center gap-1 text-xs leading-4 text-[#15161F]"><MarcadorBadge valor={c.valor} tamanho="sm" />{c.rotulo}</span>)}</div>
  </article>
}
