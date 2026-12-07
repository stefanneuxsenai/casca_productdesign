import type { ReactNode } from 'react'
import IconInfo from '~icons/material-symbols/info-rounded'
import IconCrachaPessoa from '~icons/material-symbols/assignment-ind-rounded'
import { IconeCirculo } from '../icones/icone-educa'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
import { CaixaValores } from './desempenho-aac'
import { DocumentoAnexado } from './campos'
import { DicaRica } from './flutuantes'
// Componentes do Jovem Aprendiz no Desempenho (Figma ↳ Estudante › Desempenho: boletin 10453, Fichas Avaliativas 10464,
// Ocorrências 10780):
//   CartaoEmpresa = Card_Top_Info_Details Type=Registered information: empresa 16/24 Bold, monitor com Icon_Circle
//                   secundário (assignment_ind) e linhas rótulo #8B8B97 / valor 12/16 Medium.
//   CartaoFicha   = Card_Info_File_Typesetting Type=Evaluation sheet: título 16/24, situação (Tag md), "Ver arquivo",
//                   caixa de valores, descrição e arquivo anexado opcionais.
export function CartaoEmpresa({ empresa, monitor, linhas }: { empresa: string; monitor: string; linhas: { rotulo: string; valor: string }[] }) {
  return <section className="flex flex-col gap-3 rounded-lg bg-white p-3">
    <div className="flex flex-col gap-2">
      <p className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{empresa}</p>
      <p className="flex items-center gap-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><IconeCirculo icone={IconCrachaPessoa} estilo="secundario" tamanho="sm" />Monitor: {monitor}</p>
    </div>
    <dl className="flex flex-col gap-3 text-xs leading-4">{linhas.map((l) => <div key={l.rotulo} className="flex items-center justify-between gap-0.5"><dt className="tracking-[0.4px] text-[#8B8B97]">{l.rotulo}</dt><dd className="text-right font-medium tracking-[0.5px] text-[#15161F]">{l.valor}</dd></div>)}</dl>
  </section>
}

export function CartaoFicha({ titulo, situacao, esquema, linhas, onVerArquivo, rotuloArquivo = 'Ver arquivo', descricao, arquivo, comBorda = true, dica }: {
  titulo: string
  situacao: string
  esquema: EsquemaEtiqueta
  linhas: { rotulo: string; valor: string; empilhado?: boolean }[]
  onVerArquivo?: () => void
  rotuloArquivo?: string
  descricao?: ReactNode
  arquivo?: { nome: string; tamanho: string }
  comBorda?: boolean
  /** Botão de informação ao lado do título que abre uma dica (Tooltip EducaUI). */
  dica?: ReactNode
}) {
  return <article className={comBorda ? 'flex flex-col gap-2 rounded-xl border border-[#E1E7F8] bg-white px-4 py-3' : 'flex flex-col gap-2 rounded-xl bg-white px-4 py-3'}>
    <div className="flex flex-col gap-1">
      <div className="flex items-start gap-3"><p className="min-w-0 flex-1 text-base leading-6 tracking-[0.5px] text-[#15161F]">{titulo}</p>{dica && <DicaRica lado="bottom" alinhar="end" descricao={dica}><button type="button" aria-label="Informação importante" className="grid size-[30px] shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] active:bg-[#F2F4F6]"><IconInfo className="size-[18px]" aria-hidden /></button></DicaRica>}</div>
      <div className="flex items-center justify-between gap-4"><Etiqueta tamanho="md" esquema={esquema}>{situacao}</Etiqueta>{onVerArquivo && <button type="button" onClick={onVerArquivo} className="text-xs leading-4 tracking-[0.4px] text-[var(--edu-p-600)]">{rotuloArquivo}</button>}</div>
    </div>
    <CaixaValores linhas={linhas} />
    {descricao && <div className="flex flex-col gap-1 rounded-xl border border-[#E1E7F8] p-3"><p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">Descrição</p><div className="text-sm leading-5 tracking-[0.3px] text-[#15161F]">{descricao}</div></div>}
    {arquivo && <DocumentoAnexado nome={arquivo.nome} tamanho={arquivo.tamanho} />}
  </article>
}
