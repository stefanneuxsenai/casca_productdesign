import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import IconSeta from '~icons/material-symbols/arrow-drop-down'
import IconEditar from '~icons/material-symbols/edit-rounded'
import IconPessoa from '~icons/material-symbols/person-outline-rounded'
import IconEmail from '~icons/material-symbols/mail-outline-rounded'
import { Etiqueta } from './desempenho-conteudo'
import { IconeEduca } from '../icones/icone-educa'
import { InterruptorEduca } from './perfil'
// Responsáveis do dependente (Figma ↳ Responsável › Meus dependentes › Responsáveis, 96910:73933):
//   CartaoResponsavel    = avatar de 74px com o nome 14/20 e, se a autorização terminou, a etiqueta "Expirado".
//   AvatarEditavel       = avatar de 130px (ou o fundo rosa claro com o ícone de pessoa) e o botão de lápis verde no canto.
//   CampoFlutuante       = campo Fill de 48px: o rótulo é o próprio texto (16/24) até haver valor; com valor ou foco o rótulo
//                          sobe (12/16) e o valor aparece em negrito. `onClick` o transforma em campo que abre um seletor.
//   CampoSelecionarDetalhado = lista de duas linhas por opção (título Bold e descrição), como "Tipo de autorização".
//   CartaoAgendaDigital  = cartão com degradê rosa e azul, os três ícones da agenda e o interruptor "Liberar acesso a Agenda Digital".
//   QuadroDetalhes       = tabela de contorno do Detalhes: rótulo 12/16 e valor 14/20 Bold, com divisórias.
export function CartaoResponsavel({ nome, foto, expirado, onClick }: { nome: string; foto?: string; expirado?: boolean; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-[104px] flex-col items-center gap-3 text-center active:opacity-80">
    {foto
      ? <img src={foto} alt="" aria-hidden className="size-[74px] rounded-full border border-[#E1E7F8] object-cover" />
      : <span aria-hidden className="grid size-[74px] place-items-center rounded-full border border-[#E1E7F8] bg-[#F2F4F6] text-[#8B8B97]"><IconPessoa className="size-8" /></span>}
    <span className="flex flex-col items-center gap-2">
      <span className="text-sm leading-5 font-medium tracking-[0.25px] text-[#15161F]">{nome}</span>
      {expirado && <Etiqueta esquema="perigo">Expirado</Etiqueta>}
    </span>
  </button>
}
/** Sem `onEditar`, mostra só a foto (Desktop: os botões ficam abaixo dela). */
export function AvatarEditavel({ foto, onEditar }: { foto?: string; onEditar?: () => void }) {
  return <div className="relative size-[130px]">
    {foto
      ? <img src={foto} alt="" aria-hidden className="size-full rounded-full object-cover" />
      : <span aria-hidden className="grid size-full place-items-center rounded-full bg-[#F7DDEE] text-[#F86EAB]"><IconPessoa className="size-14" /></span>}
    {onEditar && <button type="button" aria-label="Editar foto de perfil" onClick={onEditar} className="absolute right-0 bottom-0 grid size-10 place-items-center rounded-full border-2 border-white bg-[var(--edu-p-600)] text-white active:opacity-90"><IconEditar className="size-5" aria-hidden /></button>}
  </div>
}
export function CampoFlutuante({ rotulo, valor, onChange, onClick, tipo = 'text', inputMode, className }: { rotulo: string; valor: string; onChange?: (v: string) => void; onClick?: () => void; tipo?: string; inputMode?: 'text' | 'numeric' | 'tel' | 'email'; className?: string }) {
  const [foco, setFoco] = useState(false)
  const sobe = foco || !!valor
  const base = cn('flex min-h-12 w-full flex-col justify-center rounded-lg bg-[#F2F4F6] px-3 py-1 text-left', foco && 'ring-2 ring-[var(--edu-p-600)]', className)
  const texto = <>
    <span className={cn('transition-all', sobe ? 'text-xs leading-4 tracking-[0.4px]' : 'text-base leading-6 tracking-[0.5px]', 'text-[#15161F]')}>{rotulo}</span>
  </>
  if (onClick) return <button type="button" onClick={onClick} className={base}>{texto}{valor && <span className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{valor}</span>}</button>
  return <label className={cn(base, 'cursor-text')}>{texto}
    <input type={tipo} inputMode={inputMode} value={valor} onChange={(e) => onChange?.(e.target.value)} onFocus={() => setFoco(true)} onBlur={() => setFoco(false)} className={cn('w-full bg-transparent text-base leading-6 font-bold tracking-[0.5px] text-[#15161F] outline-none', !sobe && 'h-0 opacity-0')} />
  </label>
}
export function CampoSelecionarDetalhado({ valor, opcoes, onChange, rotulo = 'Selecionar' }: { valor?: string; opcoes: { id: string; titulo: string; descricao: string }[]; onChange: (id: string) => void; rotulo?: string }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!aberto) return
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberto(false) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])
  const atual = opcoes.find((o) => o.id === valor)
  return <div ref={caixa} className="relative">
    <button type="button" aria-haspopup="listbox" aria-expanded={aberto} onClick={() => setAberto(!aberto)} className="flex min-h-12 w-full items-center gap-3 rounded-lg bg-[#F2F4F6] px-3 py-1.5 text-left">
      <span className="min-w-0 flex-1 truncate text-base leading-6 tracking-[0.5px] text-[#15161F]">{atual?.titulo ?? rotulo}</span>
      <IconSeta className="size-6 shrink-0 text-[#444655]" aria-hidden />
    </button>
    {aberto && <div role="listbox" aria-label={rotulo} className="absolute top-full right-0 left-0 z-30 mt-1 rounded bg-[#F2F4F6] py-2 shadow-(--edu-elevacao-2)">
      {opcoes.map((o) => <button key={o.id} type="button" role="option" aria-selected={o.id === valor} onClick={() => { onChange(o.id); setAberto(false) }} className="flex w-full flex-col px-4 py-2 text-left active:bg-[#15161F]/[0.08]">
        <span className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{o.titulo}</span>
        <span className="text-sm leading-5 tracking-[0.25px] text-[#444655]">{o.descricao}</span>
      </button>)}
    </div>}
  </div>
}
export function CartaoAgendaDigital({ ligado, onChange }: { ligado: boolean; onChange: (v: boolean) => void }) {
  const bolha = (nome: 'agenda-sono' | 'agenda-banheiro' | 'agenda-alimentacao', cor: string, tam: number, classe: string) => <span aria-hidden className={cn('absolute grid place-items-center rounded-full bg-white', classe)} style={{ width: tam, height: tam }}><IconeEduca nome={nome} tamanho={tam * 0.5} style={{ color: cor }} /></span>
  return <div className="flex items-center gap-3 overflow-hidden rounded-xl border border-[#E1E7F8] bg-[linear-gradient(100deg,#F8E0F2_0%,#DCEBFF_45%,#FFFFFF_80%)] py-3 pr-4 pl-3">
    <span aria-hidden className="relative h-[68px] w-[80px] shrink-0">{bolha('agenda-sono', '#C243B5', 28, 'left-0 top-0')}{bolha('agenda-banheiro', '#6F3FCF', 36, 'right-0 top-1')}{bolha('agenda-alimentacao', '#D7641D', 44, 'left-2 bottom-0 bg-[#FFE8CD]')}</span>
    <span className="min-w-0 flex-1 text-base leading-6 font-bold tracking-[0.2px] text-[#15161F]">Liberar acesso a Agenda Digital</span>
    <InterruptorEduca rotulo="Liberar acesso a Agenda Digital" ligado={ligado} onChange={onChange} />
  </div>
}
export function QuadroDetalhes({ linhas }: { linhas: { rotulo: string; valor: ReactNode }[] }) {
  return <dl className="overflow-hidden rounded-xl border border-[#E1E7F8] bg-white">
    {linhas.map((l, i) => <div key={l.rotulo} className={cn('flex flex-col px-4 py-2', i > 0 && 'border-t border-[#E1E7F8]')}>
      <dt className="text-xs leading-4 tracking-[0.4px] text-[#444655]">{l.rotulo}</dt>
      <dd className="text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]">{l.valor}</dd>
    </div>)}
  </dl>
}
export function IconeEmailPequeno() { return <IconEmail className="size-[18px]" aria-hidden /> }
