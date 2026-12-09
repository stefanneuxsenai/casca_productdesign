import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'
import { ItemLista } from './lista'
import IconCartao from '~icons/material-symbols/credit-card-rounded'
import IconAbaixo from '~icons/material-symbols/expand-more-rounded'
import IconAcima from '~icons/material-symbols/expand-less-rounded'
import IconProximo from '~icons/material-symbols/chevron-right-rounded'
import IconPlay from '~icons/material-symbols/play-arrow-rounded'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconCoracao from '~icons/material-symbols/favorite-rounded'
import IconCategoria from '~icons/material-symbols/category-rounded'
// Listas do EducaUI além do List item (Figma Lists). `ItemLista` já aceita qualquer nó em `inicio` e `fim`:
//   Leading Monogram = `AvatarEdu tipo="letra"`, Image/Video = `MiniaturaLista`, Trailing Badge = `MarcadorBadge` em `fim`.
//   MiniaturaLista        = .Building Blocks/image-Thumbnail: 56x56 (vídeo 100x56 com play), raio 8.
//   ListaPagamentoTipoCartao = List_Payment_Type_Card: linha com ícone de cartão (40px, #F9E0F1) e seta; abre o conteúdo (ex.: GrupoCartoes).
//   LinhaPagamentoItem    = List_Payment_Item: "1x R$ valor · data · R$ valor" com seta.
//   ListaDadoInfo         = List_Data_Info: rótulo 12 e valor 14 Bold, padding 8/16.
//   ItemSelecaoLista      = List_Item_Select: rádio à esquerda ou à direita, título 16 Bold e descrição 12, divisória.
//   ItemPeriodoColapsavel = UC_Collapsable_List_Info_Details: cartão com período, contagem e lista de disciplinas.
//   ItemUsuarioLista      = List_ItemType_User_Student: avatar 40, nome 16 e ações à direita.
//   ItemIconeLista        = List_ItemType_Icon: ícone em quadro de 32px (#F2F4F6) e texto 16.
//   TituloBlocoLista      = List_Block_Tittle: texto e contagem, normal ou em destaque (Bold).
export function MiniaturaLista({ src, video, alt = '' }: { src?: string; video?: boolean; alt?: string }) {
  return <span className={cn('relative block h-14 shrink-0 overflow-hidden rounded-lg bg-[#E1E3E5]', video ? 'w-[100px]' : 'w-14')}>
    {src && <img src={src} alt={alt} className="size-full object-cover" />}
    {video && <span className="absolute inset-0 grid place-items-center"><span className="grid size-6 place-items-center rounded-full bg-black/50 text-white"><IconPlay className="!size-4" /></span></span>}
  </span>
}
export function ListaPagamentoTipoCartao({ titulo, aberto, onAlternar, children }: { titulo: string; aberto?: boolean; onAlternar?: () => void; children?: ReactNode }) {
  const expansivel = !!children || !!onAlternar
  const Seta = !expansivel ? IconProximo : aberto ? IconAcima : IconAbaixo
  return <div className="border-b border-[#E1E7F8] bg-white">
    <button type="button" aria-expanded={expansivel ? !!aberto : undefined} onClick={onAlternar} className="flex w-full items-center gap-3 px-4 py-4 text-left">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#F9E0F1] text-[#F86EAB]"><IconCartao className="size-6" /></span>
      <span className="min-w-0 flex-1 truncate text-base leading-6 text-[#15161F]">{titulo}</span>
      <Seta className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-hidden />
    </button>
    {aberto && children && <div className="px-4 pb-4">{children}</div>}
  </div>
}
export function LinhaPagamentoItem({ parcela, valorParcela, data, valorTotal, onClick }: { parcela: string; valorParcela: string; data: string; valorTotal: string; onClick?: () => void }) {
  const corpo = <>
    <span className="w-[100px] shrink-0">{parcela} {valorParcela}</span>
    <span className="flex-1 text-center">{data}</span>
    <span className="shrink-0 text-right">{valorTotal}</span>
    <IconProximo className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-hidden />
  </>
  const classe = 'flex h-9 w-full items-center gap-2 border-b border-[#E1E7F8] px-2 text-sm leading-5 text-[#15161F]'
  return onClick ? <button type="button" onClick={onClick} className={classe}>{corpo}</button> : <div className={classe}>{corpo}</div>
}
export function ListaDadoInfo({ rotulo, valor }: { rotulo: string; valor: string }) {
  return <div className="flex flex-col justify-center gap-1 px-4 py-2"><span className="text-xs leading-4 text-[#15161F]">{rotulo}</span><span className="text-sm leading-5 font-bold text-[#15161F]">{valor}</span></div>
}
function Radio({ marcado }: { marcado: boolean }) {
  return <span aria-hidden className={cn('grid size-6 shrink-0 place-items-center rounded-full border-2', marcado ? 'border-[var(--edu-p-600)]' : 'border-[#444655]')}>{marcado && <span className="size-3 rounded-full bg-[var(--edu-p-600)]" />}</span>
}
export function ItemSelecaoLista({ titulo, descricao, selecionado, onChange, radio = 'fim', className }: { titulo: string; descricao?: string; selecionado: boolean; onChange: (v: boolean) => void; radio?: 'inicio' | 'fim'; className?: string }) {
  return <button type="button" role="radio" aria-checked={selecionado} onClick={() => onChange(true)} className={cn('flex w-full items-center gap-4 border-b border-[#E1E7F8] px-4 py-3 text-left', className)}>
    {radio === 'inicio' && <Radio marcado={selecionado} />}
    <span className="min-w-0 flex-1"><span className="block text-base leading-6 font-bold text-[#15161F]">{titulo}</span>{descricao && <span className="block text-xs leading-4 text-[#444655]">{descricao}</span>}</span>
    {radio === 'fim' && <Radio marcado={selecionado} />}
  </button>
}
export function ItemPeriodoColapsavel({ periodo, quantidade, aberto, onAlternar, disciplinas }: { periodo: string; quantidade?: number | string; aberto: boolean; onAlternar: () => void; disciplinas: string[] }) {
  return <section className="rounded-2xl border border-[#E1E7F8] bg-white p-4">
    <button type="button" aria-expanded={aberto} onClick={onAlternar} className="flex w-full items-center gap-3 px-2 py-2 text-left">
      <span className="min-w-0 flex-1 text-base leading-6 font-bold text-[#15161F]">{periodo}</span>
      {quantidade !== undefined && <span className="rounded-full bg-[#EAEFF3] px-2 text-xs leading-5 text-[#444655]">{quantidade}</span>}
      {aberto ? <IconAcima className="size-6 text-[#8B8B97]" aria-hidden /> : <IconAbaixo className="size-6 text-[#8B8B97]" aria-hidden />}
    </button>
    {aberto && <ul className="mt-3 overflow-hidden rounded-2xl border border-[#E1E7F8]">{disciplinas.map((d) => <li key={d} className="border-b border-[#E1E7F8] px-4 py-3.5 text-base leading-6 font-bold text-[#15161F] last:border-b-0">{d}</li>)}</ul>}
  </section>
}
export type FimUsuario = 'nenhum' | 'seta' | 'curtir' | 'remover' | { acao: string; onClick?: () => void } | ReactNode
export function ItemUsuarioLista({ nome, src, apoio, fim = 'nenhum', onClick, divisoria }: { nome: string; src?: string; apoio?: string; fim?: FimUsuario; onClick?: () => void; divisoria?: boolean }) {
  let ponta: ReactNode = null
  if (fim === 'seta') ponta = <IconProximo className="!text-[#8B8B97]" aria-hidden />
  else if (fim === 'curtir') ponta = <IconCoracao className="!text-[#D41F1F]" aria-hidden />
  else if (fim === 'remover') ponta = <IconFechar className="!text-[#8B8B97]" aria-hidden />
  else if (fim && typeof fim === 'object' && 'acao' in (fim as object)) { const a = fim as { acao: string; onClick?: () => void }; ponta = <button type="button" onClick={a.onClick} className="text-sm leading-5 font-medium text-[var(--edu-p-600)]">{a.acao}</button> }
  else if (fim !== 'nenhum') ponta = fim as ReactNode
  return <ItemLista titulo={nome} apoio={apoio} inicio={<AvatarEdu tipo={src ? 'imagem' : 'usuario'} src={src} alt="" />} fim={ponta} onClick={onClick} divisoria={divisoria} />
}
export function ItemIconeLista({ icone, texto }: { icone?: ReactNode; texto: string }) {
  return <div className="flex items-center gap-3 py-1"><span className="grid size-8 place-items-center rounded-lg bg-[#F2F4F6] text-[#444655] [&_svg]:size-6">{icone ?? <IconCategoria />}</span><span className="text-base leading-6 text-[#15161F]">{texto}</span></div>
}
export function TituloBlocoLista({ texto, contagem, destaque }: { texto: string; contagem?: number | string; destaque?: boolean }) {
  return <p className={cn('flex items-baseline gap-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]', destaque && 'font-bold')}>{texto}{contagem !== undefined && <span className="font-normal text-[#444655]">{contagem}</span>}</p>
}
