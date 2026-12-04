import type { ReactNode } from 'react'
import { ChevronDown } from '@/components/icons'
import { cn } from '@/lib/utils'
import { AvatarEdu } from './avatar'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'

// Cards de Desempenho, cursos e solicitações (Figma Cards): cartões brancos de raio 12, título 14 Medium ou 16 Bold `#15161F`, apoio 12 `#8B8B97`,
// contorno `#E1E7F8` nas caixas internas. Etiquetas pela `Etiqueta` (Tag_Basic).

/** Card_Collapsible_UC_Action_Status_Title-Desktop: unidade curricular com título 16 Bold, etiqueta de situação e seta; aberto mostra `children`. */
export function CartaoUcColapsavel({ titulo, situacao, esquema = 'info', aberto, onAlternar, children }: { titulo: string; situacao?: string; esquema?: EsquemaEtiqueta; aberto?: boolean; onAlternar?: () => void; children?: ReactNode }) {
  return <section className="w-full rounded-xl bg-white">
    <button type="button" onClick={onAlternar} aria-expanded={!!aberto} className="flex w-full items-center gap-4 px-6 py-4 text-left">
      <span className="min-w-0 flex-1 truncate text-base leading-6 font-bold text-[#15161F]">{titulo}</span>
      {situacao && <Etiqueta esquema={esquema} tamanho="lg">{situacao}</Etiqueta>}
      <ChevronDown className={cn('size-6 shrink-0 text-[#444655]', aberto && 'rotate-180')} aria-hidden />
    </button>
    {aberto && <div className="px-6 pb-4">{children}</div>}
  </section>
}

/** Card_Status_Course_Class_Number: bloco do edital (`#FFDAD2`, 12 Bold `#F86EAB`) e, ao lado, etiqueta, nome do curso 14 Medium e turma 12 `#8B8B97`. */
export function CartaoCursoTurma({ edital, etiqueta, esquema = 'marca', curso, turma, onClick }: { edital: string; etiqueta?: string; esquema?: EsquemaEtiqueta; curso: string; turma?: string; onClick?: () => void }) {
  const corpo = <>
    <span className="grid min-w-[73px] shrink-0 place-items-center rounded-lg bg-[#FFDAD2] p-4 text-xs leading-4 font-bold text-[#F86EAB]">{edital}</span>
    <span className="flex min-w-0 flex-1 flex-col justify-center gap-1">{etiqueta && <Etiqueta esquema={esquema}>{etiqueta}</Etiqueta>}<span className="text-sm leading-5 font-medium text-[#15161F]">{curso}</span>{turma && <span className="text-xs leading-4 text-[#8B8B97]">{turma}</span>}</span>
  </>
  const classes = 'flex w-full gap-3 rounded-xl bg-white p-2 text-left'
  return onClick ? <button type="button" onClick={onClick} className={classes}>{corpo}</button> : <div className={classes}>{corpo}</div>
}

/** Card_Responsáve_Sliders (Visualização): avatar de 40px, responsável 14 e CPF 12, percentual em pílula `#EDEFF1` e a etiqueta de situação embaixo. */
export function CartaoResponsavelPorcentagem({ nome, cpf, porcentagem, etiqueta }: { nome: string; cpf: string; porcentagem: number; etiqueta?: string }) {
  return <article className="flex w-full flex-col gap-2 rounded-xl">
    <div className="flex items-center gap-4"><AvatarEdu letra={nome} />
      <span className="flex min-w-0 flex-1 flex-col gap-1"><span className="truncate text-sm leading-5 text-[#15161F]">{nome}</span><span className="text-xs leading-4 text-[#8B8B97]">{cpf}</span></span>
      <span className="grid size-10 place-items-center rounded-full bg-[#EDEFF1] text-xs leading-4 font-medium text-[#444655]">{porcentagem}%</span></div>
    {etiqueta && <Etiqueta esquema="marca">{etiqueta}</Etiqueta>}
  </article>
}

/** Card_History (Medicamento, Alergia, Restrição alimentar, Saída antecipada e Group): faixa de imagem de 62px (`#E1E7F8`) e o conteúdo; `titulo` 16 Bold e `linhas` em 14 (a primeira em `#15161F`, as demais `#8B8B97`). */
export function CartaoHistorico({ titulo, imagem, linhas }: { titulo: string; imagem?: ReactNode; linhas: ReactNode[] }) {
  return <article className="flex w-full rounded-xl bg-white p-2">
    <span className="grid w-[62px] shrink-0 place-items-center self-stretch rounded bg-[#E1E7F8]">{imagem ?? <AvatarEdu tamanho="bg" tipo="usuario" />}</span>
    <span className="flex min-w-0 flex-1 flex-col gap-1 py-0 pr-2 pl-4"><span className="text-base leading-6 font-bold text-[#15161F]">{titulo}</span>{linhas.map((l, i) => <span key={i} className={cn('text-sm leading-5', i === 0 ? 'text-[#15161F]' : 'text-[#8B8B97]')}>{l}</span>)}</span>
  </article>
}

/** Card_Request_Number_Status (Mobile): etiquetas de situação e número, serviço 16 Bold e a caixa com contorno `#E1E7F8` (raio 8) com as linhas Contato e Solicitado em. */
export function CartaoSolicitacao({ situacao, esquema = 'aviso', numero, servico, linhas }: { situacao: string; esquema?: EsquemaEtiqueta; numero?: string; servico: string; linhas: { rotulo: string; valor: string }[] }) {
  return <article className="w-full overflow-hidden rounded-xl bg-white">
    <header className="flex flex-col gap-1.5 px-3 pt-3 pb-2"><span className="flex items-center gap-1.5"><Etiqueta esquema={esquema}>{situacao}</Etiqueta>{numero && <Etiqueta esquema="neutro" variante="terciario">{numero}</Etiqueta>}</span><span className="text-base leading-6 font-bold text-[#15161F]">{servico}</span></header>
    <div className="px-3 pb-3"><div className="flex flex-col gap-2 rounded-lg border border-[#E1E7F8] p-2">{linhas.map((l) => <span key={l.rotulo} className="flex gap-1.5 text-xs leading-4"><span className="shrink-0 text-[#8B8B97]">{l.rotulo}</span><span className="min-w-0 truncate font-medium text-[#15161F]">{l.valor}</span></span>)}</div></div>
  </article>
}

/** Card_Register Info_Selectable: cartão com contorno `#E1E7F8` (raio 12), cabeçalho de 40px com seletor de 22px; selecionado mostra `children` (informações do registro). */
export function CartaoRegistroSelecionavel({ titulo, selecionado, onChange, children }: { titulo: ReactNode; selecionado?: boolean; onChange?: () => void; children?: ReactNode }) {
  return <section className="w-full overflow-hidden rounded-xl border border-[#E1E7F8] bg-white">
    <button type="button" role="checkbox" aria-checked={!!selecionado} onClick={onChange} className={cn('flex w-full items-center gap-4 px-4 py-2 text-left', selecionado && 'border-b border-[#E1E7F8]')}>
      <span className="min-w-0 flex-1 text-sm leading-5 font-medium text-[#15161F]">{titulo}</span>
      <span aria-hidden className={cn('grid size-[22px] place-items-center rounded-[3px] border-2 text-xs text-white', selecionado ? 'border-primary bg-primary' : 'border-[#444655]')}>{selecionado && '✓'}</span>
    </button>
    {selecionado && children && <div className="flex flex-col gap-2 p-4">{children}</div>}
  </section>
}
