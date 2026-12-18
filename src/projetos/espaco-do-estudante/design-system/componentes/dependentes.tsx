import { useEffect, useRef, useState, type ComponentType, type KeyboardEvent, type ReactNode, type SVGProps } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import IconSeta from '~icons/material-symbols/arrow-drop-down'
import IconBaixar from '~icons/material-symbols/download'
import IconMais from '~icons/material-symbols/add'
import { DocumentoAnexado } from './campos'
import { BotaoContorno } from './desempenho-conteudo'
import { cn } from '@/lib/utils'
import IconArrastar from '~icons/material-symbols/drag-indicator'
import IconInfo from '~icons/material-symbols/info-rounded'
import { DicaRica } from './flutuantes'
import { useModoDesktop } from './modo-desktop'
import { BotaoIcone } from './acoes'
import IconSetaDireita from '~icons/material-symbols/arrow-forward-ios-rounded'
// Componentes de Meus dependentes (Figma ↳ Responsável › Meus dependentes, 96910:71898):
//   SeletorDependentes   = faixa de avatares no cabeçalho verde: o ativo com anel branco e nome em negrito, os outros
//                          esmaecidos (foto a 40%, nome a 60%).
//   CartaoDadosDependente= cartão largo "Dados pessoais" (ícone em quadrado de 48px, título 14/20 Bold, apoio 12/16).
//   CartaoAtalho         = cartão 2x2 (Desempenho, Financeiro…): ícone colorido em quadrado de 28px, título 14/20 Bold e apoio 12/16.
//   ListaOpcoes          = "Mais opções": título, botão (i) que abre a dica e linhas reordenáveis (alça de arrastar à
//                          direita; arraste a alça ou use as setas do teclado com ela em foco).
//   CartaoMeusDependentes= Home desktop do Responsável (homolog): cartão branco com título, apoio e uma linha por dependente (foto 40px,
//                          nome e botão de seta); a linha abre o hub Meus dependentes naquele dependente.
//   EsqueletoDependentes = carregamento (Skeleton Loader) do hub, com a mesma disposição dos cartões.
type Icone = ComponentType<SVGProps<SVGSVGElement>>
export function SeletorDependentes({ itens, ativo, onChange }: { itens: { id: string; curto: string; foto: string }[]; ativo: string; onChange: (id: string) => void }) {
  return <div role="tablist" aria-label="Dependentes" className="flex items-start justify-center gap-6 px-4 pt-3 pb-4">
    {itens.map((d) => {
      const sel = d.id === ativo
      return <button key={d.id} type="button" role="tab" aria-selected={sel} onClick={() => onChange(d.id)} className="flex w-[84px] flex-col items-center gap-1 active:scale-95">
        <img src={d.foto} alt="" className={cn('size-[52px] rounded-full object-cover transition-all', sel ? 'border-2 border-white' : 'opacity-40')} />
        <span className={cn('text-sm leading-5 tracking-[0.1px] text-white', sel ? 'font-bold' : 'font-medium opacity-60')}>{d.curto}</span>
      </button>
    })}
  </div>
}
function QuadroIcone({ icone: Icon, cor, tamanho = 40 }: { icone: Icone; cor: string; tamanho?: number }) {
  return <span aria-hidden className="grid shrink-0 place-items-center rounded-lg bg-[#F2F4F6]" style={{ width: tamanho, height: tamanho, color: cor }}><Icon style={{ width: tamanho / 2, height: tamanho / 2 }} /></span>
}
export function CartaoDadosDependente({ titulo = 'Dados pessoais', apoio, icone, onClick }: { titulo?: string; apoio: string; icone: Icone; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-xl bg-white p-3 text-left active:bg-[#F8FAFC]">
    <QuadroIcone icone={icone} cor="var(--edu-p-600)" />
    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="text-sm leading-5 font-bold tracking-[0.2px] text-[#15161F]">{titulo}</span>
      <span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{apoio}</span>
    </span>
  </button>
}
export function CartaoAtalho({ titulo, apoio, icone, cor, onClick }: { titulo: string; apoio: string; icone: Icone; cor: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex min-w-0 flex-col items-start gap-2 rounded-xl bg-white p-3 text-left active:bg-[#F8FAFC]">
    <QuadroIcone icone={icone} cor={cor} tamanho={32} />
    <span className="flex w-full min-w-0 flex-col gap-0.5">
      <span className="truncate text-sm leading-5 font-bold tracking-[0.2px] text-[#15161F]">{titulo}</span>
      <span className="truncate text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{apoio}</span>
    </span>
  </button>
}
export type OpcaoDependente = { id: string; titulo: string; apoio: string; icone: Icone; onClick?: () => void }
/** "Mais opções" no Desktop (app na web, dependents_screen com isLg): as mesmas opções em grade de 3 colunas, sem a reordenação
 *  por arrastar da lista do mobile. */
export function GradeOpcoes({ opcoes, titulo = 'Mais opções', simples }: { opcoes: OpcaoDependente[]; titulo?: string; /** Homolog: sem título nem cartões, lista em 2 colunas com o ícone na cor do perfil. */ simples?: boolean }) {
  if (simples) return <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 px-2">{opcoes.map((o) => <li key={o.id}><button type="button" onClick={o.onClick} className="flex w-full min-w-0 items-center gap-3 rounded-lg py-2 text-left hover:bg-[#15161F]/[0.04]">
    <span aria-hidden className="grid size-6 shrink-0 place-items-center text-[var(--edu-p-600)] [&>svg]:size-6"><o.icone /></span>
    <span className="flex min-w-0 flex-1 flex-col"><span className="truncate text-base leading-6 tracking-[0.5px] text-[#15161F]">{o.titulo}</span><span className="truncate text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{o.apoio}</span></span>
  </button></li>)}</ul>
  return <section className="flex flex-col gap-3">
    <h2 className="text-sm leading-5 !font-bold tracking-[0.1px] !text-[#15161F]">{titulo}</h2>
    <div className="grid grid-cols-3 gap-2">{opcoes.map((o) => <button key={o.id} type="button" onClick={o.onClick} className="flex min-w-0 items-center gap-3 rounded-xl bg-white p-3 text-left hover:bg-[#F8FAFC]">
      <QuadroIcone icone={o.icone} cor="var(--edu-p-600)" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="truncate text-sm leading-5 font-bold tracking-[0.2px] text-[#15161F]">{o.titulo}</span><span className="line-clamp-2 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{o.apoio}</span></span>
    </button>)}</div>
  </section>
}export function ListaOpcoes({ opcoes, onReordenar, titulo = 'Mais opções', dica }: { opcoes: OpcaoDependente[]; onReordenar: (ids: string[]) => void; titulo?: string; dica: ReactNode }) {
  const lista = useRef<HTMLUListElement>(null)
  const [arrastando, setArrastando] = useState<string | undefined>()
  const mover = (id: string, destino: number) => {
    const de = opcoes.findIndex((o) => o.id === id)
    const para = Math.max(0, Math.min(opcoes.length - 1, destino))
    if (de < 0 || de === para) return
    const ids = opcoes.map((o) => o.id)
    ids.splice(para, 0, ids.splice(de, 1)[0])
    onReordenar(ids)
  }
  const aoArrastar = (id: string, y: number) => {
    const itens = [...(lista.current?.children ?? [])] as HTMLElement[]
    const destino = itens.findIndex((el) => { const r = el.getBoundingClientRect(); return y >= r.top && y <= r.bottom })
    if (destino >= 0) mover(id, destino)
  }
  const aoTeclar = (id: string, i: number, e: KeyboardEvent) => {
    if (e.key === 'ArrowUp') { e.preventDefault(); mover(id, i - 1) }
    if (e.key === 'ArrowDown') { e.preventDefault(); mover(id, i + 1) }
  }
  return <section className="flex flex-col gap-3">
    <div className="flex items-center justify-between px-0.5">
      <h2 className="text-sm leading-5 font-bold tracking-[0.2px] !text-[#15161F]">{titulo}</h2>
      <DicaRica descricao={dica} lado="bottom">
        <button type="button" aria-label="Sobre Mais opções" className="grid size-[30px] place-items-center rounded-full bg-white text-[var(--edu-p-600)] active:scale-95"><IconInfo className="size-[18px]" aria-hidden /></button>
      </DicaRica>
    </div>
    <ul ref={lista} className="flex flex-col gap-3">
      {opcoes.map((o, i) => <li key={o.id} className={cn('flex items-center gap-1 rounded-xl bg-white pr-2 transition-shadow', arrastando === o.id && 'shadow-[0_2px_6px_2px_rgb(0_0_0/0.15)]')}>
        <button type="button" onClick={o.onClick} className="flex min-w-0 flex-1 items-center gap-3 rounded-xl p-3 text-left active:bg-[#F8FAFC]">
          <QuadroIcone icone={o.icone} cor="var(--edu-p-600)" />
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-sm leading-5 font-bold tracking-[0.2px] text-[#15161F]">{o.titulo}</span>
            <span className="text-xs leading-4 tracking-[0.4px] text-[#444655]">{o.apoio}</span>
          </span>
        </button>
        <button type="button" aria-label={`Reordenar ${o.titulo}: arraste ou use as setas para cima e para baixo`} title="Arraste para reordenar"
          onKeyDown={(e) => aoTeclar(o.id, i, e)}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setArrastando(o.id) }}
          onPointerMove={(e) => arrastando === o.id && aoArrastar(o.id, e.clientY)}
          onPointerUp={() => setArrastando(undefined)} onPointerCancel={() => setArrastando(undefined)}
          className="grid size-10 shrink-0 cursor-grab touch-none place-items-center rounded-full text-[#757687] outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]/40 active:cursor-grabbing"><IconArrastar className="size-6" aria-hidden /></button>
      </li>)}
    </ul>
  </section>
}
const bloco = 'rounded-md bg-[#DCDDDF] animate-pulse'
export function EsqueletoDependentes() {
  return <div role="status" aria-label="Carregando dependente" className="flex flex-col gap-4">
    <div className="flex items-center gap-3 rounded-xl bg-white p-3"><span className={cn(bloco, 'size-10')} /><span className="flex flex-1 flex-col gap-1.5"><span className={cn(bloco, 'h-5')} /><span className={cn(bloco, 'h-3.5')} /></span></div>
    <div className="grid grid-cols-2 gap-2">{[0, 1, 2, 3].map((i) => <div key={i} className="flex h-24 flex-col items-start gap-3 rounded-xl bg-white p-3"><span className={cn(bloco, 'size-8')} /><span className={cn(bloco, 'h-5 w-full')} /></div>)}</div>
    <div className="flex items-center justify-between"><span className={cn(bloco, 'h-5 w-[270px]')} /><span className={cn(bloco, 'size-8')} /></div>
    <div className="flex flex-col gap-3">{[0, 1, 2, 3].map((i) => <div key={i} className="flex items-center gap-3 px-1"><span className={cn(bloco, 'size-10')} /><span className="flex flex-1 flex-col gap-1.5"><span className={cn(bloco, 'h-4')} /><span className={cn(bloco, 'h-8')} /></span></div>)}</div>
  </div>
}
// ── Registros do dependente (Alergias e Restrições alimentares, Figma 96910:73514 e 96910:72070) ──
//   EstadoVazioRegistro = tela sem registros: imagem de 76px, frase em 16/24 Bold e botão pílula "+ Adicionar …".
//   CartaoRegistro      = cartão da lista: faixa menta (#CDF5EC) com a imagem à esquerda, título 16/24 Bold e descrição 14/20 em até 2 linhas.
//   CampoSelecionarLista= campo Fill de 48px com seta; abre a lista de opções e, no fim, "Outros" com texto livre.
//   CampoAnexo          = cartão com contorno de 12px: arquivos anexados, botão pílula "Escolher arquivo" e os formatos aceitos.
//   DialogoExcluir      = "Deletar …": título 22/28 Bold, texto com o nome em negrito, "Deletar" vermelho e "Cancelar" contorno.
export function ImagemRegistro({ src, tamanho = 76 }: { src: string; tamanho?: number }) {
  return <img src={src} alt="" aria-hidden className="shrink-0 rounded-full object-cover" style={{ width: tamanho, height: tamanho }} />
}
export function EstadoVazioRegistro({ imagem, texto, rotuloBotao, onAdicionar }: { imagem: string; texto: ReactNode; rotuloBotao: string; onAdicionar: () => void }) {
  return <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
    <ImagemRegistro src={imagem} />
    <p className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{texto}</p>
    <button type="button" onClick={onAdicionar} className="flex h-10 items-center gap-1 rounded-full bg-[var(--edu-p-600)] px-6 text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90"><IconMais className="size-[18px]" aria-hidden />{rotuloBotao}</button>
  </div>
}
export function CartaoRegistro({ imagem, titulo, apoio, descricao, onClick }: { imagem: string; titulo: string; /** Linha cinza entre o título e a descrição (ex.: Horário). */ apoio?: string; descricao?: string; onClick: () => void }) {
  const desktop = useModoDesktop()
  return <button type="button" onClick={onClick} className={cn('flex w-full items-stretch gap-4 overflow-hidden rounded-xl bg-white p-2 text-left active:bg-[#F8FAFC]', desktop && 'border border-[#E1E7F8]')}>
    <span className="grid w-[62px] shrink-0 place-items-center self-stretch rounded-md bg-[#CDF5EC]"><ImagemRegistro src={imagem} tamanho={52} /></span>
    <span className="flex min-w-0 flex-1 flex-col justify-center gap-2 py-1 pr-2">
      <span className="text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">{titulo}</span>
      {apoio && <span className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">{apoio}</span>}
      {descricao && <span className="line-clamp-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]">{descricao}</span>}
    </span>
  </button>
}
export function BotaoAdicionarNovo({ onClick }: { onClick: () => void }) {
  return <button type="button" onClick={onClick} className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90"><IconMais className="size-[18px]" aria-hidden />Adicionar novo</button>
}
export function CampoSelecionarLista({ rotulo = 'Selecionar', valor, opcoes, onChange, rotuloOutros = 'Outros', placeholderOutros = 'Digite aqui...' }: { rotulo?: string; valor: string; opcoes: string[]; onChange: (v: string) => void; rotuloOutros?: string; placeholderOutros?: string }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!aberto) return
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberto(false) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])
  const outros = !!valor && !opcoes.includes(valor)
  return <div ref={caixa} className="relative">
    <button type="button" aria-haspopup="listbox" aria-expanded={aberto} onClick={() => setAberto(!aberto)} className="flex min-h-12 w-full items-center gap-3 rounded-lg bg-[#F2F4F6] px-3 py-1.5 text-left">
      <span className="flex min-w-0 flex-1 flex-col">
        {valor && <span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{rotulo}</span>}
        <span className="truncate text-base leading-6 tracking-[0.5px] text-[#15161F]" style={valor ? { fontWeight: 500 } : undefined}>{valor || rotulo}</span>
      </span>
      <IconSeta className="size-6 shrink-0 text-[#444655]" aria-hidden />
    </button>
    {aberto && <div role="listbox" aria-label={rotulo} className="absolute top-full right-0 left-0 z-30 mt-1 max-h-[460px] overflow-y-auto rounded bg-[#F2F4F6] py-2 shadow-(--edu-elevacao-2)">
      {opcoes.map((o) => <button key={o} type="button" role="option" aria-selected={o === valor} onClick={() => { onChange(o); setAberto(false) }} className="block w-full px-4 py-2 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#15161F]/[0.08]">{o}</button>)}
      <label className="mx-4 mt-1 flex flex-col text-xs leading-4 tracking-[0.4px] text-[#444655]">{rotuloOutros}
        <input value={outros ? valor : ''} placeholder={placeholderOutros} onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && outros) setAberto(false) }} className="w-full bg-transparent py-1 text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#8B8B97]" />
      </label>
    </div>}
  </div>
}
export type AnexoRegistro = { nome: string; tamanho: string }
const FORMATOS = 'doc, docx, rtf, txt, pdf, wps, jpg, jpeg, png, odt, ods,xls,xlsx'
export function CampoAnexo({ anexos, onChange }: { anexos: AnexoRegistro[]; onChange: (a: AnexoRegistro[]) => void }) {
  const entrada = useRef<HTMLInputElement>(null)
  const tamanho = (b: number) => b >= 1048576 ? `${(b / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(b / 1024))} KB`
  return <div className="flex w-full flex-col gap-4 rounded-xl border border-[#E1E7F8] p-4">
    {anexos.map((a, i) => <DocumentoAnexado key={`${a.nome}${i}`} nome={a.nome} tamanho={a.tamanho} onRemover={() => onChange(anexos.filter((_, j) => j !== i))} />)}
    <input ref={entrada} type="file" className="sr-only" tabIndex={-1} onChange={(e) => { const f = e.target.files?.[0]; if (f) onChange([...anexos, { nome: f.name, tamanho: tamanho(f.size) }]); if (entrada.current) entrada.current.value = '' }} />
    <button type="button" onClick={() => entrada.current?.click()} className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)] active:bg-[#F9FAFB]"><IconBaixar className="size-[18px]" aria-hidden />Escolher arquivo</button>
    <p className="text-center text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">Devem ser enviados arquivos nos formatos: {FORMATOS}.</p>
  </div>
}
export function DialogoExcluir({ aberto, titulo, texto, rotuloExcluir = 'Deletar', corPositiva, onFechar, onExcluir, larga }: { aberto: boolean; titulo: string; texto: ReactNode; rotuloExcluir?: string; /** Botão principal na cor principal (confirmação sem risco, ex.: enviar). */ corPositiva?: boolean; onFechar: () => void; onExcluir: () => void; /** Desktop (Figma Agenda digital, Modal excluir 570px): título normal e botões à direita, sem esticar. */ larga?: boolean }) {
  const caixa = useRef<HTMLDivElement>(null)
  // Desktop (app: early_exit_details_screen com isXl): Cancelar e a ação lado a lado; no mobile, empilhados com a ação em cima.
  const desktop = useModoDesktop()
  const acao = <button type="button" onClick={onExcluir} className={cn('h-10 rounded-full px-4 text-sm leading-5 font-medium tracking-[0.1px] text-[#F2F4F6] active:opacity-90', desktop && !larga && 'flex-1', corPositiva ? 'bg-[var(--edu-p-600)]' : 'bg-[#D41F1F]')}>{rotuloExcluir}</button>
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} className={cn('fixed top-1/2 left-1/2 z-50 flex', desktop ? (larga ? 'w-[570px]' : 'w-[400px]') : 'w-[328px]', 'max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-[18px] bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95')}>
        <DialogPrimitive.Title className={cn('text-[22px] leading-7 !text-[#15161F]', larga && desktop ? '!font-normal' : '!font-bold')}>{titulo}</DialogPrimitive.Title>
        <DialogPrimitive.Description className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{texto}</DialogPrimitive.Description>
        {desktop
          ? <div className={cn('flex gap-2', larga && 'justify-end')}><BotaoContorno className={larga ? 'px-6' : 'flex-1'} onClick={onFechar}>Cancelar</BotaoContorno>{acao}</div>
          : <div className="flex flex-col gap-2">{acao}<BotaoContorno className="w-full" onClick={onFechar}>Cancelar</BotaoContorno></div>}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

/** Home desktop do Responsável (homolog): uma linha em pílula por dependente, com foto, nome e o botão de seta. */
export function CartaoMeusDependentes({ dependentes, onAbrir, className }: { dependentes: { id: string; nome: string; foto: string }[]; onAbrir: (id: string) => void; className?: string }) {
  return <section aria-label="Meus dependentes" className={cn('flex flex-col gap-3 rounded-xl bg-white p-4', className)}>
    <div><h2 className="text-sm leading-5 font-bold !text-[#15161F]">Meus dependentes</h2><p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Dados pessoais, financeiro, acessar notas e mais</p></div>
    <ul className="flex flex-col gap-2">{dependentes.map((d) => <li key={d.id} className="flex items-center justify-between gap-3 rounded-full border border-[#E1E7F8] p-1 pr-2">
      <span className="flex min-w-0 items-center gap-3"><img src={d.foto} alt="" className="size-10 shrink-0 rounded-full border-2 border-[#E1E7F8] object-cover" /><span className="truncate text-base leading-6 tracking-[0.5px] text-[#15161F]">{d.nome}</span></span>
      <BotaoIcone rotulo={`Abrir dados de ${d.nome}`} onClick={() => onAbrir(d.id)} icone={<IconSetaDireita aria-hidden />} /></li>)}</ul>
  </section>
}
