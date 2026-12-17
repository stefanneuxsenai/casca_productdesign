import { useContext, useEffect, useRef, useState } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import IconAvancar from '~icons/material-symbols/arrow-forward-ios-rounded'
import IconCheck from '~icons/material-symbols/check-rounded'
import IconFechar from '~icons/material-symbols/close-small-rounded'
import IconVer from '~icons/material-symbols/visibility-rounded'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconBaixar from '~icons/material-symbols/download-rounded'
import { Ilustracao } from '../ilustracoes/ilustracao'
import { ModoDesktop } from './modo-desktop'
import { DocumentoAnexado } from './campos'
import { FolhaModal } from './folha-modal'
import IconPessoa from '~icons/material-symbols/person-rounded'
import IconEscola from '~icons/material-symbols/school-rounded'
import { IconeCirculo } from '../icones/icone-educa'
import { BotaoContorno, Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
// Componentes da Pendência de Documentação (Figma ↳ Estudante › Pendência de Documentação - NOVO, nó 96862:77121):
//   CabecalhoTela        = Header_Destaque_Tela: ícone 48px, título 22/28 e descrição 12/16 (fundo da tela).
//   CartaoCursoPendencia = Card_Course_Type_Status: situação (Tag sm), curso 16/24 Bold, divisória e "Matrícula:".
//   CabecalhoCursoDoc    = Header_Course_Performance sem abas: curso 22/28 Bold, matrícula (person) e tipo (school).
//   CartaoDocumento      = List_UC_Item_Info: contorno, raio 8, título 14/20, situação, seta na cor principal e o
//                          aviso "Documento reprovado" (Alert_Action #FFEBEB com contador vermelho).
export const esquemaDocumento: Record<string, EsquemaEtiqueta> = { Pendente: 'aviso', 'Em análise': 'info', Aprovado: 'positivo', Aprovada: 'positivo', Concluído: 'positivo' }

export function CabecalhoTela({ icone, titulo, descricao }: { icone: string; titulo: string; descricao: string }) {
  return <header className="flex flex-col items-center gap-4 px-4 pb-4 text-center">
    <img src={icone} alt="" className="size-12" />
    <div className="flex flex-col gap-2"><h1 className="text-[22px] leading-7 !font-normal !text-[#15161F]">{titulo}</h1><p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{descricao}</p></div>
  </header>
}

export function CartaoCursoPendencia({ situacao, esquema, curso, matricula, onClick, etiquetaAoLado }: { situacao: string; esquema: EsquemaEtiqueta; curso: string; matricula: string; onClick?: () => void; /** Desktop (Figma Pendente): a etiqueta fica à direita do curso; nas outras abas, acima dele. */ etiquetaAoLado?: boolean }) {
  return <button type="button" onClick={onClick} className="flex w-full flex-col rounded-xl bg-white px-4 py-3 text-left hover:bg-[#F8FAFC] active:bg-[#F8FAFC]">
    {etiquetaAoLado ? <span className="flex items-center justify-between gap-3 pb-2"><span className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{curso}</span><Etiqueta esquema={esquema}>{situacao}</Etiqueta></span> : <span className="flex flex-col gap-1 pb-2"><Etiqueta esquema={esquema}>{situacao}</Etiqueta><span className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{curso}</span></span>}
    <span className="flex gap-1 border-t border-[#E1E7F8] pt-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><span>Matrícula:</span><span>{matricula}</span></span>
  </button>
}

export function CabecalhoCursoDoc({ curso, matricula, tipo }: { curso: string; matricula: string; tipo: string }) {
  const linha = (icone: typeof IconPessoa, texto: string) => <span className="flex h-6 items-center gap-2"><IconeCirculo icone={icone} estilo="brand" tamanho="sm" /><span className="text-xs leading-4 font-medium tracking-[0.5px] text-white">{texto}</span></span>
  return <div className="flex flex-col gap-2 bg-[var(--edu-p-600)] px-4 pt-[21px] pb-4 text-white">
    <p className="text-[22px] leading-7 font-bold">{curso}</p>
    <div className="flex flex-col gap-1.5">{linha(IconPessoa, matricula)}{linha(IconEscola, tipo)}</div>
  </div>
}

export function CartaoDocumento({ titulo, situacao, reprovacoes, onClick, desktop }: { titulo: string; situacao: string; /** Quantas vezes o documento foi reprovado (mostra o aviso). */ reprovacoes?: number; onClick?: () => void; /** Desktop (Figma): título à esquerda e a situação ao lado da seta. */ desktop?: boolean }) {
  return <button type="button" onClick={onClick} className="flex w-full flex-col gap-2 rounded-lg border border-[#E1E7F8] bg-white px-4 py-2 text-left hover:bg-[#F8FAFC] active:bg-[#F8FAFC]">
    <span className="flex w-full items-center gap-2">
      {desktop ? <><span className="min-w-0 flex-1 text-sm leading-5 tracking-[0.25px] text-[#15161F]">{titulo}</span><Etiqueta esquema={esquemaDocumento[situacao] ?? 'neutro'}>{situacao}</Etiqueta></>
        : <span className="flex min-w-0 flex-1 flex-col gap-1.5"><span className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{titulo}</span><Etiqueta esquema={esquemaDocumento[situacao] ?? 'neutro'}>{situacao}</Etiqueta></span>}
      <span aria-hidden className="grid size-[30px] shrink-0 place-items-center text-[var(--edu-p-600)]"><IconAvancar className="size-[18px]" /></span>
    </span>
    {!!reprovacoes && <span className="flex items-center gap-2 rounded-lg bg-[#FFEBEB] px-2 py-1 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
      <span className="grid h-4 min-w-4 place-items-center rounded-full bg-[#D41F1F] px-1 text-[11px] leading-4 font-medium text-white">{reprovacoes}</span>Documento reprovado
    </span>}
  </button>
}

// ── Detalhe do documento (Doc Pendente 2 77182 / 3 77312 / 3.1 77446 / 77379; folhas 77168, 77175, 77560) ──
export type EventoStatus = { id: string; titulo: string; quando: string; autor: string; tipo: 'ok' | 'reprovado'; atual?: boolean; detalhe?: { titulo: string; data: string; novoTipo?: string; justificativa?: string; arquivo: string } }
/** Histórico de status (Line_Status_Step_Item): marcador 24px rosa com check, reprovado vermelho com X e o atual
 *  reprovado com anel; linha #E1E7F8 entre os passos; "Ver mais / Ver menos" mostra todos (3 por padrão); o olho abre
 *  o detalhe do evento. */
export function LinhaDoTempoStatus({ eventos, onVer }: { eventos: EventoStatus[]; onVer: (e: EventoStatus) => void }) {
  const [todos, setTodos] = useState(false)
  const desktop = useContext(ModoDesktop)
  const lista = todos ? eventos : eventos.slice(0, 3)
  const mais = eventos.length > 3
  return <section className="flex flex-col gap-2 rounded-xl border border-[#E1E7F8] bg-white px-4 py-3">
    <div className="flex items-center justify-between gap-2">
      <h3 className="text-sm leading-5 !font-bold tracking-[0.1px] !text-[#15161F]">Histórico de status</h3>
      <button type="button" disabled={!mais} onClick={() => setTodos((v) => !v)} className="text-xs leading-4 font-medium tracking-[0.5px] text-[var(--edu-p-600)] disabled:text-[#8B8B97]">{todos ? 'Ver menos' : 'Ver mais'}</button>
    </div>
    <ol className="flex flex-col">{lista.map((e, i) => <li key={e.id} className="relative flex items-center gap-2 py-1">
      {i < lista.length - 1 && <span aria-hidden className="absolute top-[30px] bottom-[-14px] left-[11.5px] w-px bg-[#E1E7F8]" />}
      <span aria-hidden className={cn('relative z-10 grid size-6 shrink-0 place-items-center rounded-full', e.tipo === 'reprovado' ? (e.atual ? 'border-2 border-[#D41F1F] bg-white' : 'bg-[#D41F1F] text-white') : 'bg-[#F86EAB] text-white')}>
        {e.tipo === 'reprovado' ? (e.atual ? <span className="size-2 rounded-full bg-[#D41F1F]" /> : <IconFechar className="size-4" />) : <IconCheck className="size-3" />}
      </span>
      {desktop
        ? <span className="ml-1 flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 text-xs leading-4 text-[#15161F]"><span className="text-sm leading-5 font-medium tracking-[0.1px]">{e.titulo}</span><span className="tracking-[0.4px]">• {e.quando} • {e.autor}</span></span>
        : <span className="ml-1 flex min-w-0 flex-1 flex-col gap-1 text-xs leading-4 text-[#15161F]"><span className="font-medium tracking-[0.5px]">{e.titulo}</span><span className="tracking-[0.4px]">{e.quando} • {e.autor}</span></span>}
      {e.detalhe && <button type="button" onClick={() => onVer(e)} aria-label={`Ver ${e.titulo}`} className="grid size-[30px] shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] active:bg-[#F2F4F6]"><IconVer className="size-[18px]" /></button>}
    </li>)}</ol>
  </section>
}

/** Modal sheet - Histórico de status: evento (título, responsável), data (e o novo tipo), justificativa e arquivo. */
export function FolhaHistoricoStatus({ evento, onFechar }: { evento?: EventoStatus; onFechar: () => void }) {
  const [ultimo, setUltimo] = useState(evento)
  if (evento && evento !== ultimo) setUltimo(evento)
  const d = ultimo?.detalhe
  return <FolhaModal aberto={!!evento} onFechar={onFechar} titulo="Histórico de status" divisoria className="rounded-t-2xl">
    {d && ultimo && <div className="p-4 pb-6"><article className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white p-4">
      <div className="flex flex-col gap-1"><p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{d.titulo}</p><p className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{ultimo.autor}</p></div>
      <dl className="flex flex-col gap-2 rounded-lg bg-[#F2F4F6] p-2 text-xs leading-4">
        <div className="flex items-center justify-between"><dt className="tracking-[0.4px] text-[#444655]">Data</dt><dd className="font-medium tracking-[0.5px] text-[#15161F]">{d.data}</dd></div>
        {d.novoTipo && <div className="flex items-center justify-between"><dt className="tracking-[0.4px] text-[#444655]">Novo tipo </dt><dd className="font-medium tracking-[0.5px] text-[#15161F]">{d.novoTipo}</dd></div>}
      </dl>
      {d.justificativa && <div className="flex flex-col gap-1 rounded-xl border border-[#E1E7F8] p-3"><p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">Justificativa</p><p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{d.justificativa}</p></div>}
      <DocumentoAnexado nome={d.arquivo} tamanho="100 MB" />
    </article></div>}
  </FolhaModal>
}

/** Campo "Selecione o tipo" (Text_Field_Search Fill) com o menu Dropdown - Tipo do documento (#F2F4F6, raio 4). */
export function SelecaoTipo({ valor, opcoes, onChange, desativado }: { valor?: string; opcoes: string[]; onChange: (v: string) => void; desativado?: boolean }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!aberto) return
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberto(false) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])
  return <div ref={caixa} className="relative">
    <button type="button" disabled={desativado} aria-haspopup="listbox" aria-expanded={aberto} onClick={() => setAberto((v) => !v)} className="flex h-12 w-full items-center gap-3 rounded-lg bg-[#F2F4F6] px-3 text-left disabled:opacity-60">
      <span className={cn('min-w-0 flex-1 truncate text-base leading-6 tracking-[0.5px]', desativado ? 'text-[#8B8B97]' : 'text-[#15161F]')}>{valor ?? 'Selecione o tipo'}</span>
      <IconSeta className="size-6 shrink-0 text-[#444655]" aria-hidden />
    </button>
    {aberto && <ul role="listbox" aria-label="Tipo do documento" className="absolute inset-x-0 top-full z-20 mt-1 rounded bg-[#F2F4F6] py-2 shadow-(--edu-elevacao-2)">
      {opcoes.map((o) => <li key={o}><button type="button" role="option" aria-selected={o === valor} onClick={() => { onChange(o); setAberto(false) }} className="flex h-10 w-full items-center px-3 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#15161F]/[0.08]">{o}</button></li>)}
    </ul>}
  </div>
}

/** "Escolher arquivo" (Dropzone): botão com contorno, formatos 11/16 e os arquivos anexados (até 3) com remover. */
export function EscolherArquivos({ arquivos, onChange, desativado, maximo = 3 }: { arquivos: { nome: string; tamanho: string }[]; onChange: (a: { nome: string; tamanho: string }[]) => void; desativado?: boolean; maximo?: number }) {
  const entrada = useRef<HTMLInputElement>(null)
  const tamanho = (b: number) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1).replace('.', ',')} MB`)
  return <div className="flex flex-col gap-3">
    <input ref={entrada} type="file" multiple className="sr-only" tabIndex={-1} accept=".doc,.docx,.pdf,.jpg,.jpeg,.png,.zip,.rar,.xls,.xlsx" onChange={(e) => { const f = [...(e.target.files ?? [])].map((x) => ({ nome: x.name, tamanho: tamanho(x.size) })); onChange([...arquivos, ...f].slice(0, maximo)); e.target.value = '' }} />
    <BotaoContorno className="w-full" icone={<IconBaixar aria-hidden />} disabled={desativado || arquivos.length >= maximo} onClick={() => entrada.current?.click()}>Escolher arquivo</BotaoContorno>
    <p className="text-center text-[11px] leading-4 font-medium tracking-[0.5px] text-[#8B8B97]">Formatos aceitos: doc, docx, pdf, jpg, jpeg, png, zip, rar, xls, xlsx. Tamanho máximo: 20MB. Máximo de 3 arquivos selecionados</p>
    {arquivos.length > 0 && <div className="flex flex-col gap-1.5">{arquivos.map((a, i) => <DocumentoAnexado key={i} nome={a.nome} tamanho={a.tamanho} onRemover={() => onChange(arquivos.filter((_, j) => j !== i))} />)}</div>}
  </div>
}

/** Modal - Alerta de reprovação (77516): Feedback_Negative, "Documento reprovado", justificativa e OK. */
export function DialogoReprovacao({ aberto, onFechar, justificativa }: { aberto: boolean; onFechar: () => void; justificativa: string }) {
  const caixa = useRef<HTMLDivElement>(null)
  const desktop = useContext(ModoDesktop)
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="dialogo-reprovacao"
        className={cn('fixed top-1/2 left-1/2 z-50 flex max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-xl bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95', desktop ? 'w-[432px]' : 'w-[328px]')}>
        <Ilustracao nome="feedback-negativo" tamanho={72} />
        <DialogPrimitive.Title className="w-full text-center text-[22px] leading-7 !font-bold !text-[#15161F]">Documento reprovado</DialogPrimitive.Title>
        <div className="flex w-full flex-col gap-0.5 rounded-lg bg-[#F2F4F6] p-2 text-xs leading-4"><p className="tracking-[0.4px] text-[#444655]">Justificativa</p><p className="font-medium tracking-[0.5px] text-[#15161F]">{justificativa}</p></div>
        <BotaoContorno className="w-full" onClick={onFechar}>OK</BotaoContorno>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}