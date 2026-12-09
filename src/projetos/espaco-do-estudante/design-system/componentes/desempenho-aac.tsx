import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
// Componentes de AAC/TCC/Estágio do Desempenho (Figma ↳ Estudante › Desempenho › AAC/TCC/Estágio 10383, folha AAC 10408):
//   CaixaValores     = caixa #F2F4F6 (raio 8, padding 8) com linhas rótulo 12/16 #444655 e valor 12/16 Medium.
//   CartaoAac        = Card_Info_Details_Typesetting Type=Info AAC: situação, "Visualizar AAC", cargas horárias e CH faltante.
//   CartaoResultado  = Card_Info_Details_Typesetting Type=Grades: título 16/24 Medium, critérios com valor e observação.
//   CartaoArquivoAac = Card_Info_File_Typesetting Type=AAC File: atividade, código • modalidade, situação, dados do
//                      deferimento e CH realizada.
export function CaixaValores({ linhas, larguraRotulo }: { linhas: { rotulo: string; valor: string; empilhado?: boolean }[]; larguraRotulo?: number }) {
  return <dl className="flex flex-col gap-2 rounded-lg bg-[#F2F4F6] p-2 text-xs leading-4">
    {linhas.map((l) => <div key={l.rotulo} className={l.empilhado ? 'flex flex-col gap-0.5' : 'flex items-center justify-between gap-1.5'}><dt className="tracking-[0.4px] text-[#444655]" style={larguraRotulo ? { maxWidth: larguraRotulo } : undefined}>{l.rotulo}</dt><dd className={cn('font-medium tracking-[0.5px] text-[#15161F]', !l.empilhado && 'text-right')}>{l.valor}</dd></div>)}
  </dl>
}

export function CartaoAac({ titulo, situacao, linhas, faltante, excedente, onVisualizar }: { titulo: string; situacao: string; linhas: { rotulo: string; valor: string }[]; faltante: string; /** App: "CH Excedente" aparece quando a carga realizada passa da necessária. */ excedente?: string; onVisualizar?: () => void }) {
  return <section className="flex flex-col gap-4 rounded-xl bg-white p-4">
    <h2 className="text-base leading-6 font-medium tracking-[0.2px] !text-[#15161F]">{titulo}</h2>
    <div className="overflow-hidden rounded-xl border border-[#E1E7F8] bg-white">
      <div className="flex items-center justify-between gap-1.5 px-4 pt-3 pb-2">
        <Etiqueta>{situacao}</Etiqueta>
        <button type="button" onClick={onVisualizar} className="text-xs leading-4 tracking-[0.4px] text-[var(--edu-p-600)]">Visualizar AAC</button>
      </div>
      <div className="px-3 pt-1 pb-3"><CaixaValores linhas={linhas} /></div>
      <div className="flex items-center justify-between gap-2 border-t border-[#E1E7F8] px-4 pt-2 pb-3"><span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">CH Faltante</span><Etiqueta tamanho="md" esquema="marca">{faltante}</Etiqueta></div>
      {excedente && <div className="flex items-center justify-between gap-2 border-t border-[#E1E7F8] px-4 pt-2 pb-3"><span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">CH Excedente</span><Etiqueta tamanho="md" esquema="positivo">{excedente}</Etiqueta></div>}
    </div>
  </section>
}

export function CartaoResultado({ titulo, criterios, children }: { titulo: string; criterios: { rotulo: string; valor: string; esquema: EsquemaEtiqueta }[]; children?: ReactNode }) {
  return <section className="flex flex-col gap-4 rounded-xl bg-white p-4">
    <h2 className="text-base leading-6 font-medium tracking-[0.2px] !text-[#15161F]">{titulo}</h2>
    <div className="overflow-hidden rounded-xl border border-[#E1E7F8] [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">
      {criterios.map((c) => <div key={c.rotulo} className="flex items-center gap-4 px-4 py-3"><span className="min-w-0 flex-1 text-base leading-6 font-medium tracking-[0.2px] text-[#15161F]">{c.rotulo}</span><Etiqueta tamanho="md" esquema={c.esquema}>{c.valor}</Etiqueta></div>)}
    </div>
    {children}
  </section>
}

export type AtividadeAac = { titulo: string; codigo: string; modalidade: string; deferido: boolean; data: string; responsavel: string; chEquivalente: string; chRealizada: string }
export function CartaoArquivoAac({ atividade, className }: { atividade: AtividadeAac; className?: string }) {
  const a = atividade
  return <article className={cn('flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white px-4 py-3', className)}>
    <div className="flex gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{a.titulo}</p>
        <p className="flex gap-1 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]"><span>Código: {a.codigo}</span><span aria-hidden>•</span><span>{a.modalidade}</span></p>
      </div>
      <Etiqueta tamanho="md" esquema={a.deferido ? 'positivo' : 'perigo'}>{a.deferido ? 'Deferido' : 'Não Deferido'}</Etiqueta>
    </div>
    <CaixaValores linhas={[{ rotulo: 'Data de Deferimento', valor: a.data }, { rotulo: 'Responsável por Deferimento', valor: a.responsavel }, { rotulo: 'CH Equivalente', valor: a.chEquivalente }]} larguraRotulo={125} />
    <div className="flex items-center gap-3"><span className="min-w-0 flex-1 text-xs leading-4 tracking-[0.4px] text-[#15161F]">CH Realizada</span><Etiqueta esquema="marca">{a.chRealizada}</Etiqueta></div>
  </article>
}
