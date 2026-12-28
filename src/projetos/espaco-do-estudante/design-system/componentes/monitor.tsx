import { useRef, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import IconSelecao from '~icons/material-symbols/arrow-drop-down-rounded'
import IconRadioMarcado from '~icons/material-symbols/radio-button-checked'
import IconRadioVazio from '~icons/material-symbols/radio-button-unchecked'
import IconArquivo from '~icons/material-symbols/description-rounded'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconBaixarArquivo from '~icons/material-symbols/download-rounded'
import IconAviso from '~icons/material-symbols/school-rounded'
import IconBusca from '~icons/material-symbols/search-rounded'
import IconAluno from '~icons/material-symbols/school-rounded'
import { Emoji } from '../icones/icone-educa'
import type { NomeEmoji } from '../icones/catalogo'
import { LinhaEstudanteCotista } from './cotistas'
import { Etiqueta } from './desempenho-conteudo'
import { FolhaModal } from './folha-modal'
import { useModoDesktop } from './modo-desktop'
import { SideSheetModal } from './sheets'
// Peças da Home do Monitor (Figma ↳ Monitor, seção Home, mobile 96800:108729 e desktop 96799:20224):
//   AvisosMonitor        = Group_Slider_Alert: cartão de 12px de raio em preto a 20% com o ícone de destaque (Icon_Highlight), o texto 14 branco e
//                          os pontos do slide (Dots_Slide, 6px, o ativo branco). Vai dentro do cabeçalho azul.
//   BlocoAcompanhamento  = Group_Home_Acompanhamento: título 16 Bold, "Ver mais" e um cartão branco (raio 12, 12/16) com uma linha por estudante
//                          (Body_Title_Tag_Cotista: avatar, nome e situação colorida). Serve ao mobile e ao desktop.
export type AvisoMonitor = { id: string; texto: string }
export function AvisosMonitor({ avisos, atual, onSelecionar, className }: { avisos: AvisoMonitor[]; atual: number; onSelecionar: (i: number) => void; className?: string }) {
  const aviso = avisos[atual]
  if (!aviso) return null
  return <div className={cn('flex flex-col items-center gap-1', className)}>
    <p role="status" className="flex w-full items-center gap-3 rounded-xl bg-black/20 p-2 text-sm leading-5 text-white">
      <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/20 [&_svg]:size-6"><IconAviso /></span>
      <span className="min-w-0 flex-1">{aviso.texto}</span>
    </p>
    <div role="tablist" aria-label="Avisos" className="flex items-center gap-1 py-1">
      {avisos.map((a, i) => <button key={a.id} type="button" role="tab" aria-selected={i === atual} aria-label={`Aviso ${i + 1} de ${avisos.length}`} onClick={() => onSelecionar(i)} className={cn('size-1.5 rounded-full', i === atual ? 'bg-white' : 'bg-[#8B8B97]')} />)}
    </div>
  </div>
}
export type EstudanteAcompanhado = { id: string; nome: string; situacao: string; cor: string }
export function BlocoAcompanhamento({ titulo = 'Acompanhamento', estudantes, onVerMais, onAbrir, className }: { titulo?: string; estudantes: EstudanteAcompanhado[]; onVerMais?: () => void; onAbrir?: (id: string) => void; className?: string }): ReactNode {
  return <section aria-label={titulo} className={cn('flex flex-col gap-3', className)}>
    <div className="flex items-center gap-4">
      <h2 className="min-w-0 flex-1 text-base leading-6 font-bold !text-[#15161F]">{titulo}</h2>
      {onVerMais && <button type="button" onClick={onVerMais} className="rounded px-2 text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">Ver mais</button>}
    </div>
    <ul className="flex flex-col rounded-xl bg-white px-4 py-3">
      {estudantes.map((e) => <li key={e.id}><button type="button" onClick={() => onAbrir?.(e.id)} className="block w-full rounded text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]"><LinhaEstudanteCotista nome={e.nome} situacao={e.situacao} corSituacao={e.cor} /></button></li>)}
    </ul>
  </section>
}

// Acompanhamento de cotista (Figma ↳ Monitor, seção "Acompanhamento de cotista"):
//   CartaoCursoCotista = card de curso: nome 14 Bold, modalidade (azul), empresa (cinza) e a caixa "Turma:" com contorno #E1E7F8.
//   CampoBuscaCotista  = busca em pílula de 48px (#E9EDF3) com lupa azul: "Nome do aluno ou matrícula".
//   FiltroCotista      = Tab_Nav em pílula de 36px: selecionado #E1E7F8 com texto Bold #001EB8; os demais brancos com contorno; `aviso` põe o ponto vermelho.
//   CartaoOcorrenciaCotista = Card_Interative_Types_Cotista (Incident): etiqueta "Em Acompanhamento", título 14 Medium, data 12 cinza e "Código:".
export function CartaoCursoCotista({ nome, modalidade, empresa, turma, onClick }: { nome: string; modalidade: string; empresa: string; turma: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full flex-col gap-2 rounded-xl bg-white p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] active:opacity-90">
    <span className="text-sm leading-5 font-bold text-[#15161F]">{nome}</span>
    <span className="text-sm leading-5 text-[var(--edu-p-600)]">{modalidade}</span>
    <span className="text-sm leading-5 text-[#8B8B97]">{empresa}</span>
    <span className="mt-1 flex items-center justify-between gap-2 rounded-lg border border-[#E1E7F8] px-3 py-2 text-xs leading-4"><span className="text-[#8B8B97]">Turma:</span><span className="font-medium text-[#15161F]">{turma}</span></span>
  </button>
}
export function CampoBuscaCotista({ valor, onChange, placeholder = 'Nome do aluno ou matrícula' }: { valor: string; onChange: (v: string) => void; placeholder?: string }) {
  return <label className="flex h-12 items-center gap-3 rounded-full bg-[#E9EDF3] px-4 text-base leading-6 focus-within:ring-2 focus-within:ring-[var(--edu-p-600)]">
    <IconBusca className="size-5 shrink-0 text-[var(--edu-p-600)]" aria-hidden />
    <input value={valor} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} autoComplete="off" className="min-w-0 flex-1 bg-transparent text-[#15161F] outline-none placeholder:text-[#444655]" />
  </label>
}
export function FiltroCotista({ rotulo, selecionado, aviso, onClick }: { rotulo: string; selecionado: boolean; aviso?: boolean; onClick: () => void }) {
  return <button type="button" aria-pressed={selecionado} onClick={onClick} className={cn('inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-full border px-4 text-sm leading-5 font-bold text-[#001EB8] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]', selecionado ? 'border-[#E1E7F8] bg-[#E1E7F8]' : 'border-[#E1E7F8] bg-white')}>
    {rotulo}{aviso && <span aria-label="Pendências" className="size-1.5 rounded-full bg-[#D41F1F]" />}
  </button>
}
export function CartaoOcorrenciaCotista({ titulo, data, codigo, cancelada, onClick }: { titulo: string; data: string; codigo: string; cancelada?: boolean; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full flex-col gap-2 rounded-xl bg-white p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] active:opacity-90">
    {cancelada ? <Etiqueta esquema="perigo">Cancelado</Etiqueta> : <Etiqueta esquema="aviso">Em Acompanhamento</Etiqueta>}
    <span className="flex flex-col gap-1"><span className="text-sm leading-5 font-medium text-[#15161F]">{titulo}</span><span className="text-xs leading-4 text-[#8B8B97]">{data}</span></span>
    <span className="border-t border-[#E1E7F8] pt-2 text-xs leading-4 text-[#15161F]">Código: {codigo}</span>
  </button>
}

// Ficha avaliativa (Figma ↳ Monitor, "Acompanhamento de cotista › Fichas Avaliativas"):
//   CartaoAlunoFicha   = card do aluno avaliado (contorno #E1E7F8, raio 12): nome 16, matrícula 12 cinza com círculo rosa e a posição "1/2" na fila.
//   PerguntaEscalaFicha = pergunta com 4 emojis (confounded, slightly smiling, smiling e star-struck) a 30% de opacidade; o escolhido fica pleno e a faixa de baixo
//                         troca "Selecione um valor" por "Valor selecionado" (verde).
//   CampoFicha         = pergunta com resposta de texto: card com contorno, título e a caixa cinza (#F2F4F6, raio 8) de altura configurável.
const escalaFicha: { valor: number; emoji: NomeEmoji; rotulo: string }[] = [
  { valor: 1, emoji: 'confounded-face', rotulo: 'Valor 1 de 4' },
  { valor: 2, emoji: 'slightly-smiling-face', rotulo: 'Valor 2 de 4' },
  { valor: 3, emoji: 'smiling-face', rotulo: 'Valor 3 de 4' },
  { valor: 4, emoji: 'star-struck', rotulo: 'Valor 4 de 4' },
]
export function CartaoAlunoFicha({ nome, matricula, posicao }: { nome: string; matricula: string; posicao?: string }) {
  return <div className="flex items-center gap-3 rounded-xl border border-[#E1E7F8] bg-white px-3 py-2">
    <span className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="truncate text-base leading-6 text-[#15161F]">{nome}</span>
      <span className="flex items-center gap-2 text-xs leading-4 text-[#8B8B97]"><span aria-hidden className="grid size-6 place-items-center rounded-full bg-[#F9E0F1] text-[#8F0041] [&>svg]:size-3.5"><IconAluno /></span>Matrícula {matricula}</span></span>
    {posicao && <span className="rounded-full bg-[#F2F4F6] px-2.5 py-0.5 text-xs leading-4 text-[#444655]">{posicao}</span>}
  </div>
}
export function PerguntaEscalaFicha({ pergunta, valor, onChange }: { pergunta: string; valor?: number; onChange: (v: number) => void }) {
  return <div role="group" aria-label={pergunta} className="overflow-hidden rounded-xl border border-[#E1E7F8] bg-white">
    <div className="flex flex-col gap-4 px-4 pt-3 pb-2">
      <p aria-hidden className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{pergunta}</p>
      <div className="flex justify-between px-2" role="radiogroup" aria-label={pergunta}>
        {escalaFicha.map((e) => <button key={e.valor} type="button" role="radio" aria-checked={valor === e.valor} aria-label={e.rotulo} onClick={() => onChange(e.valor)}
          className={cn('rounded-full outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] active:scale-95', valor === e.valor ? 'opacity-100' : 'opacity-30')}><Emoji nome={e.emoji} tamanho={32} /></button>)}
      </div>
    </div>
    <p className={cn('px-4 py-1.5 text-xs leading-4 tracking-[0.4px]', valor ? 'bg-[#27862C] text-white' : 'bg-[#E1E7F8] text-[#15161F]')}>{valor ? 'Valor selecionado' : 'Selecione um valor'}</p>
  </div>
}
export function CampoFicha({ pergunta, valor, onChange, altura = 160, negrito }: { pergunta: string; valor: string; onChange: (v: string) => void; altura?: number; negrito?: boolean }) {
  return <div className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white px-4 py-3">
    <p className={cn('text-base leading-6 tracking-[0.5px] text-[#15161F]', negrito && 'font-bold')}>{pergunta}</p>
    <textarea aria-label={pergunta} value={valor} onChange={(e) => onChange(e.target.value)} style={{ height: altura }} className="resize-none rounded-lg bg-[#F2F4F6] px-3 py-2 text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none focus:ring-2 focus:ring-[var(--edu-p-600)]" />
  </div>
}

// Ocorrência (Figma ↳ Monitor, "Acompanhamento de cotista › Ocorrências": Nova/Editar ocorrência, detalhe e Cancelamento de Ocorrência):
//   SelecaoMotivo      = campo cinza (#F2F4F6, raio 8) "Selecione" com seta; o menu lista os motivos (Atitude, Aprendizagem, Frequência).
//   CampoDescricao     = caixa cinza com o rótulo "Descrição" 12 e o texto 16; contador "0/1000" à direita embaixo; `leitura` mostra só o texto.
//   PerguntaSimNao     = título 16 Bold e as opções Sim / Não com botão de rádio (24px); `ajuda` abre com o texto de apoio; os filhos entram embaixo.
//   CampoAnexos        = "Anexo (opcional)": arquivos em linha cinza (ícone, nome/tamanho e X) e o cartão tracejado com "Escolher arquivo" e as regras
//                        (doc, docx, rtf, txt, pdf, wps, jpg, jpeg, png, odt, ods, xls, xlsx · até 2 MB · no máximo 2 arquivos).
//   FolhaCancelarOcorrencia = folha "Cancelamento de Ocorrência" (gaveta de 500 no desktop): o aluno, "Motivo do Cancelamento" até 1000 e o botão vermelho.
const permitidos = ['doc', 'docx', 'rtf', 'txt', 'pdf', 'wps', 'jpg', 'jpeg', 'png', 'odt', 'ods', 'xls', 'xlsx']
export type ArquivoAnexo = { nome: string; tamanho: string }
const tamanhoLegivel = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`)
export function SelecaoMotivo({ valor, opcoes, onChange, rotulo = 'Motivo da ocorrência' }: { valor?: string; opcoes: string[]; onChange: (v: string) => void; rotulo?: string }) {
  return <DropdownMenu>
    <DropdownMenuTrigger render={<button type="button" aria-label={rotulo} className="flex h-12 w-full items-center justify-between rounded-lg bg-[#F2F4F6] px-3 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]" />}>
      <span className={cn(!valor && 'text-[#444655]')}>{valor ?? 'Selecione'}</span><IconSelecao className="size-6 text-[#444655]" aria-hidden />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" className="w-(--anchor-width) rounded bg-[#EDEFF1] p-0 py-2 shadow-(--edu-elevacao-2) ring-0">
      {opcoes.map((o) => <DropdownMenuItem key={o} onClick={() => onChange(o)} className="rounded-none px-4 py-3 text-base leading-6 text-[#15161F]">{o}</DropdownMenuItem>)}
    </DropdownMenuContent>
  </DropdownMenu>
}
export function CampoDescricao({ valor, onChange, rotulo = 'Descrição', placeholder = 'Escreva uma descrição', limite = 1000, altura = 112, leitura }: { valor: string; onChange?: (v: string) => void; rotulo?: string; placeholder?: string; limite?: number; altura?: number; leitura?: boolean }) {
  if (leitura) return <div className="flex flex-col gap-1"><p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{rotulo}</p><p className="text-sm leading-5 tracking-[0.25px] whitespace-pre-line text-[#15161F]">{valor}</p></div>
  return <div className="flex flex-col">
    <label className="flex flex-col gap-0.5 rounded-lg bg-[#F2F4F6] px-3 py-2 focus-within:ring-2 focus-within:ring-[var(--edu-p-600)]"><span className="text-xs leading-4 text-[#444655]">{rotulo}</span>
      <textarea value={valor} maxLength={limite} placeholder={placeholder} onChange={(e) => onChange?.(e.target.value)} style={{ height: altura }} className="w-full resize-none bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#15161F]" /></label>
    <p className="pt-1 pr-1 text-right text-xs leading-4 text-[#8B8B97]">{valor.length}/{limite}</p>
  </div>
}
export function PerguntaSimNao({ titulo, valor, onChange, ajuda, leitura, children, className }: { titulo: string; valor?: boolean; onChange?: (v: boolean) => void; ajuda?: string; leitura?: boolean; children?: ReactNode; className?: string }) {
  const opcao = (v: boolean, rotulo: string) => {
    const sel = valor === v
    return <button type="button" role="radio" aria-checked={sel} disabled={leitura} onClick={() => onChange?.(v)} className="flex items-center gap-2 text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] disabled:cursor-default">
      {sel ? <IconRadioMarcado className={cn('size-6 shrink-0', leitura ? 'text-[#8B8B97]' : 'text-[var(--edu-p-600)]')} aria-hidden /> : <IconRadioVazio className="size-6 shrink-0 text-[#444655]" aria-hidden />}{rotulo}
    </button>
  }
  return <div role="radiogroup" aria-label={titulo} className={cn('flex flex-col gap-2', className)}>
    <p className="text-base leading-6 font-bold tracking-[0.15px] text-[#15161F]">{titulo}</p>
    {ajuda && <p className="text-sm leading-5 text-[#8B8B97]">{ajuda}</p>}
    <div className="flex items-center gap-6">{opcao(true, 'Sim')}{opcao(false, 'Não')}</div>
    {children}
  </div>
}
export function CampoAnexos({ arquivos, onChange, onAbrir, somenteLeitura }: { arquivos: ArquivoAnexo[]; onChange?: (a: ArquivoAnexo[]) => void; onAbrir?: (a: ArquivoAnexo) => void; somenteLeitura?: boolean }) {
  const entrada = useRef<HTMLInputElement>(null)
  const escolher = (lista: FileList | null) => {
    if (!lista || !onChange) return
    const novos: ArquivoAnexo[] = []
    for (const f of Array.from(lista)) {
      const ext = f.name.split('.').pop()?.toLowerCase() ?? ''
      if (!permitidos.includes(ext)) { toast.error('Formato não permitido', { description: f.name }); continue }
      if (f.size > 2 * 1024 * 1024) { toast.error('Arquivo maior que 2 MB', { description: f.name }); continue }
      if (arquivos.length + novos.length >= 2) { toast.error('Máximo de 2 arquivos selecionados'); break }
      novos.push({ nome: f.name, tamanho: tamanhoLegivel(f.size) })
    }
    if (novos.length) onChange([...arquivos, ...novos])
    if (entrada.current) entrada.current.value = ''
  }
  return <div className="flex flex-col gap-2">
    {arquivos.map((a) => <div key={a.nome} className="flex items-center gap-2 rounded-lg bg-[#EDEFF1] px-3 py-2">
      <button type="button" onClick={() => onAbrir?.(a)} className="flex min-w-0 flex-1 items-center gap-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">
        <IconArquivo className="size-6 shrink-0 text-[var(--edu-p-600)]" aria-hidden />
        <span className="flex min-w-0 flex-col"><span className="truncate text-sm leading-5 text-[#15161F]">{a.nome}</span><span className="text-[11px] leading-3 text-[#8B8B97]">{a.tamanho}</span></span>
      </button>
      {!somenteLeitura && <button type="button" aria-label={`Remover ${a.nome}`} onClick={() => onChange?.(arquivos.filter((x) => x !== a))} className="grid size-8 shrink-0 place-items-center rounded-full text-[#444655] outline-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]"><IconFechar className="size-5" aria-hidden /></button>}
    </div>)}
    {!somenteLeitura && <div className="flex flex-col items-center gap-3 rounded-xl border border-[#E1E7F8] p-4">
      <input ref={entrada} type="file" multiple accept={permitidos.map((e) => `.${e}`).join(',')} className="hidden" onChange={(e) => escolher(e.target.files)} />
      <button type="button" onClick={() => entrada.current?.click()} className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] active:bg-[#F2F4F6]"><IconBaixarArquivo className="size-5" aria-hidden />Escolher arquivo</button>
      <p className="text-center text-xs leading-4 text-[#8B8B97]">Devem ser enviados arquivos nos formatos: {permitidos.join(', ')}.<br />Tamanho máximo permitido é de 2 MB<br />Máximo de 2 arquivos selecionados</p>
    </div>}
  </div>
}
export function FolhaCancelarOcorrencia({ aberto, onFechar, aluno, onCancelar }: { aberto: boolean; onFechar: () => void; aluno: { nome: string; matricula: string }; onCancelar: (motivo: string) => void }) {
  const [motivo, setMotivo] = useState('')
  const desktop = useModoDesktop()
  const fechar = () => { onFechar(); setMotivo('') }
  const corpo = (classe: string) => <div className={cn('flex flex-col gap-3', classe)}>
    <CartaoAlunoFicha nome={aluno.nome} matricula={aluno.matricula} />
    <label className="flex flex-col gap-1 rounded-lg bg-[#F2F4F6] px-3 py-2"><span className="text-base leading-6 font-bold tracking-[0.15px] text-[#15161F]">Motivo do Cancelamento</span>
      <textarea value={motivo} maxLength={1000} onChange={(e) => setMotivo(e.target.value)} placeholder="Escreva o motivo" className="h-[200px] w-full resize-none bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#15161F]" /></label>
    <p className="-mt-1 text-right text-xs leading-4 text-[#8B8B97]">{motivo.length}/1000</p>
    <button type="button" disabled={!motivo.trim()} onClick={() => { onCancelar(motivo.trim()); setMotivo('') }} className="h-10 w-full rounded-full bg-[#D41F1F] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#E1E7F8] disabled:text-[#8B8B97]">Cancelar Ocorrência</button>
  </div>
  if (desktop) return <SideSheetModal aberto={aberto} onFechar={fechar} titulo="Cancelamento de Ocorrência" largura={500}>{corpo('py-2')}</SideSheetModal>
  return <FolhaModal aberto={aberto} onFechar={fechar} titulo="Cancelamento de Ocorrência" rotulo="Cancelamento de Ocorrência" divisoria className="rounded-t-2xl">{corpo('px-4 pt-4 pb-4')}</FolhaModal>
}