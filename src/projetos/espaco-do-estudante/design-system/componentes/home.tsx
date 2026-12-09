import type { ReactNode } from 'react'
import IconAtalho from '~icons/material-symbols/mail-outline'
import IconEscola from '~icons/material-symbols/school'
import IconAviso from '~icons/material-symbols/campaign'
import IconGrafico from '~icons/material-symbols/bar-chart'
import IconInfo from '~icons/material-symbols/info-outline'
import { cn } from '@/lib/utils'
import { PontosSlide } from './carrossel'
import { Etiqueta } from './desempenho-conteudo'

// Cards da Home (Figma Cards: Card_Widget_Grades_Chart, Card_Links_Interactive, Card_Body_Blog_Image, Card_Body_Alert_Icon e Group_Slider_Alert).
// Cartões brancos de raio 12, título 14 Bold `#15161F`, apoio 12 `#8B8B97`; destaques em cor principal. Os ícones de cada atalho são derivados.

/** Icon_Highlight: quadrado com ícone, 30px (raio 4) ou 40px (raio 8), fundo `#F2F4F6`. */
export function DestaqueIcone({ children, grande, className }: { children: ReactNode; grande?: boolean; className?: string }) {
  return <span aria-hidden className={cn('grid shrink-0 place-items-center bg-[#F2F4F6] text-primary', grande ? 'size-10 rounded-lg [&>svg]:size-6' : 'size-[30px] rounded [&>svg]:size-[18px]', className)}>{children}</span>
}

/** Card_Links_Interactive (Details, Label e Label horizontal): atalho com ícone, título 14 Bold e descrição 12 `#8B8B97`. `horizontal` põe o ícone ao lado do título (Label horizontal). */
export function CartaoLinkInterativo({ icone, titulo, descricao, horizontal, onClick }: { icone?: ReactNode; titulo: string; descricao?: string; horizontal?: boolean; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className={cn('flex w-full gap-2 rounded-xl bg-white p-2 text-left active:bg-[#F8FAFC]', horizontal ? 'items-center' : 'flex-col')}>
    <DestaqueIcone>{icone ?? <IconAtalho />}</DestaqueIcone>
    <span className="flex min-w-0 flex-col gap-1"><span className="text-sm leading-5 font-bold text-[#15161F]">{titulo}</span>{descricao && <span className="text-xs leading-4 text-[#8B8B97]">{descricao}</span>}</span>
  </button>
}

/** Card_Links_Interactive_Highlighted: atalho em destaque (fundo `#3449E6`, raio 12, padding 16) com ícone de 40px, título 14 Bold e apoio 12 em branco. */
export function CartaoLinkDestaque({ icone, titulo, descricao, onClick }: { icone?: ReactNode; titulo: string; descricao?: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="relative flex w-full flex-col gap-3 overflow-hidden rounded-xl bg-[var(--edu-p-500)] p-4 text-left text-white active:opacity-90">
    <DestaqueIcone grande>{icone ?? <IconEscola />}</DestaqueIcone>
    <span className="flex flex-col gap-1"><span className="text-sm leading-5 font-bold">{titulo}</span>{descricao && <span className="text-xs leading-4">{descricao}</span>}</span>
  </button>
}

/** Card_Body_Blog_Image (Mobile): etiqueta e data, título 14 e a imagem de 76px (raio 8) à direita. */
export function CartaoNoticiaImagem({ etiqueta = 'Notícia', data, titulo, imagem, onClick }: { etiqueta?: string; data: string; titulo: string; imagem?: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full gap-4 text-left active:opacity-80">
    <span className="flex min-w-0 flex-1 flex-col gap-1"><span className="flex items-center gap-1"><Etiqueta esquema="marca">{etiqueta}</Etiqueta><span className="text-xs leading-4 text-[#8B8B97]">{data}</span></span><span className="line-clamp-2 text-sm leading-5 text-[#15161F]">{titulo}</span></span>
    <span className="size-[76px] shrink-0 overflow-hidden rounded-lg bg-[#F2F4F6]">{imagem && <img src={imagem} alt="" className="size-full object-cover" />}</span>
  </button>
}

const alertas = {
  neutro: { caixa: 'bg-black/20 text-white', icone: 'bg-white/20 text-white' },
  primario: { caixa: 'bg-[#F2F4F6] text-[#15161F]', icone: 'bg-[#F2F4F6] text-primary' },
  destaque: { caixa: 'bg-[var(--edu-p-600)]/[0.08] text-[var(--edu-p-600)]', icone: 'bg-white/20 text-[var(--edu-p-600)]' },
} as const

/** Card_Body_Alert_Icon (Neutral, Primary e Highlight): aviso da Home de 56px (raio 12, padding 8) com ícone de 40px e texto 14 em até 2 linhas. */
export function AlertaIcone({ tipo = 'neutro', icone, children, onClick }: { tipo?: keyof typeof alertas; icone?: ReactNode; children: ReactNode; onClick?: () => void }) {
  const a = alertas[tipo]
  const corpo = <><DestaqueIcone grande className={a.icone}>{icone ?? <IconAviso />}</DestaqueIcone><span className="line-clamp-2 min-w-0 flex-1 text-sm leading-5">{children}</span></>
  const classes = cn('flex min-h-14 w-full items-center gap-3 rounded-xl p-2 text-left', a.caixa)
  return onClick ? <button type="button" onClick={onClick} className={classes}>{corpo}</button> : <div className={classes}>{corpo}</div>
}

/** Group_Slider_Alert: aviso com os pontos do slide embaixo (4px de espaço). */
export function GrupoAvisosHome({ avisos, atual, onSelect, tipo = 'neutro' }: { avisos: ReactNode[]; atual: number; onSelect?: (i: number) => void; tipo?: keyof typeof alertas }) {
  return <div className="flex w-full flex-col items-center gap-1"><AlertaIcone tipo={tipo}>{avisos[atual]}</AlertaIcone>{avisos.length > 1 && <PontosSlide total={avisos.length} atual={atual} escuro onSelect={onSelect} />}</div>
}

/** Card - Detalhado: disciplina em etiqueta tingida (cor a 8%) com ícone e duas métricas (Média parcial e Faltas) separadas por linha de 1px. */
export function CartaoDisciplinaNota({ disciplina, cor, media, faltas, duasLinhas }: { disciplina: string; cor: string; media: string; faltas: string | number; /** Nome da UC em até 2 linhas (etiqueta de 46 px, como no app real). */ duasLinhas?: boolean }) {
  return <article className="flex w-48 shrink-0 flex-col gap-2 rounded-xl border border-[#E1E7F8] bg-white p-2">
    <span className={cn('flex items-center gap-2 rounded-lg px-2 text-xs leading-4 font-bold text-[#15161F]', duasLinhas ? 'h-[46px] py-1' : 'h-6')} style={{ background: `color-mix(in srgb, ${cor} 8%, transparent)` }}><IconGrafico className="size-4 shrink-0" style={{ color: cor }} aria-hidden /><span className={duasLinhas ? 'line-clamp-2' : 'truncate'}>{disciplina}</span></span>
    <span className="flex items-stretch gap-2">
      <span className="flex flex-1 flex-col gap-0.5 px-2"><b className="text-base leading-6 text-[#15161F]">{media}</b><span className="text-xsmall whitespace-nowrap text-[#8B8B97]">Média parcial</span></span>
      <span aria-hidden className="w-px rounded-lg bg-[#E1E7F8]" />
      <span className="flex flex-1 flex-col gap-0.5 px-2"><b className="text-base leading-6 text-[#15161F]">{faltas}</b><span className="text-xsmall whitespace-nowrap text-[#8B8B97]">Faltas</span></span>
    </span>
  </article>
}

/** Card_Widget_Grades_Chart (Mobile e Empty Mobile): curso e modalidade no topo e, embaixo, a faixa rolável de disciplinas; sem dados mostra "Sem novas atualizações". */
export function CartaoNotasWidget({ curso, modalidade, disciplinas, vazio, textoVazio = 'Sem novas atualizações' }: { curso?: string; modalidade?: string; disciplinas?: { disciplina: string; cor: string; media: string; faltas: string | number }[]; vazio?: boolean; textoVazio?: string }) {
  if (vazio || !disciplinas?.length) return <div className="w-full rounded-xl bg-white px-4 py-3"><div className="flex items-center gap-2 rounded-xl border border-[#E1E7F8] p-3 text-xs leading-4 text-[#8B8B97]"><IconInfo className="size-4 shrink-0" aria-hidden />{textoVazio}</div></div>
  return <section className="w-full overflow-hidden rounded-xl bg-white">
    {(curso || modalidade) && <header className="flex items-center gap-3 px-4 pt-3 pb-2"><span className="min-w-0 truncate text-sm leading-5 font-bold text-[#15161F]">{curso}</span>{modalidade && <span className="shrink-0 text-xs leading-4 text-[#8B8B97]">{modalidade}</span>}</header>}
    <div className="flex gap-1.5 overflow-x-auto px-4 pb-3 [scrollbar-width:none]">{disciplinas.map((d) => <CartaoDisciplinaNota key={d.disciplina} {...d} />)}</div>
  </section>
}
