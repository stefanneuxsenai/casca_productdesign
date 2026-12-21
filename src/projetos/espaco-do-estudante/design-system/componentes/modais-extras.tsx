import { useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import { CabecalhoFolha } from './cabecalhos'
import { CampoTextoLongo } from './campos'
import IconFechar from '~icons/material-symbols/close-rounded'
import IconBaixar from '~icons/material-symbols/download-rounded'
import IconAdicionar from '~icons/material-symbols/add-rounded'
import IconEnviar from '~icons/material-symbols/send-rounded'
// Modais do EducaUI (Figma Modais): fundo branco, raio 12 (16 nos modais de conteúdo), scrim preto a 50%.
//   ModalDesktop             = Modais - Tamanhos: `tamanho` pequeno 328, medio 431 ou grande 570px; cabeçalho Header_ModalSheet (Close ou Back).
//   ModalNoticia             = [template] Modal_Text_Details_Image: 570px, cabeçalho "Notícias", imagem de 16 de raio, título 22/28 Bold, tempo e texto.
//   VisualizadorMemorias     = ModalView_Image_Memories_File_Types: visualizador cinza com Adicionar às memórias / Remover das memórias, Enviar por e-mail e Baixar.
//   PainelChatIA / ModalChatIA = Modal_ChatAI_Text: "Gerar texto com IA" (inicial, digitando, gerando e resultado), fundo #E1E5F8.
//   ModalOpiniao             = [template] Modal_Feedback_Opnion: NPS (1 a 10, Difícil/Fácil) e CSAT (1 a 7, Muito Difícil/Muito Fácil) com comentário de 500.
function Casca({ aberto, onFechar, titulo, className, children, cheio }: { aberto: boolean; onFechar: () => void; titulo: string; className?: string; children: ReactNode; cheio?: boolean }) {
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup className={cn('fixed z-50 outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0', cheio ? 'inset-0' : 'top-1/2 left-1/2 max-h-[calc(100%-32px)] w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto', className)}>
        <DialogPrimitive.Title className="sr-only">{titulo}</DialogPrimitive.Title>
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}
const larguras = { pequeno: 'max-w-[328px]', medio: 'max-w-[431px]', grande: 'max-w-[570px]' } as const
export function ModalDesktop({ aberto, onFechar, titulo, tamanho = 'pequeno', cabecalho = 'fechar', onVoltar, children, className, menusParaFora }: {
  aberto: boolean; onFechar: () => void; titulo: string; tamanho?: 'pequeno' | 'medio' | 'grande'; cabecalho?: 'fechar' | 'voltar'; onVoltar?: () => void; children: ReactNode; className?: string
  /** Modal de filtros: os menus dos campos (CampoFiltroSelecao) podem passar da borda do modal em vez de ficarem cortados. */
  menusParaFora?: boolean
}) {
  return <Casca aberto={aberto} onFechar={onFechar} titulo={titulo} className={cn(menusParaFora ? 'overflow-visible' : 'overflow-hidden', 'rounded-xl bg-white', larguras[tamanho])}>
    <CabecalhoFolha titulo={titulo} tipo={cabecalho} onFechar={cabecalho === 'fechar' ? onFechar : undefined} onVoltar={cabecalho === 'voltar' ? (onVoltar ?? onFechar) : undefined} />
    <div className={cn('p-6', className)}>{children}</div>
  </Casca>
}
export function ModalNoticia({ aberto, onFechar, titulo, tempo, imagem, children }: { aberto: boolean; onFechar: () => void; titulo: string; tempo?: string; imagem?: string; children: ReactNode }) {
  return <Casca aberto={aberto} onFechar={onFechar} titulo={titulo} className="max-w-[570px] overflow-hidden rounded-2xl bg-white">
    <CabecalhoFolha titulo="Notícias" tipo="fechar" onFechar={onFechar} className="py-2.5" />
    <div className="flex max-h-[calc(100vh-120px)] flex-col gap-4 overflow-y-auto bg-[#F2F4F6] p-4">
      {imagem && <img src={imagem} alt="" className="h-[184px] w-full rounded-2xl object-cover" />}
      <div><h3 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{titulo}</h3>{tempo && <p className="mt-1 text-base leading-6 text-[#8B8B97]">{tempo}</p>}</div>
      <div className="space-y-4 text-base leading-6 text-[#15161F]">{children}</div>
    </div>
  </Casca>
}
export function VisualizadorMemorias({ aberto, onFechar, titulo, imagem, naMemoria, onAlternarMemoria, onEnviarEmail, onBaixar, dispositivo = 'desktop' }: {
  aberto: boolean; onFechar: () => void; titulo: string; imagem?: string; naMemoria?: boolean; onAlternarMemoria?: () => void; onEnviarEmail?: () => void; onBaixar?: () => void; dispositivo?: 'mobile' | 'desktop'
}) {
  const g = dispositivo === 'desktop' // Figma Desktop: botões de 40px e texto de 14
  const tam = g ? 'h-10 px-4 text-sm leading-5 gap-2' : 'h-8 px-3 text-xs leading-4 gap-1'
  const memoria = naMemoria
    ? <button type="button" onClick={onAlternarMemoria} className={cn('inline-flex items-center rounded-full border border-white/70 font-medium text-white', tam)}><IconFechar className={g ? 'size-5' : 'size-4'} />Remover das memórias</button>
    : <button type="button" onClick={onAlternarMemoria} className={cn('inline-flex items-center rounded-full bg-white font-medium text-[var(--edu-p-600)]', tam)}><IconAdicionar className={g ? 'size-5' : 'size-4'} />Adicionar às memórias</button>
  const pilula = (rotulo: string, onClick?: () => void) => <button type="button" onClick={onClick} className={cn('inline-flex items-center rounded-full bg-[var(--edu-p-600)] font-medium text-white', tam)}>{rotulo}</button>
  const folha = <div className="grid h-full place-items-center overflow-hidden bg-[repeating-conic-gradient(#EAEAEA_0%_25%,#FAFAFA_0%_50%)] [background-size:24px_24px]">{imagem && <img src={imagem} alt={titulo} className="max-h-full max-w-full object-contain" />}</div>
  const fechar = <button type="button" aria-label="Fechar" onClick={onFechar} className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-[#444655]"><IconFechar className="size-4" /></button>
  return <Casca aberto={aberto} onFechar={onFechar} titulo={titulo} cheio={dispositivo === 'desktop'} className={dispositivo === 'mobile' ? 'h-[min(700px,calc(100%-32px))] max-w-[328px] overflow-hidden rounded-xl bg-[#808080]' : ''}>
    {dispositivo === 'mobile' ? <div className="flex h-full flex-col text-white">
      <div className="flex items-center gap-2 p-3"><span className="min-w-0 flex-1 truncate text-sm leading-5">{titulo}</span><button type="button" aria-label="Baixar" onClick={onBaixar} className="grid size-6 place-items-center rounded-full bg-white text-[var(--edu-p-600)]"><IconBaixar className="size-4" /></button>{fechar}</div>
      <div className="min-h-0 flex-1">{folha}</div>
      <div className="flex justify-center p-3 [&>button]:h-9 [&>button]:w-full [&>button]:justify-center">{memoria}</div>
    </div> : <div className="flex h-full flex-col bg-[#808080] text-white">
      <div className="flex items-center gap-2 px-6 py-6"><span className="min-w-0 flex-1 pl-14 text-[22px] leading-7">{titulo}</span>{memoria}{pilula('Enviar por e-mail', onEnviarEmail)}{pilula('Baixar', onBaixar)}{fechar}</div>
      <div className="mx-auto min-h-0 w-full max-w-[562px] flex-1 pb-6">{folha}</div>
    </div>}
  </Casca>
}
const exemplosIA = [{ emoji: '😃', texto: 'Gerar texto para o dia dos pais bem entusiasmado' }, { emoji: '🌞', texto: 'Escreva uma mensagem motivacional de bom dia' }, { emoji: '🎄', texto: 'Crie uma postagem natalina em forma de poema' }]
export type FaseChatIA = 'inicial' | 'digitando' | 'gerando' | 'resultado'
function LogoIA({ className }: { className?: string }) {
  return <svg viewBox="0 0 32 32" aria-hidden className={className}><path d="M16 16V2a14 14 0 0 1 14 14z" fill="#D7382E" /><path d="M16 16h14a14 14 0 0 1-14 14z" fill="#27A24A" /><path d="M16 16v14A14 14 0 0 1 2 16z" fill="#F0B429" /><path d="M16 16H2A14 14 0 0 1 16 2z" fill="#14B8C8" /></svg>
}
export function PainelChatIA({ fase, prompt, resultado, onPrompt, onEnviar, onUsarTexto, onFechar, onExemplo, largo, className }: {
  fase: FaseChatIA; prompt: string; resultado?: string; onPrompt?: (v: string) => void; onEnviar?: () => void; onUsarTexto?: () => void; onFechar?: () => void; onExemplo?: (t: string) => void; largo?: boolean; className?: string
}) {
  const gerando = fase === 'gerando'
  const comTexto = fase === 'digitando' || gerando
  return <div className={cn('flex min-h-[270px] flex-col gap-3 rounded-2xl bg-[#E1E5F8] p-3', largo ? 'w-[480px]' : 'w-[328px]', 'max-w-full', className)}>
    <div className="flex items-center gap-2"><LogoIA className="size-5" /><span className="flex-1 text-base leading-6 text-[var(--edu-p-600)]">Gerar texto com IA</span>
      {onFechar && <button type="button" aria-label="Fechar" onClick={onFechar} className="grid size-5 place-items-center rounded-full bg-[#E1E3E5] text-[#444655]"><IconFechar className="size-3.5" /></button>}</div>
    <div className="flex min-h-0 flex-1 flex-col">
      {(fase === 'inicial' || fase === 'digitando') && <><p className="text-xs leading-4 text-[#15161F]">Exemplos com a ajuda da nossa IA</p>
        <ul className="mt-3 flex flex-col gap-3">{exemplosIA.map((e) => <li key={e.texto}><button type="button" onClick={() => onExemplo?.(e.texto)} className="flex items-center gap-2 text-left text-xs leading-4 text-[#15161F]"><span aria-hidden className="text-base">{e.emoji}</span>{e.texto}</button></li>)}</ul></>}
      {gerando && <div className="grid flex-1 place-items-center"><div className="flex flex-col items-center gap-1"><LogoIA className="size-14 animate-spin [animation-duration:2s]" /><span className="text-xs leading-4 text-[var(--edu-p-600)]">Gerando...</span></div></div>}
      {fase === 'resultado' && <div><p className="text-xs leading-4 text-[#15161F]">{resultado}</p><div className="mt-2 flex justify-end"><button type="button" onClick={onUsarTexto} className="text-xs leading-4 font-medium text-[var(--edu-p-600)]">Usar texto</button></div></div>}
    </div>
    <form onSubmit={(e) => { e.preventDefault(); if (prompt.trim() && !gerando) onEnviar?.() }} className={cn('flex items-end gap-2 bg-white p-1 pl-4', comTexto ? 'rounded-2xl' : 'rounded-[28px]')}>
      <textarea value={prompt} onChange={(e) => onPrompt?.(e.target.value)} disabled={gerando} rows={comTexto ? 3 : 1} placeholder="Digite aqui" aria-label="Descreva o texto" className="min-h-9 min-w-0 flex-1 resize-none self-center bg-transparent py-2 text-xs leading-4 text-[#15161F] outline-none placeholder:text-[#8B8B97] disabled:text-[#8B8B97]" />
      <button type="submit" aria-label="Gerar texto" disabled={gerando || !prompt.trim()} className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--edu-p-600)] text-white disabled:opacity-30"><IconEnviar className="size-5" /></button>
    </form>
  </div>
}
export function ModalChatIA({ aberto, onFechar, onUsarTexto, gerar, largo }: { aberto: boolean; onFechar: () => void; onUsarTexto: (texto: string) => void; gerar?: (prompt: string) => Promise<string>; largo?: boolean }) {
  const [prompt, setPrompt] = useState('')
  const [fase, setFase] = useState<FaseChatIA>('inicial')
  const [resultado, setResultado] = useState('')
  const padrao = async () => { await new Promise((r) => setTimeout(r, 1200)); return 'Depois de uma manhã cheia de aprendizados, chega um dos momentos mais importantes do dia: a hora do almoço. Mais do que apenas uma refeição, essa pausa é essencial para o corpo e para a mente.' }
  const enviar = async () => { setFase('gerando'); setResultado(await (gerar ?? padrao)(prompt)); setFase('resultado') }
  return <Casca aberto={aberto} onFechar={onFechar} titulo="Gerar texto com IA" className="w-auto max-w-none bg-transparent">
    <PainelChatIA fase={fase} prompt={prompt} resultado={resultado} largo={largo} onFechar={onFechar} onExemplo={(t) => { setPrompt(t); setFase('digitando') }}
      onPrompt={(v) => { setPrompt(v); if (fase === 'inicial' || fase === 'resultado') setFase(v ? 'digitando' : 'inicial') }} onEnviar={enviar} onUsarTexto={() => { onUsarTexto(resultado); onFechar() }} />
  </Casca>
}
export function ModalOpiniao({ aberto, onFechar, tipo = 'nps', descricao, onEnviar }: { aberto: boolean; onFechar: () => void; tipo?: 'nps' | 'csat'; descricao?: string; onEnviar: (nota: number, comentario: string) => void }) {
  const [nota, setNota] = useState(1)
  const [comentario, setComentario] = useState('')
  const total = tipo === 'nps' ? 10 : 7
  const rotulos = tipo === 'nps' ? ['Difícil', 'Fácil'] : ['Muito Difícil', 'Muito Fácil']
  return <Casca aberto={aberto} onFechar={onFechar} titulo="Queremos saber sua opinião!" className="max-w-[400px] rounded-2xl bg-white">
    <div className="relative flex flex-col gap-4 p-6">
      <button type="button" aria-label="Fechar" onClick={onFechar} className="absolute top-4 right-4 grid size-[30px] place-items-center rounded-full bg-[#F2F4F6] text-[#444655]"><IconFechar className="size-[18px]" /></button>
      <div className="px-6 text-center"><h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">Queremos saber sua opinião!</h2>{descricao && <p className="mt-3 text-base leading-6 font-medium text-[#15161F]">{descricao}</p>}</div>
      <div>
        <div role="radiogroup" aria-label="Nota" className="flex justify-between gap-1">{Array.from({ length: total }, (_, i) => i + 1).map((n) => <button key={n} type="button" role="radio" aria-checked={nota === n} onClick={() => setNota(n)}
          className={cn('grid h-12 flex-1 place-items-center rounded-2xl border text-base leading-6', nota === n ? 'border-[var(--edu-p-600)] bg-[var(--edu-p-600)] text-white' : 'border-[#E1E7F8] bg-white text-[#15161F]')}>{n}</button>)}</div>
        <div className="mt-1 flex justify-between text-xs leading-4 text-[#444655]"><span>{rotulos[0]}</span><span>{rotulos[1]}</span></div>
      </div>
      <CampoTextoLongo rotulo="Comentar" valor={comentario} onChange={setComentario} limite={500} linhas={3} />
      <button type="button" onClick={() => { onEnviar(nota, comentario); onFechar() }} className="h-10 rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium text-white">Enviar</button>
    </div>
  </Casca>
}
