import type { ReactNode } from 'react'
import { ChevronRight, X } from '@/components/icons'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils'
import ThumbUp from '~icons/material-symbols/thumb-up-outline'
import ThumbUpFilled from '~icons/material-symbols/thumb-up'
import ThumbDown from '~icons/material-symbols/thumb-down-outline'
import ThumbDownFilled from '~icons/material-symbols/thumb-down'

// Botões do EducaUI (Figma Buttons):
//   BotaoLinkPerfil = Button_Link_Profile: linha de atalho (ícone em círculo 32px, rótulo 14/20, seta #ABAAB4),
//                     estados normal, pressionado, notificação (selo), switch e selecionado (cor principal a 5%).
//   BotaoPolegar    = Thumbs_Button: avaliação útil / não útil, botão de ícone 40px com contorno Outline Variant.
//   FabFechar       = Small FAB_Button_Close: X de 30px em #F2F4F6 com área de toque de 46px, para fechar visualizações.

export function BotaoLinkPerfil({ rotulo, descricao, icone, onClick, selecionado, selo, interruptor, semSeta, className }: {
  rotulo: string
  descricao?: string
  icone?: ReactNode
  onClick?: () => void
  selecionado?: boolean
  /** Selo à direita (ex.: <MarcadorBadge valor={3} hierarquia="alerta" />), estado Notificação. */
  selo?: ReactNode
  /** Estado Switch: um interruptor no lugar da seta. */
  interruptor?: { ligado: boolean; onChange: (ligado: boolean) => void }
  /** Sem a seta no fim (ex.: Sair no Perfil). */
  semSeta?: boolean
  className?: string
}) {
  const conteudo = <>
    {icone && <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F2F4F6] text-primary [&_svg]:size-5">{icone}</span>}
    <span className="min-w-0 flex-1 text-left">
      <span className="block truncate text-sm leading-5 text-[#15161F]">{rotulo}</span>
      {descricao && <span className="block truncate text-xs leading-4 text-[#444655]">{descricao}</span>}
    </span>
    {selo}
    {interruptor ? <Switch checked={interruptor.ligado} onCheckedChange={interruptor.onChange} aria-label={rotulo} /> : semSeta ? null : <ChevronRight className="size-6 shrink-0 text-[#ABAAB4]" aria-hidden />}
  </>
  const classes = cn('flex w-full min-h-8 items-center gap-3 rounded-full p-0.5 transition-colors', selecionado && 'bg-[color-mix(in_srgb,var(--edu-p-600)_5%,transparent)]', className)
  if (interruptor) return <div className={classes}>{conteudo}</div>
  return <button type="button" onClick={onClick} aria-pressed={selecionado} className={cn(classes, 'hover:bg-[#15161F]/[0.04] active:bg-[#15161F]/[0.08] [&:active_.rounded-full>svg]:text-[#444655]')}>{conteudo}</button>
}

export function BotaoPolegar({ tipo, ativo, onClick, inverso }: { tipo: 'gostei' | 'nao-gostei'; ativo?: boolean; onClick?: () => void; inverso?: boolean }) {
  const Icone = tipo === 'gostei' ? (ativo ? ThumbUpFilled : ThumbUp) : (ativo ? ThumbDownFilled : ThumbDown)
  const rotulo = tipo === 'gostei' ? 'Útil' : 'Não útil'
  return <button type="button" aria-label={rotulo} title={rotulo} aria-pressed={!!ativo} onClick={onClick}
    className={cn('grid size-10 place-items-center rounded-full border bg-white transition-colors active:scale-95', inverso ? 'border-primary' : 'border-[#E1E7F8]', ativo ? 'text-primary' : 'text-[#444655] hover:bg-[#F2F4F6]')}>
    <Icone className="size-6" aria-hidden />
  </button>
}

export function FabFechar({ onClick, rotulo = 'Fechar', className }: { onClick?: () => void; rotulo?: string; className?: string }) {
  return <button type="button" aria-label={rotulo} title={rotulo} onClick={onClick} className={cn('grid size-[46px] place-items-center rounded-full active:scale-95', className)}>
    <span className="grid size-[30px] place-items-center rounded-full bg-[#F2F4F6] text-[#444655] shadow-sm transition-colors hover:bg-[#E1E3E5]"><X className="size-[18px]" aria-hidden /></span>
  </button>
}

// BotaoIcone = Button_Icon (Figma Buttons): círculo só com ícone. `estilo` preenchido, contorno, tonal ou padrão (sem fundo); `cor` primária
// (#1932D4), neutra (#444655 preenchido, #8B8B97 no ícone) ou clara (branco / ícone #444655); `tamanho` grande 40 (ícone 24), médio 36 (20) ou
// pequeno 30 (18). Pressionado = camada de 12%; desabilitado = 38% de opacidade. `rotulo` é obrigatório (aria-label e title).
const iconeCores = {
  preenchido: { primaria: 'bg-[var(--edu-p-600)] text-white', neutra: 'bg-[#444655] text-white', clara: 'bg-white text-[var(--edu-p-600)]' },
  contorno: { primaria: 'border border-[#E1E7F8] bg-white text-[var(--edu-p-600)]', neutra: 'border border-[#E1E7F8] bg-white text-[#8B8B97]', clara: 'border border-[#E1E7F8] bg-white text-[#444655]' },
  tonal: { primaria: 'bg-[#EDEFF1] text-[var(--edu-p-600)]', neutra: 'bg-[#F2F4F6] text-[#8B8B97]', clara: 'bg-white text-[#444655]' },
  padrao: { primaria: 'text-[var(--edu-p-600)]', neutra: 'text-[#8B8B97]', clara: 'text-white' },
} as const
const iconeTamanhos = { grande: 'size-10 [&_svg]:size-6', medio: 'size-9 [&_svg]:size-5', pequeno: 'size-[30px] [&_svg]:size-[18px]' } as const
export function BotaoIcone({ icone, rotulo, onClick, estilo = 'contorno', cor = 'primaria', tamanho = 'grande', desativado, expandido, submit, className }: {
  icone: ReactNode
  rotulo: string
  onClick?: () => void
  estilo?: keyof typeof iconeCores
  cor?: 'primaria' | 'neutra' | 'clara'
  tamanho?: keyof typeof iconeTamanhos
  desativado?: boolean
  /** aria-expanded, para botões que abrem uma dica ou menu. */
  expandido?: boolean
  submit?: boolean
  className?: string
}) {
  const camada = estilo === 'preenchido' ? 'active:bg-[#F8FAFC]/[0.12]' : estilo === 'tonal' ? 'active:bg-[#1A1B23]/[0.12]' : 'active:bg-[#444655]/[0.12]'
  return <button type={submit ? 'submit' : 'button'} aria-label={rotulo} title={rotulo} onClick={onClick} disabled={desativado} aria-expanded={expandido}
    className={cn('grid shrink-0 place-items-center rounded-full transition-colors disabled:opacity-[0.38]', iconeTamanhos[tamanho], iconeCores[estilo][cor], camada, className)}>{icone}</button>
}