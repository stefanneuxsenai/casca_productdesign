import { useRef, type ComponentType, type ReactNode, type SVGProps } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import IconAvancar from '~icons/material-symbols/arrow-forward-ios-rounded'
import IconCalendario from '~icons/material-symbols/calendar-month-rounded'
import IconCracha from '~icons/material-symbols/id-card-rounded'
import IconMarcado from '~icons/material-symbols/check-small-rounded'
import { IconeCirculo } from '../icones/icone-educa'
import { Ilustracao } from '../ilustracoes/ilustracao'
import { BlocoTexto, BotaoContorno, Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
import { DocumentoAnexado } from './campos'
// Componentes do Regime Domiciliar e do Acompanhamento pedagógico no Desempenho (Figma ↳ Estudante › Desempenho:
// Regime 10793 / 10838 / 10869 / 10994, folhas 10863 e 11182; Acompanhamento 10817 / 10876 / 10942 / 10968;
// confirmações 11164, 11170 e 11176):
//   CartaoAtividade     = Card_Info_Details_Typesetting Type=Atividade - Regime domiciliar: título 16/24, responsável
//                         12/16 #8B8B97, "Detalhes" com contorno (situação, "Visualizar" e datas), descrição e arquivo.
//   CaixaDatas          = caixa #F2F4F6 (raio 8, padding 8): rótulo 12/16 #444655 e data 12/16 Medium nas pontas.
//   ItemDisciplina      = List_Info_Details com contorno (raio 12, padding 16): disciplina 16/24 Bold e seta.
//   CartaoAcompanhamento= Card_Course_Type_Status: disciplina 16/24 Bold e seta, Icon_Circle secundário com a data,
//                         situação (Tag sm) e "Criado por:" abaixo da divisória.
//   TopoRegistro        = faixa branca "Top" do registro: disciplina 16/24 Medium, situação, responsável e data de
//                         criação com ícones 16px #F86EAB.
//   CaixaCiencia        = Checkboxes (18px, raio 2, contorno #8B8B97; marcado #1932D4 com check branco) e texto 16/24.
//   DialogoConfirmacao  = Modal - confirmação: 328px, raio 12, padding 24, Feedback_Positive/Negative 72px, título
//                         22/28 Bold centralizado e "OK" (botão com contorno).

const SetaItem = () => <span aria-hidden className="grid size-[30px] shrink-0 place-items-center text-[#444655]"><IconAvancar className="size-[18px]" /></span>

export function CaixaDatas({ linhas }: { linhas: { rotulo: string; valor: string }[] }) {
  return <dl className="flex flex-col gap-2 rounded-lg bg-[#F2F4F6] p-2 text-xs leading-4">
    {linhas.map((l) => <div key={l.rotulo} className="flex items-center justify-between gap-0.5"><dt className="tracking-[0.4px] text-[#444655]">{l.rotulo}</dt><dd className="text-right font-medium tracking-[0.5px] text-[#15161F]">{l.valor}</dd></div>)}
  </dl>
}

export type AtividadeRegime = { id: string; titulo: string; responsavel: string; situacao: string; esquema: EsquemaEtiqueta; entrega: string; solicitacao?: string; arquivo?: { nome: string; tamanho: string } }
export function CartaoAtividade({ atividade, completo, onVisualizar, descricao, datas: datasProprias, className }: { atividade: AtividadeRegime; /** Mostra a data de solicitação e o arquivo (tela da atividade). */ completo?: boolean; onVisualizar?: () => void; /** Bloco "Descrição" (também fora do modo completo, ex.: instrumentos avaliativos 97018). */ descricao?: ReactNode; /** Linhas da caixa de datas no lugar de Entrega/Solicitação (ex.: "Data"). */ datas?: { rotulo: string; valor: string }[]; className?: string }) {
  const datas = datasProprias ?? [{ rotulo: 'Data de Entrega', valor: atividade.entrega }, ...(completo && atividade.solicitacao ? [{ rotulo: 'Data de Solicitação', valor: atividade.solicitacao }] : [])]
  return <article className={cn('flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white p-4', className)}>
    <div className="flex flex-col gap-1">
      <h3 className="text-base leading-6 !font-normal tracking-[0.5px] !text-[#15161F]">{atividade.titulo}</h3>
      <p className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{atividade.responsavel}</p>
    </div>
    <div className="flex flex-col rounded-xl border border-[#E1E7F8] bg-white">
      <div className="flex h-10 items-center justify-between gap-1.5 px-4 pt-3 pb-2">
        <Etiqueta esquema={atividade.esquema}>{atividade.situacao}</Etiqueta>
        {onVisualizar && <button type="button" onClick={onVisualizar} className="text-xs leading-4 tracking-[0.4px] text-[var(--edu-p-600)]">Visualizar</button>}
      </div>
      <div className="px-3 pt-1 pb-3"><CaixaDatas linhas={datas} /></div>
    </div>
    {descricao !== undefined && <BlocoTexto titulo="Descrição">{descricao}</BlocoTexto>}
    {completo && atividade.arquivo && <DocumentoAnexado nome={atividade.arquivo.nome} tamanho={atividade.arquivo.tamanho} />}
  </article>
}

/** Card_Info_Details_Typesetting Type=niveis de desempenho (instrumento avaliativo/complementar): título 16/24, tipo 12/16 #8B8B97 com "Visualizar" na mesma linha e caixa de datas direto no cartão (sem situação). */
export function CartaoInstrumento({ titulo, tipo, datas, onVisualizar, className }: { titulo: string; tipo: string; datas: { rotulo: string; valor: string }[]; onVisualizar?: () => void; className?: string }) {
  return <article className={cn('flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white p-4', className)}>
    <div className="flex flex-col gap-1">
      <h3 className="text-base leading-6 !font-normal tracking-[0.5px] !text-[#15161F]">{titulo}</h3>
      <div className="flex items-center justify-between gap-1">
        <p className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{tipo}</p>
        {onVisualizar && <button type="button" onClick={onVisualizar} className="text-xs leading-4 tracking-[0.4px] text-[var(--edu-p-600)]">Visualizar</button>}
      </div>
    </div>
    <CaixaDatas linhas={datas} />
  </article>
}export function ItemDisciplina({ titulo, onClick }: { titulo: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white p-4 text-left active:bg-[#F8FAFC]">
    <span className="min-w-0 flex-1 text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{titulo}</span><SetaItem />
  </button>
}

export function CartaoAcompanhamento({ disciplina, data, situacao, esquema, criadoPor, onClick }: { disciplina: string; data: string; situacao: string; esquema: EsquemaEtiqueta; criadoPor: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full flex-col rounded-xl bg-white px-4 py-3 text-left active:bg-[#F8FAFC]">
    <span className="flex w-full flex-col gap-1.5 pb-2">
      <span className="flex items-center gap-3"><span className="min-w-0 flex-1 text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{disciplina}</span><SetaItem /></span>
      <span className="flex items-center gap-2"><IconeCirculo icone={IconCalendario} estilo="secundario" tamanho="sm" /><span className="min-w-0 flex-1 text-xs leading-4 tracking-[0.4px] text-[#15161F]">{data}</span><Etiqueta esquema={esquema}>{situacao}</Etiqueta></span>
    </span>
    <span className="flex w-full gap-1 border-t border-[#E1E7F8] pt-2 text-xs leading-4 tracking-[0.4px] text-[#444655]"><span>Criado por:</span><span>{criadoPor}</span></span>
  </button>
}

export type LinhaTopo = { icone: ComponentType<SVGProps<SVGSVGElement>>; rotulo: string; valor: string }
/** Faixa branca "Top" de um registro: título 16/24 Medium, situação opcional e linhas com ícone 16px #F86EAB.
 *  `espacoLinhas` 8 (registro pedagógico) ou 12 (avaliação, 10901). */
export function TopoRegistro({ titulo, situacao, esquema = 'aviso', linhas, espacoLinhas = 8 }: { titulo: string; situacao?: string; esquema?: EsquemaEtiqueta; linhas: LinhaTopo[]; espacoLinhas?: 8 | 12 }) {
  return <div className="flex flex-col gap-3 bg-white px-4 py-3">
    <div className="flex items-center gap-3"><h2 className="min-w-0 flex-1 text-base leading-6 !font-medium tracking-[0.2px] !text-[#15161F]">{titulo}</h2>{situacao && <Etiqueta esquema={esquema}>{situacao}</Etiqueta>}</div>
    <dl className={cn('flex flex-col text-xs leading-4 font-medium tracking-[0.5px]', espacoLinhas === 8 ? 'gap-2' : 'gap-3')}>
      {linhas.map(({ icone: Icone, rotulo, valor }) => <div key={rotulo} className="flex items-center gap-2"><dt className="flex shrink-0 items-center gap-1 text-[#444655]"><Icone className="size-4 text-[#F86EAB]" aria-hidden />{rotulo}</dt><dd className="min-w-0 text-[#15161F]">{valor}</dd></div>)}
    </dl>
  </div>
}
/** Linhas do registro pedagógico: responsável e data de criação. */
export const linhasRegistro = (responsavel: string, criacao: string): LinhaTopo[] => [{ icone: IconCracha, rotulo: 'Resposável:', valor: responsavel }, { icone: IconCalendario, rotulo: 'Data de criação:', valor: criacao }]

export function CaixaCiencia({ marcado, onChange, desativado, children }: { marcado: boolean; onChange: (v: boolean) => void; desativado?: boolean; children: ReactNode }) {
  return <label className={cn('flex items-start gap-3', !desativado && 'cursor-pointer')}>
    <span className="relative size-6 shrink-0">
      <input type="checkbox" checked={marcado} disabled={desativado} onChange={(e) => onChange(e.target.checked)} className="peer absolute -inset-3 z-10 cursor-pointer opacity-0 disabled:cursor-default" />
      <span aria-hidden className="absolute -inset-3 rounded-full peer-active:bg-[#15161F]/10 peer-focus-visible:bg-[#15161F]/10" />
      <span aria-hidden className={cn('absolute top-[3px] left-[3px] grid size-[18px] place-items-center rounded-[2px]', marcado ? 'bg-[var(--edu-p-600)] text-white' : 'border-2 border-[#8B8B97]')}>{marcado && <IconMarcado className="size-6" />}</span>
    </span>
    <span className="min-w-0 flex-1 text-base leading-6 tracking-[0.5px] text-[#15161F]">{children}</span>
  </label>
}

export function DialogoConfirmacao({ aberto, onFechar, tipo = 'positivo', titulo, texto }: { aberto: boolean; onFechar: () => void; tipo?: 'positivo' | 'negativo'; titulo: string; /** Descrição abaixo do título (ex.: toasts do app com título e texto). */ texto?: string }) {
  const caixa = useRef<HTMLDivElement>(null)
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="dialogo-confirmacao-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="dialogo-confirmacao"
        className="fixed top-1/2 left-1/2 z-50 flex w-[328px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-xl bg-white p-6 text-center text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
        <Ilustracao nome={tipo === 'positivo' ? 'feedback-positivo' : 'feedback-negativo'} tamanho={72} />
        <DialogPrimitive.Title className="w-full text-[22px] leading-7 !font-bold !text-[#15161F]">{titulo}</DialogPrimitive.Title>
        {texto && <DialogPrimitive.Description className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{texto}</DialogPrimitive.Description>}
        <BotaoContorno className="w-full" onClick={onFechar}>OK</BotaoContorno>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
