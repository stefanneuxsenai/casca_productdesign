import type { ReactNode } from 'react'
import { ChevronDown, ChevronRight, Clock } from '@/components/icons'
import IconMensagem from '~icons/material-symbols/chat-bubble-outline'
import IconRemedio from '~icons/material-symbols/pill'
import IconAgenda from '~icons/material-symbols/event'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { BotaoIcone } from './acoes'
import { AvatarEdu } from './avatar'
import { Etiqueta } from './desempenho-conteudo'

// Cards do diário escolar (agenda digital, Figma Cards): cartões brancos com contorno `#E1E7F8` de 1px e raio 12 (16 no cartão de remédio).
// Texto em 14/20: título Bold `#15161F`, apoio Regular. Ações à direita são `BotaoIcone` pequenos (30px, contorno).

/** Tag_ Highlights_Card: chip de 20px, raio 4, fundo preto a 10% e texto 12 `#444655`. */
export function TagDestaque({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex h-5 w-fit items-center rounded bg-black/10 px-1 text-xs leading-4 text-[#444655]', className)}>{children}</span>
}

/** Card_Class_ADM_Diaries: nome da turma, destaque (ex.: "4 diários") e ação em botão de ícone. */
export function CartaoTurma({ nome, destaque, onClick }: { nome: string; destaque?: string; onClick?: () => void }) {
  return <div className="flex w-full items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white p-3">
    <div className="flex min-w-0 flex-1 flex-col gap-1"><span className="truncate text-sm leading-5 font-bold text-[#15161F]">{nome}</span>{destaque && <TagDestaque>{destaque}</TagDestaque>}</div>
    <BotaoIcone rotulo={`Abrir ${nome}`} tamanho="pequeno" onClick={onClick} icone={<ChevronRight aria-hidden />} />
  </div>
}

/** Card_Check_Box: título, descrição e seletor de opção (Radio). Selecionado = contorno `#1A9278` de 1,5px. */
export function CartaoSelecionavel({ titulo, descricao, selecionado, onChange }: { titulo: string; descricao?: string; selecionado?: boolean; onChange?: () => void }) {
  return <button type="button" role="radio" aria-checked={!!selecionado} onClick={onChange}
    className={cn('flex min-h-[72px] w-full items-center gap-2 rounded-xl py-3 pr-0 pl-4 text-left', selecionado ? 'border-[1.5px] border-[var(--edu-pal-aqua-800)]' : 'border border-[#E1E7F8]')}>
    <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 font-bold text-[#15161F]">{titulo}</span>{descricao && <span className="text-sm leading-5 text-[#15161F]">{descricao}</span>}</span>
    <span aria-hidden className="grid size-12 shrink-0 place-items-center"><span className={cn('grid size-5 place-items-center rounded-full border-2', selecionado ? 'border-[var(--edu-pal-aqua-800)]' : 'border-[#444655]')}>{selecionado && <span className="size-2.5 rounded-full bg-[var(--edu-pal-aqua-800)]" />}</span></span>
  </button>
}

/** Card_Automatic_Message: período (De / Até), etiqueta, mensagem em caixa cinza e as ações Deletar e Editar. */
export function CartaoMensagemAutomatica({ de, ate, horario, etiqueta, mensagem, onDeletar, onEditar }: { de: string; ate: string; horario?: string; etiqueta?: string; mensagem: string; onDeletar?: () => void; onEditar?: () => void }) {
  return <article className="flex w-full flex-col rounded-xl border border-[#E1E7F8] bg-white">
    <header className="flex items-center gap-3 px-4 pt-3 pb-2">
      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F2F4F6] text-primary [&>svg]:size-5"><IconAgenda /></span>
      <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 text-[#15161F]">De <b>{de}</b> até <b>{ate}</b></span>{horario && <span className="text-xs leading-4 text-[#8B8B97]">{horario}</span>}</span>
      {etiqueta && <Etiqueta esquema="marca" tamanho="md">{etiqueta}</Etiqueta>}
    </header>
    <div className="flex flex-col gap-3 px-4 pt-1 pb-3">
      <div className="flex flex-col gap-1 rounded-xl bg-[#F2F4F6] px-3 py-2">
        <span className="flex items-center gap-2 text-sm leading-5 text-[#8B8B97]"><IconMensagem className="size-4" aria-hidden />Mensagem</span>
        <p className="text-sm leading-5 text-[#15161F]">{mensagem}</p>
      </div>
      <div className="flex gap-2"><Button variant="outline" size="sm" onClick={onDeletar} className="flex-1">Deletar</Button><Button variant="outline" size="sm" onClick={onEditar} className="flex-1">Editar</Button></div>
    </div>
  </article>
}

/** Card_Metadata_Student_Details (Type=Remédio): ícone em círculo `#D6EDFF`, nome, dosagem, frequência, horários em tags e ação. */
export function CartaoRemedio({ nome, dosagem, frequencia, horarios, onClick }: { nome: string; dosagem: string; frequencia: string; horarios?: string[]; onClick?: () => void }) {
  return <div className="flex w-full gap-3 rounded-2xl bg-white p-2">
    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#D6EDFF] text-[var(--edu-pal-blue-baby-700)] [&>svg]:size-4"><IconRemedio /></span>
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <span className="text-sm leading-5 font-bold text-[#15161F]">{nome}</span>
      <span className="text-sm leading-5 text-[#444655]">{dosagem}</span>
      <span className="text-sm leading-5 text-[#444655]">{frequencia}</span>
      {!!horarios?.length && <span className="flex flex-wrap gap-1">{horarios.map((h) => <span key={h} className="inline-flex h-5 items-center rounded bg-[#1A1B23]/[0.08] px-1 text-xs leading-4 text-[#444655]">{h}</span>)}</span>}
    </div>
    <BotaoIcone rotulo={`Editar ${nome}`} tamanho="pequeno" onClick={onClick} icone={<ChevronRight aria-hidden />} />
  </div>
}

/** Card_Details_EarlyDepartureResponsible (recolhido e expandido): aluno com avatar de 32px e botão de expandir; o conteúdo aparece aberto. */
export function LinhaAlunoExpansivel({ nome, aberto, onAlternar, children }: { nome: string; aberto?: boolean; onAlternar?: () => void; children?: ReactNode }) {
  return <section className="flex w-full flex-col gap-3 px-4">
    <div className="flex items-center gap-3">
      <AvatarEdu tamanho="sm" letra={nome} className="ring-1 ring-[#E1E7F8]" />
      <span className="min-w-0 flex-1 truncate text-base leading-6 font-bold text-[#15161F]">{nome}</span>
      <BotaoIcone rotulo={aberto ? `Recolher ${nome}` : `Expandir ${nome}`} tamanho="pequeno" expandido={!!aberto} onClick={onAlternar} icone={<ChevronDown aria-hidden className={cn(aberto && 'rotate-180')} />} />
    </div>
    {aberto && children}
  </section>
}

/** Input_Time_Period: período em caixa de 36px (`#EAEFF3`, contorno `#E1E7F8`, raio 8): "00:00 até 00:00". */
export function PeriodoHorario({ de = '00:00', ate = '00:00', className }: { de?: string; ate?: string; className?: string }) {
  return <span className={cn('inline-flex h-9 items-center gap-2 rounded-lg border border-[#E1E7F8] bg-[#EAEFF3] px-4 text-sm leading-5 text-[#15161F]', className)}>{de}<span className="text-[#8B8B97]">até</span>{ate}</span>
}

/** Button_TimeIcon: botão de ícone de relógio (30px) ou, com `horario`, o horário definido em pílula de 32px (Time Set). */
export function BotaoHorario({ horario, onClick }: { horario?: string; onClick?: () => void }) {
  if (!horario) return <BotaoIcone rotulo="Definir horário" tamanho="pequeno" onClick={onClick} icone={<Clock aria-hidden />} />
  return <button type="button" onClick={onClick} aria-label={`Horário ${horario}`} className="inline-flex h-8 items-center gap-1 rounded-full border border-[#E1E7F8] bg-white px-3 text-sm leading-5 font-medium text-[var(--edu-p-600)] active:bg-[#444655]/[0.12]"><Clock className="size-[18px]" aria-hidden />{horario}</button>
}

/** Button_Group_Option_Emoji: dois botões de emoji de 48x32 unidos (2 opções); a opção marcada fica em `#E1E7F8` (cor derivada). */
export function GrupoOpcoesEmoji({ opcoes, marcada, onChange }: { opcoes: [ReactNode, ReactNode]; marcada?: 0 | 1; onChange?: (i: 0 | 1) => void }) {
  return <span role="radiogroup" className="inline-flex h-8">{opcoes.map((o, i) => <button key={i} type="button" role="radio" aria-checked={marcada === i} aria-label={`Opção ${i + 1}`} onClick={() => onChange?.(i as 0 | 1)}
    className={cn('grid w-12 place-items-center border border-[#E1E7F8] text-lg leading-none', i === 0 ? 'rounded-l-full' : 'rounded-r-full border-l-0', marcada === i ? 'bg-[#E1E7F8]' : 'bg-white')}>{o}</button>)}</span>
}

/** Card_List_Time_Categories_Sleep e Card_List_Option_ItemAction: cartão de aluno (avatar 32px, nome e botão de ícone) com linhas de ações embaixo. */
export function CartaoAlunoAcoes({ nome, medio, onAbrir, children, className }: { nome: string; /** Nome em 16 Medium (Card_List_Option_ItemAction); padrão 16 Bold. */ medio?: boolean; onAbrir?: () => void; children?: ReactNode; className?: string }) {
  return <div className={cn('flex w-full flex-col rounded-2xl border border-[#E1E7F8] bg-white px-4', medio ? 'gap-3 py-3' : 'gap-2 py-2', className)}>
    <div className="flex items-center gap-3"><AvatarEdu tamanho="sm" letra={nome} className="ring-1 ring-[#E1E7F8]" /><span className={cn('min-w-0 flex-1 truncate text-base leading-6 text-[#15161F]', medio ? 'font-medium' : 'font-bold')}>{nome}</span>
      <BotaoIcone rotulo={`Abrir ${nome}`} tamanho="pequeno" onClick={onAbrir} icone={<ChevronDown aria-hidden />} /></div>
    {children && <div className="flex items-center gap-2">{children}</div>}
  </div>
}

/** Card_List_Time_Work: dia da semana (16 Bold) com ação e as linhas Manhã e Tarde, cada uma com o período em caixa `#EAEFF3`. */
export function CartaoHorarioTrabalho({ dia, acao, manha, tarde }: { dia: string; acao?: ReactNode; manha?: { de: string; ate: string }; tarde?: { de: string; ate: string } }) {
  const linha = (rotulo: string, p?: { de: string; ate: string }) => <div className="flex items-center gap-2"><span className="w-[110px] shrink-0 text-sm leading-5 text-[#15161F]">{rotulo}</span>{p ? <PeriodoHorario de={p.de} ate={p.ate} className="flex-1 justify-between" /> : <span className="flex-1 text-sm leading-5 text-[#8B8B97]">Sem horário</span>}</div>
  return <div className="flex w-full flex-col gap-2 rounded-2xl border border-[#E1E7F8] bg-white px-4 py-2">
    <div className="flex items-center gap-4"><span className="min-w-0 flex-1 text-base leading-6 font-bold text-[#15161F]">{dia}</span>{acao}</div>
    <div className="flex flex-col gap-1.5">{linha('Manhã', manha)}{linha('Tarde', tarde)}</div>
  </div>
}