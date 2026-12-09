import { useRef, useState, type ReactNode } from 'react'
import { Popover } from '@base-ui/react/popover'
import IconSeta from '~icons/material-symbols/arrow-drop-down-rounded'
import IconBaixar from '~icons/material-symbols/download-rounded'
import { cn } from '@/lib/utils'
import { AbasPilula } from './abas'
import { DocumentoAnexado } from './campos'
import { BotaoContorno } from './desempenho-conteudo'
import { FolhaModal } from './folha-modal'

// Entrar em contato (Figma ↳ Estudante › Central de Ajuda - Novo: 49379 e variantes por setor, perfis 49836):
//   CampoSelecaoAjuda / MenuSelecaoAjuda = Text_Field_Search: #F2F4F6, raio 8, padding 8 12, 48px; vazio: o rótulo 16/24 faz de
//                          placeholder; preenchido: rótulo 12/16 em cima e o valor 16/24 embaixo; arrow_drop_down 24. O menu
//                          (Dropdown) é #F2F4F6, raio 4, padding 8 0, sombra Elevation 2, com itens de 16/24 (+ apoio 14/20
//                          #444655 nos setores) e, no Assunto, a linha "Outros" com o campo "Digite aqui...".
//   FolhaSelecaoMatricula = [template] ModalSheet - Types_Matrícula: "Seleção de matrícula", filtros em pílula (Todos,
//                          Matriculado, Concluinte…) e a lista curso 16/24 + "Matrícula - nº" 12/16.
//   AnexoContato          = Inserir Anexo (opcional): título 16/24 Bold e Upload_File (borda #E1E7F8, raio 12, padding 16) com o
//                          botão "Escolher arquivo", os formatos e o limite de 2 MB (valida de verdade).
//   BarraEnviarAjuda      = {local} Botton bar - salvar com o botão "Enviar" (cinza enquanto faltam campos).

const classeCampo = 'flex min-h-12 w-full items-center gap-3 rounded-lg bg-[#F2F4F6] px-3 py-2 text-left disabled:opacity-60'
function ConteudoCampo({ rotulo, valor }: { rotulo: string; valor?: string }) {
  return <>
    <span className="flex min-w-0 flex-1 flex-col">
      {valor
        ? <><span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{rotulo}</span><span className="truncate text-base leading-6 tracking-[0.5px] text-[#15161F]">{valor}</span></>
        : <span className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{rotulo}</span>}
    </span>
    <IconSeta className="size-6 shrink-0 text-[#444655]" aria-hidden />
  </>
}

export function CampoSelecaoAjuda({ rotulo, valor, onClick, desativado }: { rotulo: string; valor?: string; onClick?: () => void; desativado?: boolean }) {
  return <button type="button" disabled={desativado} onClick={onClick} aria-haspopup="dialog" className={classeCampo}><ConteudoCampo rotulo={rotulo} valor={valor} /></button>
}

export function MenuSelecaoAjuda({ rotulo, valor, desativado, children }: { rotulo: string; valor?: string; desativado?: boolean; children: (fechar: () => void) => ReactNode }) {
  const [aberto, setAberto] = useState(false)
  const lista = useRef<HTMLDivElement>(null)
  return <Popover.Root open={aberto} onOpenChange={setAberto}>
    <Popover.Trigger disabled={desativado} className={classeCampo}><ConteudoCampo rotulo={rotulo} valor={valor} /></Popover.Trigger>
    <Popover.Portal>
      <Popover.Positioner side="bottom" align="start" sideOffset={4} className="z-50">
        <Popover.Popup ref={lista} initialFocus={lista} data-slot="menu-selecao-ajuda" className="max-h-[320px] w-[var(--anchor-width)] max-w-[calc(100vw-32px)] overflow-y-auto rounded bg-[#F2F4F6] py-2 shadow-(--edu-elevacao-2) outline-none">
          <div role="listbox" aria-label={rotulo}>{children(() => setAberto(false))}</div>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
}

export function ItemMenuAjuda({ rotulo, apoio, selecionado, onClick }: { rotulo: string; apoio?: string; selecionado?: boolean; onClick: () => void }) {
  return <button type="button" role="option" aria-selected={!!selecionado} onClick={onClick} className={cn('flex w-full flex-col px-3 py-2 text-left active:bg-[#15161F]/[0.08]', selecionado && 'bg-[#15161F]/[0.06]')}>
    <span className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{rotulo}</span>
    {apoio && <span className="text-sm leading-5 tracking-[0.25px] text-[#444655]">{apoio}</span>}
  </button>
}

/** Linha "Outros" do menu de Assunto: Text_Field_Basic "Digite aqui..."; Enter confirma o texto digitado. */
export function LinhaOutrosAjuda({ onConfirmar }: { onConfirmar: (texto: string) => void }) {
  const [texto, setTexto] = useState('')
  return <form className="flex flex-col px-4 py-1" onSubmit={(e) => { e.preventDefault(); if (texto.trim()) onConfirmar(texto.trim()) }}>
    <label className="flex flex-col gap-0.5 py-1">
      <span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">Outros</span>
      <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Digite aqui..." maxLength={60} enterKeyHint="done" className="bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#444655]" />
    </label>
  </form>
}

export type MatriculaAjuda = { id: string; curso: string; numero: string; situacao: string }
const filtros = ['Todos', 'Matriculado', 'Concluinte', 'Evadido', 'Trancado', 'Não Concluinte']
export function FolhaSelecaoMatricula({ aberto, onFechar, matriculas, onEscolher, rotulo = 'Seleção de matrícula' }: { aberto: boolean; onFechar: () => void; matriculas: MatriculaAjuda[]; onEscolher: (m: MatriculaAjuda) => void; rotulo?: string }) {
  const [filtro, setFiltro] = useState('Todos')
  const lista = matriculas.filter((m) => filtro === 'Todos' || m.situacao === filtro)
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo={rotulo} divisoria className="rounded-t-2xl">
    <div className="min-h-[300px] pb-4">
      <div className="px-4 py-3"><AbasPilula rotulo="Situação da matrícula" valor={filtro} onChange={setFiltro} abas={filtros.map((f) => ({ id: f, rotulo: f }))} /></div>
      {lista.length === 0 && <p className="px-4 py-3 text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhuma matrícula nesta situação.</p>}
      <ul className="flex flex-col">{lista.map((m) => <li key={m.id}><button type="button" onClick={() => onEscolher(m)} className="flex w-full flex-col px-4 py-2 text-left active:bg-[#F2F4F6]">
        <span className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{m.curso}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">Matrícula - {m.numero}</span>
      </button></li>)}</ul>
    </div>
  </FolhaModal>
}

export const formatosAnexo = ['doc', 'docx', 'rtf', 'txt', 'pdf', 'wps', 'jpg', 'jpeg', 'png', 'odt', 'ods', 'xls', 'xlsx']
const limiteAnexo = 2 * 1024 * 1024
const tamanhoTexto = (b: number) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1).replace('.', ',')} MB`)
export type ArquivoContato = { nome: string; tamanho: string }
export function AnexoContato({ arquivos, onChange, maximo = 3 }: { arquivos: ArquivoContato[]; onChange: (a: ArquivoContato[]) => void; maximo?: number }) {
  const entrada = useRef<HTMLInputElement>(null)
  const [erros, setErros] = useState<string[]>([])
  const escolher = (lista: FileList | null) => {
    const novos: ArquivoContato[] = []
    const problemas: string[] = []
    for (const f of [...(lista ?? [])]) {
      const ext = f.name.split('.').pop()?.toLowerCase() ?? ''
      if (!formatosAnexo.includes(ext)) problemas.push(`"${f.name}": formato não permitido.`)
      else if (f.size > limiteAnexo) problemas.push(`"${f.name}": maior que 2 MB.`)
      else novos.push({ nome: f.name, tamanho: tamanhoTexto(f.size) })
    }
    if (arquivos.length + novos.length > maximo) problemas.push(`Máximo de ${maximo} arquivos.`)
    setErros(problemas)
    onChange([...arquivos, ...novos].slice(0, maximo))
  }
  return <section className="flex flex-col gap-3">
    <h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Inserir Anexo (opcional)</h2>
    <div className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] p-4">
      <input ref={entrada} type="file" multiple className="sr-only" tabIndex={-1} accept={formatosAnexo.map((e) => `.${e}`).join(',')} onChange={(e) => { escolher(e.target.files); e.target.value = '' }} />
      <BotaoContorno className="w-full" icone={<IconBaixar aria-hidden />} disabled={arquivos.length >= maximo} onClick={() => entrada.current?.click()}>Escolher arquivo</BotaoContorno>
      <p className="text-center text-xs leading-4 font-medium tracking-[0.4px] text-[#8B8B97]">Devem ser enviados arquivos nos formatos: doc, docx, rtf, txt, pdf, wps, jpg, jpeg, png, odt, ods, xls, xlsx. Tamanho máximo permitido é de 2 MB</p>
      {erros.length > 0 && <ul role="alert" className="flex flex-col gap-0.5 text-xs leading-4 tracking-[0.4px] text-[#D41F1F]">{erros.map((e) => <li key={e}>{e}</li>)}</ul>}
      {arquivos.length > 0 && <div className="flex flex-col gap-1.5">{arquivos.map((a, i) => <DocumentoAnexado key={`${a.nome}-${i}`} nome={a.nome} tamanho={a.tamanho} onRemover={() => onChange(arquivos.filter((_, j) => j !== i))} />)}</div>}
    </div>
  </section>
}

export function BarraEnviarAjuda({ onEnviar, desativado }: { onEnviar: () => void; desativado?: boolean }) {
  return <div className="bg-white px-2.5 py-2">
    <button type="button" disabled={desativado} onClick={onEnviar} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#1A1B23]/[0.12] disabled:text-[#15161F]/40">Enviar</button>
  </div>
}
