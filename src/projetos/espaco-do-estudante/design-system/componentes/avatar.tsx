import type { ReactNode } from 'react'
import IconPessoa from '~icons/material-symbols/person-rounded'
import IconCerto from '~icons/material-symbols/check-rounded'
import { cn } from '@/lib/utils'

// Avatar do EducaUI (Figma Avatars, Generic_Avatar): tamanhos xs 24, sm 32, md 40, bg 52, lg 74 e xlg 132; estilo redondo ou quadrado;
// tipos letra (inicial rosa #F86EAB sobre #F9E0F1), usuário (ícone de pessoa rosa), selecionado (check azul sobre #E1E7F8) e imagem.
// `borda` desenha o contorno branco por fora (1,5 / 2 / 3 / 4 / 6 / 8px conforme o tamanho). Tamanho do ícone, da letra no sm ao bg e raio do
// estilo quadrado (8px) são valores derivados: o Figma não os fixa em todos os tamanhos.
const tamanhos = {
  xs: { caixa: 'size-6', texto: 'text-xs', icone: 'size-4', borda: 'ring-[1.5px]' },
  sm: { caixa: 'size-8', texto: 'text-sm', icone: 'size-5', borda: 'ring-2' },
  md: { caixa: 'size-10', texto: 'text-sm', icone: 'size-6', borda: 'ring-[3px]' },
  bg: { caixa: 'size-[52px]', texto: 'text-sm', icone: 'size-8', borda: 'ring-4' },
  lg: { caixa: 'size-[74px]', texto: 'text-[32px] leading-10', icone: 'size-10', borda: 'ring-[6px]' },
  xlg: { caixa: 'size-[132px]', texto: 'text-[57px] leading-[64px]', icone: 'size-[62px]', borda: 'ring-8' },
} as const
export type TamanhoAvatar = keyof typeof tamanhos

export function AvatarEdu({ tamanho = 'md', estilo = 'redondo', tipo = 'letra', letra, src, alt = '', borda, className }: {
  tamanho?: TamanhoAvatar
  estilo?: 'redondo' | 'quadrado'
  tipo?: 'letra' | 'usuario' | 'selecionado' | 'imagem'
  /** Inicial exibida no tipo letra (usa a primeira letra, em maiúscula). */
  letra?: string
  src?: string
  alt?: string
  borda?: boolean
  className?: string
}) {
  const t = tamanhos[tamanho]
  const cores = tipo === 'selecionado' ? 'bg-[#E1E7F8] text-[var(--edu-p-600)]' : 'bg-[#F9E0F1] text-[#F86EAB]'
  let conteudo: ReactNode
  if (tipo === 'imagem' && src) conteudo = <img src={src} alt={alt} className="size-full object-cover" />
  else if (tipo === 'usuario') conteudo = <IconPessoa className={t.icone} aria-hidden />
  else if (tipo === 'selecionado') conteudo = <IconCerto className={t.icone} aria-hidden />
  else conteudo = <span aria-hidden>{(letra ?? '?').trim().charAt(0).toUpperCase()}</span>
  return <span
    role={tipo === 'imagem' ? 'img' : undefined}
    aria-label={tipo === 'imagem' ? alt : undefined}
    className={cn('relative inline-grid shrink-0 place-items-center overflow-hidden font-normal select-none', t.caixa, t.texto, estilo === 'redondo' ? 'rounded-full' : 'rounded-lg', cores, borda && cn('ring-white', t.borda), className)}
  >{conteudo}</span>
}

/** Group_Avatar_Profile: avatares sobrepostos (-12px), o último por cima da borda branca de quem vem antes. */
export function GrupoAvatares({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex items-center -space-x-3', className)}>{children}</span>
}
