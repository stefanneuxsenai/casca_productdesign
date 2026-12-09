import type { ReactNode } from 'react'
import IconImagem from '~icons/material-symbols/edit-note'
import IconAgendado from '~icons/material-symbols/calendar-clock'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'
import { IconeCategoriaPublicacao, infoCategoria, LinhaDetalhePost, type CategoriaPublicacao } from './publicacao-card'

// Resumo, busca e metadados das publicações (Figma Cards, grupo Publi). Cartões brancos com contorno `#E1E7F8`; textos 12/16 e 14/20.

/** Icon_Publi_Number: contador redondo de 20px (`#3A9A87`, borda branca de 2px, "+15" em 11 Bold branco). */
export function ContadorPublicacao({ valor, cor = 'var(--edu-pal-aqua-700)', className }: { valor: number | string; cor?: string; className?: string }) {
  return <span className={cn('inline-grid h-5 min-w-5 place-items-center rounded-full px-0.5 text-[11px] leading-4 font-bold text-white ring-2 ring-white', className)} style={{ background: cor }}>{typeof valor === 'number' ? `+${valor}` : valor}</span>
}

/** Card_Publi_Group_Resume: categoria com o contador de publicações agrupadas sobre o ícone, autor e cargo; em `children` entram os metadados (tipo Detalhes). */
export function CartaoResumoPublicacoes({ categoria, contagem, autor, cargo, children }: { categoria: CategoriaPublicacao; contagem?: number; autor?: string; cargo?: string; children?: ReactNode }) {
  const c = infoCategoria(categoria)
  return <article className="flex w-full flex-col gap-2 bg-white px-4 py-2">
    <div className="flex items-center gap-2">
      <span className="relative shrink-0"><IconeCategoriaPublicacao categoria={categoria} />{contagem !== undefined && <ContadorPublicacao valor={contagem} cor={c.texto} className="absolute -right-1 -bottom-1" />}</span>
      <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 font-bold" style={{ color: c.texto }}>{c.rotulo}</span>{(autor || cargo) && <span className="flex items-center gap-1 text-xs leading-4 text-[#444655]">{autor && <b className="text-[#15161F]">{autor}</b>}{cargo && <><span aria-hidden>•</span>{cargo}</>}</span>}</span>
    </div>
    {children && <div className="flex flex-col gap-1 pl-12">{children}</div>}
  </article>
}

/** Card_Publi_Search: pílula de 40px (contorno `#E1E7F8`, padding 4/4/4/8) com ícone, texto 14 e o botão principal de 32px. */
export function BuscaPublicacoes({ texto, rotuloBotao = 'Buscar', onBuscar }: { texto: string; rotuloBotao?: string; onBuscar?: () => void }) {
  return <div className="flex h-10 w-full items-center gap-4 rounded-full border border-[#E1E7F8] bg-white py-1 pr-1 pl-2">
    <span className="flex min-w-0 flex-1 items-center gap-2 text-sm leading-5 text-[#15161F]"><IconImagem className="size-[18px] shrink-0" aria-hidden /><span className="truncate">{texto}</span></span>
    <Button size="sm" onClick={onBuscar}>{rotuloBotao}</Button>
  </div>
}

/** Card_Widget_Publi_Types: cartão branco de 296px (raio 12, padding 12/16) com o ícone da categoria, a hora 12 `#8B8B97` e o texto 12 em até 2 linhas. */
export function CartaoWidgetPublicacao({ categoria, hora, texto }: { categoria: CategoriaPublicacao; hora?: string; texto: string }) {
  const c = infoCategoria(categoria)
  return <article className="flex w-full flex-col gap-1 rounded-xl bg-white px-4 py-3">
    <div className="flex items-center gap-2"><IconeCategoriaPublicacao categoria={categoria} /><span className="flex min-w-0 flex-1 items-center justify-between gap-4"><span className="text-xs leading-4 font-bold" style={{ color: c.texto }}>{c.rotulo}</span>{hora && <span className="text-xs leading-4 text-[#8B8B97]">{hora}</span>}</span></div>
    <p className="line-clamp-2 text-xs leading-4 text-[#15161F]">{texto}</p>
  </article>
}

/** Publi_Metadata: pilha de linhas de detalhe (Publi_Line_Details_Metadata) com 4px de espaço. */
export function MetadadosPublicacao({ linhas }: { linhas: { identificador: string; texto: string; icone?: ReactNode }[] }) {
  return <div className="flex w-full flex-col gap-1">{linhas.map((l) => <LinhaDetalhePost key={l.identificador + l.texto} {...l} />)}</div>
}

/** Card_Publi_Compacted_Metadata: cartão (contorno `#E1E7F8`, raio 12, padding 8) com os metadados e as interações da publicação. */
export function CartaoMetadadosCompacto({ linhas, interacoes }: { linhas: { identificador: string; texto: string; icone?: ReactNode }[]; interacoes?: ReactNode }) {
  return <article className="flex w-full flex-col gap-2 rounded-xl border border-[#E1E7F8] bg-white p-2"><MetadadosPublicacao linhas={linhas} />{interacoes}</article>
}

/** Card_Publi_Line_Scheduled (Type=View): faixa `#F8FAFC` com contorno de 2px `#E1E7F8`, ícone de agenda, "2 publicações agendadas" 12 e o link Visualizar. */
export function AvisoPublicacoesAgendadas({ quantidade, onVisualizar }: { quantidade: number; onVisualizar?: () => void }) {
  return <div className="flex w-full items-center gap-4 rounded-lg border-2 border-[#E1E7F8] bg-[#F8FAFC] py-2 pr-4 pl-2">
    <span className="flex min-w-0 flex-1 items-center gap-3 text-xs leading-4 text-[#15161F]"><IconAgendado className="size-6 shrink-0" aria-hidden />{quantidade} {quantidade === 1 ? 'publicação agendada' : 'publicações agendadas'}</span>
    <Button variant="link" onClick={onVisualizar} className="h-5 px-0 hover:no-underline">Visualizar</Button>
  </div>
}

/** Publi_Line_Tittle_Post: autor com avatar de 24px e a situação ("Em rascunho") à direita, 12/16. */
export function LinhaAutorPublicacao({ autor, situacao }: { autor: string; situacao?: string }) {
  return <div className="flex w-full items-center gap-4 px-6 py-2"><span className="flex min-w-0 flex-1 items-center gap-2 text-xs leading-4 text-[#15161F]"><AvatarEdu tamanho="xs" letra={autor} className="ring-1 ring-[#E1E7F8]" /><span className="truncate">{autor}</span></span>{situacao && <span className="shrink-0 text-xs leading-4 text-[#444655]">{situacao}</span>}</div>
}
