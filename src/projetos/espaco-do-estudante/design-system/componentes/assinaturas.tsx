import IconPrimeira from '~icons/material-symbols/arrow-back-rounded'
import IconAnterior from '~icons/material-symbols/arrow-back-ios-new-rounded'
import IconProxima from '~icons/material-symbols/arrow-forward-ios-rounded'
import IconUltima from '~icons/material-symbols/arrow-forward-rounded'
import IconBaixar from '~icons/material-symbols/download-rounded'
import IconFechar from '~icons/material-symbols/close-small-rounded'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import { Ilustracao } from '../ilustracoes/ilustracao'
import { BotaoCheio, BotaoContorno, Etiqueta } from './desempenho-conteudo'

// Componentes da Assinatura de documentos (Figma ↳ Estudante › Assinatura de documentos, nó 96862:13312):
//   CartaoDocumentoAssinatura = Card_Doc_Image_Title_Local (Device=Mobile, Type=Estudante): branco, raio 12, padding 16,
//                               gap 12; miniatura 100px (raio 8, borda #EDEFF1); "Título - ano" 16/24 Bold (gap 6);
//                               curso, local e estudante 12/16; Tag Warning "Aguardando assinatura" ou Tag positiva
//                               "Assinado" com a data e hora 12/16 ao lado (gap 12).
//   VazioAssinatura           = Empty_File 154×112, "Nenhum documento disponível" 16/24 Bold #444655 e o apoio 14/20
//                               #8B8B97 centralizado (275px), 16px abaixo das abas.
//   CabecalhoDocumento, PaginasDocumento, BarraDocumento = [template] Modal_Signature (Visualizar documento 13352):
//                               título 14/20 e fechar Tonal 30 (padding 8 16); páginas brancas 516px com Elevation 1
//                               sobre #F2F4F6 (padding 16, gap 8, rola na vertical); barra de páginas (4 Button_Icon
//                               Standard Big Primary: primeira, anterior, próxima, última; rolam até a página)
//                               e barra de ações (baixar contorno só ícone, "Enviar via e-mail" contorno, "Assinar" cheio).

export type DocumentoCartao = { titulo: string; ano: string; curso: string; local: string; estudante: string; miniatura: string; assinadoEm?: string }

export function CartaoDocumentoAssinatura({ documento: d, onClick }: { documento: DocumentoCartao; onClick?: () => void }) {
  const conteudo = <>
    <img src={d.miniatura} alt="" className="h-[100px] w-full rounded-lg border border-[#EDEFF1] object-cover object-top" />
    <span className="flex flex-col gap-1 text-[#15161F]">
      <span className="flex gap-1.5 text-base leading-6 font-bold tracking-[0.5px]"><span>{d.titulo}</span><span>-</span><span>{d.ano}</span></span>
      <span className="text-xs leading-4 tracking-[0.4px]">{d.curso}</span>
      <span className="text-xs leading-4 tracking-[0.4px]">{d.local}</span>
      <span className="text-xs leading-4 tracking-[0.4px]">{d.estudante}</span>
    </span>
    <span className="flex items-center gap-3">
      {d.assinadoEm
        ? <><Etiqueta esquema="positivo">Assinado</Etiqueta><span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{d.assinadoEm}</span></>
        : <Etiqueta esquema="aviso">Aguardando assinatura</Etiqueta>}
    </span>
  </>
  const classe = 'flex w-full flex-col gap-3 rounded-xl bg-white p-4 text-left'
  return onClick ? <button type="button" onClick={onClick} className={`${classe} active:bg-[#F8FAFC]`}>{conteudo}</button> : <div className={classe}>{conteudo}</div>
}

export function VazioAssinatura() {
  return <div className="flex flex-col items-center gap-4 px-4 pt-4 text-center">
    <Ilustracao nome="vazio-arquivo" tamanho={154} />
    <div className="flex w-[275px] flex-col gap-3">
      <p className="text-base leading-6 font-bold tracking-[0.15px] text-[#444655]">Nenhum documento disponível</p>
      <p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Assim que estiverem disponíveis, você receberá uma notificação.</p>
    </div>
  </div>
}

export function CabecalhoDocumento({ titulo, onFechar }: { titulo: string; onFechar: () => void }) {
  return <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-4 py-2">
    <h1 className="text-sm leading-5 !font-normal tracking-[0.25px] !text-[#15161F]">{titulo}</h1>
    <button type="button" onClick={onFechar} aria-label="Fechar" title="Fechar" className="grid size-[30px] place-items-center rounded-full bg-[#F2F4F6] text-[#444655] active:bg-[#E1E3E5]"><IconFechar className="size-[18px]" aria-hidden /></button>
  </div>
}

/** Páginas do documento. Cada página tem data-pagina e scroll-margin abaixo do cabeçalho fixo (46px + 16px), para a
 *  barra de páginas levar o topo da página logo abaixo dele. */
export function PaginasDocumento({ paginas, titulo }: { paginas: string[]; titulo: string }) {
  return <div className="flex flex-col gap-2 bg-[#F2F4F6] p-4">
    {paginas.map((src, i) => <img key={i} data-pagina={i} src={src} alt={`${titulo}, página ${i + 1} de ${paginas.length}`} className="h-[516px] w-full scroll-mt-[62px] object-fill" />)}{/* a imagem exportada já traz a sombra Elevation 1 */}
  </div>
}

export type DestinoPagina = 'primeira' | 'anterior' | 'proxima' | 'ultima'
/** Leva à página pedida, a partir da página mais visível agora (a que está mais perto do topo da área rolável). */
export function irParaPagina(destino: DestinoPagina, raiz: ParentNode = document) {
  const paginas = [...raiz.querySelectorAll<HTMLElement>('[data-pagina]')]
  if (!paginas.length) return
  let rolavel = paginas[0].parentElement
  while (rolavel && !/(auto|scroll)/.test(getComputedStyle(rolavel).overflowY)) rolavel = rolavel.parentElement
  const topo = rolavel?.getBoundingClientRect().top ?? 0
  const atual = paginas.reduce((melhor, p, i) => (Math.abs(p.getBoundingClientRect().top - topo - 62) < Math.abs(paginas[melhor].getBoundingClientRect().top - topo - 62) ? i : melhor), 0)
  const alvo = { primeira: 0, anterior: Math.max(0, atual - 1), proxima: Math.min(paginas.length - 1, atual + 1), ultima: paginas.length - 1 }[destino]
  paginas[alvo].scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function BarraDocumento({ onPagina = (d) => irParaPagina(d), onBaixar, onEnviar, onAssinar }: { onPagina?: (destino: DestinoPagina) => void; onBaixar?: () => void; onEnviar?: () => void; onAssinar?: () => void }) {
  const pagina = (Icone: typeof IconPrimeira, rotulo: string, destino: DestinoPagina) => <button type="button" aria-label={rotulo} title={rotulo} onClick={() => onPagina(destino)} className="grid size-10 place-items-center rounded-full text-[var(--edu-p-600)] active:bg-[var(--edu-p-100)]"><Icone className="size-6" aria-hidden /></button>
  return <div className="flex flex-col bg-white">
    <div className="flex items-center justify-between px-4 pb-2">
      {pagina(IconPrimeira, 'Primeira página', 'primeira')}{pagina(IconAnterior, 'Página anterior', 'anterior')}{pagina(IconProxima, 'Próxima página', 'proxima')}{pagina(IconUltima, 'Última página', 'ultima')}
    </div>
    <div className="flex gap-2 px-4 pb-2">
      <BotaoContorno icone={<IconBaixar aria-hidden />} onClick={onBaixar} className="shrink-0 px-4"><span className="sr-only">Baixar documento</span></BotaoContorno>
      <BotaoContorno onClick={onEnviar} className="min-w-0 flex-1 px-2 whitespace-nowrap">Enviar via e-mail</BotaoContorno>
      <BotaoCheio onClick={onAssinar} className="min-w-0 flex-1">Assinar</BotaoCheio>
    </div>
  </div>
}

// ── Diálogos (Modal - confirmar assinatura 13357, Baixando documento 13370, Arquivo baixado! 13374) ──
// Caixa centralizada: branca, raio 12, padding 24, gap 24, 328px; título 22/28 Bold.
export function DialogoCentral({ aberto, onFechar, titulo, centro, children, className, semTitulo }: { aberto: boolean; onFechar: () => void; titulo: string; centro?: boolean; children?: ReactNode; className?: string; /** O conteúdo traz o próprio título (ex.: cabeçalho com fechar no desktop). */ semTitulo?: boolean }) {
  const caixa = useRef<HTMLDivElement>(null)
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="dialogo-assinatura-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="dialogo-assinatura"
        className={cn('fixed top-1/2 left-1/2 z-50 flex w-[328px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-6 rounded-xl bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95', centro && 'items-center text-center', className)}>
        {semTitulo || (children && centro) ? null : <DialogPrimitive.Title className="w-full text-[22px] leading-7 !font-bold !text-[#15161F]">{titulo}</DialogPrimitive.Title>}
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

/** "Assinar documento": pergunta, Assinar (cheio) e Cancelar (contorno, texto #D41F1F), 8px entre os botões. */
export function DialogoAssinar({ aberto, onFechar, onAssinar }: { aberto: boolean; onFechar: () => void; onAssinar: () => void }) {
  return <DialogoCentral aberto={aberto} onFechar={onFechar} titulo="Assinar documento">
    <DialogPrimitive.Description className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Você confirma a assinatura do documento eletronicamente?</DialogPrimitive.Description>
    <div className="flex flex-col gap-2">
      <BotaoCheio className="w-full" onClick={onAssinar}>Assinar</BotaoCheio>
      <BotaoContorno className="w-full !text-[#D41F1F]" onClick={onFechar}>Cancelar</BotaoContorno>
    </div>
  </DialogoCentral>
}

/** Confirmação de sucesso no modelo do "Arquivo baixado!" (13374): Feedback_Positive 72px e o título 22/28 Bold,
 *  sem botão; fecha ao tocar fora ou sozinho após 2,5 s. Usado no "Documento assinado!" (não existe no Figma; pedido
 *  da usuária para confirmar a assinatura). */
export function DialogoSucesso({ aberto, onFechar, titulo, botaoOk }: { aberto: boolean; onFechar: () => void; titulo: string; /** Com botão OK (Carteira de transporte, 13437): não fecha sozinho. */ botaoOk?: boolean }) {
  useEffect(() => {
    if (!aberto || botaoOk) return
    const id = setTimeout(onFechar, 2500)
    return () => clearTimeout(id)
  }, [aberto]) // eslint-disable-line react-hooks/exhaustive-deps
  return <DialogoCentral aberto={aberto} onFechar={onFechar} titulo={titulo} centro>
    <Ilustracao nome="feedback-positivo" tamanho={72} />
    <DialogPrimitive.Title className="w-full text-[22px] leading-7 !font-bold !text-[#15161F]">{titulo}</DialogPrimitive.Title>
    {botaoOk && <BotaoContorno className="w-full" onClick={onFechar}>OK</BotaoContorno>}
  </DialogoCentral>
}

/** Loader (4 variantes trocando a cada 0,3 s: 20%, 45%, 75%, 100%) e, ao terminar, "Arquivo baixado!" com o
 *  Feedback_Positive 72px; chama `onConcluir` ao chegar a 100% (o download de fato). Fecha ao tocar fora ou após 2,5 s. */
const passos = [20, 45, 75, 100]
export function DialogoBaixar({ aberto, onFechar, onConcluir }: { aberto: boolean; onFechar: () => void; onConcluir?: () => void }) {
  const [passo, setPasso] = useState(0)
  const concluir = useRef(onConcluir)
  concluir.current = onConcluir
  useEffect(() => {
    if (!aberto) return
    setPasso(0)
    const ids = passos.map((_, i) => setTimeout(() => setPasso(i), i * 300))
    ids.push(setTimeout(() => { setPasso(passos.length); concluir.current?.() }, passos.length * 300))
    ids.push(setTimeout(onFechar, passos.length * 300 + 2500))
    return () => ids.forEach(clearTimeout)
  }, [aberto]) // eslint-disable-line react-hooks/exhaustive-deps
  const pronto = passo >= passos.length
  const pct = passos[Math.min(passo, passos.length - 1)]
  return <DialogoCentral aberto={aberto} onFechar={onFechar} titulo={pronto ? 'Arquivo baixado!' : 'Baixando documento'} centro>
    {pronto
      ? <><Ilustracao nome="feedback-positivo" tamanho={72} /><DialogPrimitive.Title className="w-full text-[22px] leading-7 !font-bold !text-[#15161F]">Arquivo baixado!</DialogPrimitive.Title></>
      : <><DialogPrimitive.Title className="w-full text-[22px] leading-7 !font-bold !text-[#15161F]">Baixando documento</DialogPrimitive.Title>
        <div className="flex h-3.5 w-full items-center gap-2" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
          <span className="h-1 flex-1 overflow-hidden rounded-3xl bg-[#D9DBDC]"><span className="block h-full rounded-3xl bg-[var(--edu-p-600)] transition-[width] duration-300" style={{ width: `${pct}%` }} /></span>
          <span className="w-[33px] text-center text-xs leading-4 text-[#FF7352]">{pct}%</span>
        </div></>}
  </DialogoCentral>
}
