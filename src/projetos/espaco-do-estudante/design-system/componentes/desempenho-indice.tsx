import IconInfo from '~icons/material-symbols/info-rounded'
import { BlocoTexto, Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
// Componentes do Aluno conceito e do Índice Acadêmico no Desempenho (Figma ↳ Estudante › Desempenho: Avaliação e
// habilidades 10901, Índice Acadêmico 11217, Índice - 1º semestre 10929):
//   CartaoIndiceGeral = Card_Info_Details_Typesetting com contorno: título 16/24 Medium, Button_Icon Outlined Primary
//                       (info) e a linha do índice (14/20 Medium + Tag md).
//   PainelIndices     = Card_Info_Details_Typesetting sem contorno: título 16/24 Medium e linhas com divisória
//                       (título 16/24 Medium, apoio 12/16 #8B8B97 e Tag md).
//   CartaoHabilidade  = "Habilidade": conceito (16/24 Medium + Tag md) e texto com contorno.
//   BlocoCapacidades  = "Capacidades Socioemocionais (03)": cartões com contorno (título 16/24, situação Tag md e texto).

export function CartaoIndiceGeral({ titulo, rotulo, valor, onInfo }: { titulo: string; rotulo: string; valor: string; onInfo?: () => void }) {
  return <section className="flex flex-col gap-4 rounded-xl border border-[#E1E7F8] bg-white p-4">
    <div className="flex items-center gap-2">
      <h2 className="min-w-0 flex-1 text-base leading-6 !font-medium tracking-[0.2px] !text-[#15161F]">{titulo}</h2>
      {onInfo && <button type="button" aria-label="Informação importante" onClick={onInfo} className="grid size-[30px] shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] active:bg-[#F2F4F6]"><IconInfo className="size-[18px]" /></button>}
    </div>
    <div className="flex items-center gap-4 rounded-xl border border-[#E1E7F8] px-4 py-3"><span className="min-w-0 flex-1 text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F]">{rotulo}</span><Etiqueta tamanho="md">{valor}</Etiqueta></div>
  </section>
}

export function PainelIndices({ titulo, linhas }: { titulo: string; linhas: { titulo: string; apoio?: string; valor: string }[] }) {
  return <section className="flex flex-col gap-4 rounded-xl bg-white p-4">
    <h2 className="text-base leading-6 !font-medium tracking-[0.2px] !text-[#15161F]">{titulo}</h2>
    <div className="flex flex-col rounded-xl border border-[#E1E7F8] [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">
      {linhas.map((l) => <div key={l.titulo} className="flex items-center gap-4 px-4 py-3">
        <span className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="text-base leading-6 font-medium tracking-[0.2px] text-[#15161F]">{l.titulo}</span>{l.apoio && <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{l.apoio}</span>}</span>
        <Etiqueta tamanho="md">{l.valor}</Etiqueta>
      </div>)}
    </div>
  </section>
}

export function CartaoHabilidade({ titulo = 'Habilidade', rotuloConceito = 'Conceito', conceito, esquema = 'positivo', texto }: { titulo?: string; /** App (grade_details_list_item): "Conceito 1", "Conceito 2"… quando a avaliação tem várias habilidades. */ rotuloConceito?: string; conceito: string; esquema?: EsquemaEtiqueta; texto: string }) {
  return <section className="flex flex-col gap-4 rounded-xl bg-white p-4">
    <h2 className="text-base leading-6 !font-medium tracking-[0.2px] !text-[#15161F]">{titulo}</h2>
    <div className="flex items-center gap-4 rounded-xl border border-[#E1E7F8] px-4 py-3"><span className="min-w-0 flex-1 text-base leading-6 font-medium tracking-[0.2px] text-[#15161F]">{rotuloConceito}</span><Etiqueta tamanho="md" esquema={esquema}>{conceito}</Etiqueta></div>
    <BlocoTexto>{texto}</BlocoTexto>
  </section>
}

export type Capacidade = { titulo: string; situacao: string; esquema: EsquemaEtiqueta; texto: string; data?: string }
// `plano` = Figma Modal sheet - Níveis de desempenho: sem o contorno externo, direto sobre a folha branca; `data` aparece abaixo do título.
export function BlocoCapacidades({ titulo = 'Capacidades Socioemocionais', capacidades, plano, total = capacidades.length }: { titulo?: string; capacidades: Capacidade[]; plano?: boolean; /** Total no título quando a lista está paginada. */ total?: number }) {
  return <section className={plano ? 'flex flex-col gap-3' : 'flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white p-3'}>
    <h2 className="flex items-center gap-1"><span className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">{titulo}</span><span className="text-xs leading-4 font-bold tracking-[0.4px] text-[#5C5B5B]">({String(total).padStart(2, '0')})</span></h2>
    {capacidades.map((c, i) => <article key={i} className="flex flex-col gap-4 rounded-xl border border-[#E1E7F8] bg-white p-4">
      <div className="flex items-center gap-3"><div className="flex min-w-0 flex-1 flex-col gap-1"><p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{c.titulo}</p>{c.data && <p className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{c.data}</p>}</div><Etiqueta tamanho="md" esquema={c.esquema}>{c.situacao}</Etiqueta></div>
      <BlocoTexto>{c.texto}</BlocoTexto>
    </article>)}
  </section>
}
