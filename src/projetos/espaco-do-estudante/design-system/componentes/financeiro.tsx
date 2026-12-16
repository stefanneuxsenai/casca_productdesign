import { Alerta } from '@/components/ui/alert'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import { CaixaSelecao } from './caixa-selecao'
import IconCopiar from '~icons/material-symbols/content-copy-rounded'
import IconCopiado from '~icons/material-symbols/check-rounded'
import IconInfo from '~icons/material-symbols/info-rounded'
import IconQr from '~icons/material-symbols/qr-code-rounded'
import IconCartao from '~icons/material-symbols/credit-card-outline'
import IconEstrela from '~icons/material-symbols/star-rounded'
import IconBaixar from '~icons/material-symbols/download-rounded'
import IconVer from '~icons/material-symbols/visibility-rounded'
import IconAdicionar from '~icons/material-symbols/add-rounded'
import IconAvancar from '~icons/material-symbols/arrow-forward-ios-rounded'
import IconEscanear from '~icons/material-symbols/fit-screen-rounded'
import IconEscudo from '~icons/material-symbols/shield-lock-rounded'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { BarraAcoes, BotaoCheio, BotaoContorno, Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
import { FabFechar } from './acoes'
import { FolhaModal } from './folha-modal'
// Componentes do Financeiro (Figma ↳ Estudante › Financeiro - NOVO, nó 96862:44806):
//   CaixaSelecao     = Checkboxes 18px (raio 2, contorno 2px #8B8B97; marcado/parcial na cor principal), área de toque 40px.
//   ResumoCobrancas  = "Resumo": barra de 8px (Pagos #27862C, Vencido #D41F1F, A vencer #BB6401) e legenda 12/16 #8B8B97.
//   AvisoInfo        = Alert_Action informativo (#D6EDFF, info #107CD1): título 12/16 Bold e texto 12/16.
//   CartaoCobranca   = Card_Payment_Finance: seleção, situação (Tag sm), parcela (Tag Neutral Primary), linha digitável
//                      com copiar, (i) com a dica do curso, vencimento, valor 14/20 Medium; abaixo da divisória
//                      "Pagamento via:" e as ações (botões 50×30 com contorno: cartão vinculado, QR-code, boleto).
//   DicaCurso        = Tooltip (#0D2ACF, raio 8, seta embaixo): texto 14/20 branco.
//   DialogoQrCode    = Modal - pagar com qr code (45015); FolhaCartaoVinculado = Modal sheet - Cartão vinculado (45106)
//                      com LinhaCartao (apelido, bandeira Mastercard e final do cartão).

export { CaixaSelecao }

export const coresCobranca = { pagos: '#27862C', vencido: '#D41F1F', aVencer: '#BB6401', aguardando: 'var(--edu-p-600)' } as const
/** App (resumo_widget): só entram na barra e na legenda as situações que têm cobrança; "Aguardando" é separada de "A vencer". */
export function ResumoCobrancas({ pagos, vencidos, aVencer, aguardando = 0 }: { pagos: number; vencidos: number; aVencer: number; aguardando?: number }) {
  const total = pagos + vencidos + aVencer + aguardando || 1
  const dd = (n: number) => String(n).padStart(2, '0') // Figma: "10 Pagos", "03 Vencido", "02 A vencer"
  const itens = [{ n: pagos, rotulo: 'Pagos', cor: coresCobranca.pagos, num: dd(pagos) }, { n: aVencer, rotulo: 'A vencer', cor: coresCobranca.aVencer, num: dd(aVencer) }, { n: aguardando, rotulo: 'Aguardando', cor: coresCobranca.aguardando, num: dd(aguardando) }, { n: vencidos, rotulo: 'Vencido', cor: coresCobranca.vencido, num: dd(vencidos) }].filter((i) => i.n > 0)
  return <section className="flex flex-col gap-3 rounded-xl bg-white px-4 py-2">
    <h2 className="text-sm leading-5 !font-normal tracking-[0.25px] !text-[#15161F]">Resumo</h2>
    <div className="flex h-2 overflow-hidden rounded-full" role="img" aria-label={`${pagos} pagos, ${vencidos} vencidos, ${aVencer} a vencer, ${aguardando} aguardando`}>{itens.map((i) => <span key={i.rotulo} style={{ width: `${(i.n / total) * 100}%`, background: i.cor }} />)}</div>
    <div className="flex items-center justify-between gap-3 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{itens.map((i) => <span key={i.rotulo} className="flex items-center gap-1"><span aria-hidden className="size-2 rounded-full" style={{ background: i.cor }} />{i.num} {i.rotulo}</span>)}</div>
  </section>
}

/** Alert_Action: informativo (#D6EDFF, ícone #107CD1) ou aviso (#FFE8CD, ícone #BB6401); título em negrito, salvo `tituloRegular`. */
export function AvisoInfo({ titulo, texto, esquema = 'info', tituloRegular }: { titulo: string; texto?: string; esquema?: 'info' | 'aviso'; tituloRegular?: boolean }) {
  return <Alerta tipo={esquema === 'info' ? 'info' : 'warning'} titulo={tituloRegular ? undefined : titulo}>{tituloRegular ? <p>{titulo}</p> : null}{texto ? <p>{texto}</p> : null}</Alerta>
}

/** Dica (Tooltip) que abre acima do botão ao tocar; fecha tocando fora. */
export function DicaCurso({ texto, children }: { texto: string; children: (abrir: () => void, aberta: boolean) => ReactNode }) {
  const [aberta, setAberta] = useState(false)
  const caixa = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!aberta) return
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberta(false) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberta])
  return <span ref={caixa} className="relative inline-flex">
    {children(() => setAberta((v) => !v), aberta)}
    {aberta && <span role="tooltip" className="absolute bottom-full left-[-8px] z-30 mb-1 flex w-[296px] flex-col items-start drop-shadow-[0_4px_6px_rgb(0_0_0/0.15)]">
      <span className="w-full rounded-lg bg-[var(--edu-p-700)] p-3 text-sm leading-5 tracking-[0.25px] text-white">{texto}</span>
      <span aria-hidden className="ml-[17px] -mt-[6px] size-3 rotate-45 rounded-[1px] bg-[var(--edu-p-700)]" />
    </span>}
  </span>
}

export type SituacaoCobranca = 'A vencer' | 'Aguardando' | 'Vencida' | 'Pago' | 'Cancelado'
export const esquemaCobranca: Record<SituacaoCobranca, EsquemaEtiqueta> = { 'A vencer': 'aviso', Aguardando: 'marca', Vencida: 'perigo', Pago: 'positivo', Cancelado: 'neutro' }
export type AcaoCobranca = 'pagar' | 'cartao' | 'qrcode' | 'boleto'
/** `desconto`: selo "Pague até {vencimento} e ganhe {desconto} de desconto"; `alteracaoPendente`: ações de pagamento desabilitadas (app). */
export type Cobranca = { id: string; situacao: SituacaoCobranca; parcela: string; linha: string; vencimento: string; prazo?: string; valor: string; via: string; curso: string; acoes: AcaoCobranca[]; desconto?: string; alteracaoPendente?: boolean }
const iconeAcao = { pagar: IconCartao, cartao: IconVer, qrcode: IconQr, boleto: IconBaixar }
const rotuloAcao = { pagar: 'Pagar agora', cartao: 'Ver cartão vinculado', qrcode: 'Pagar com QR-code', boleto: 'Ver boleto' }
const dicaPendente = 'Pagamento indisponível enquanto a alteração da forma de pagamento estiver pendente'

const rotuloAcaoDesktop = { pagar: 'Pagar agora', cartao: 'Ver cartão', qrcode: 'QR Code', boleto: 'Baixar' }
/** `desktop` (homolog): cartão horizontal em duas partes. À esquerda a seleção, a situação, a linha com copiar, o vencimento e o valor; à direita, separado por uma linha, "Pagamento via" e as ações em botões com nome. */
export function CartaoCobranca({ cobranca: c, selecionada, onSelecionar, onAcao, onVerValor, desktop }: { cobranca: Cobranca; selecionada: boolean; onSelecionar: (v: boolean) => void; onAcao?: (acao: AcaoCobranca) => void; onVerValor?: () => void; desktop?: boolean }) {
  const [copiado, setCopiado] = useState(false)
  // App (cobranca_widget): toast de cópia conforme a forma de pagamento
  const copiar = () => {
    navigator.clipboard?.writeText(c.linha).catch(() => undefined); setCopiado(true); setTimeout(() => setCopiado(false), 1500)
    if (c.via === 'Boleto') toast.success('Código do boleto copiado', { description: 'O código do boleto foi copiado para a área de transferência.' })
    else if (c.via === 'Pix') toast.success('Código Pix copiado', { description: 'O código Pix foi copiado para a área de transferência.' })
    else toast.success('Código copiado', { description: 'O número do documento foi copiado para a área de transferência.' })
  }
  if (desktop) return <article className="flex overflow-hidden rounded-xl bg-white">
    <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <div className="flex items-center gap-2">
        <CaixaSelecao marcado={selecionada} onChange={onSelecionar} rotulo={`Selecionar cobrança de ${c.vencimento}`} />
        <Etiqueta esquema={esquemaCobranca[c.situacao]}>{c.situacao}</Etiqueta>
        <span className="inline-flex h-5 items-center rounded-full bg-[#EDEFF1] px-2 py-0.5 text-xs leading-4 font-medium tracking-[0.5px] text-[#15161F]">{c.parcela}</span>
        <span className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-[#F2F4F6] p-2">
          <span className="min-w-0 flex-1 truncate text-xs leading-4 tracking-[0.4px] text-[#15161F]">{c.linha}</span>
          <button type="button" onClick={copiar} aria-label={copiado ? 'Código copiado' : 'Copiar código'} title={copiado ? 'Copiado' : 'Copiar'} className="relative grid size-5 shrink-0 place-items-center rounded-full text-[#8B8B97] before:absolute before:-inset-[5px] before:rounded-full active:before:bg-[#15161F]/10">{copiado ? <IconCopiado className="size-[18px] text-[#27862C]" /> : <IconCopiar className="size-[18px]" />}</button>
        </span>
      </div>
      <div className="flex h-[30px] items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
          <DicaCurso texto={c.curso}>{(abrir, aberta) => <button type="button" onClick={abrir} aria-expanded={aberta} aria-label="Curso da cobrança" className="grid size-[30px] shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] hover:bg-[#F2F4F6]"><IconInfo className="size-[18px]" /></button>}</DicaCurso>
          <span>Venc.: {c.vencimento}</span>{c.prazo && <><span aria-hidden>•</span><span>{c.prazo}</span></>}
        </span>
        <button type="button" onClick={onVerValor} className="shrink-0 text-xs leading-4 font-bold tracking-[0.4px] text-[#15161F]">{c.valor}</button>
      </div>
      {c.desconto && <p className="flex items-center gap-1 rounded-full bg-[#D0FFD2] px-2 py-1 text-xs leading-4 font-medium tracking-[0.4px] text-[#27862C]"><IconEstrela className="size-4 shrink-0" aria-hidden />Pague até {c.vencimento} e ganhe {c.desconto} de desconto</p>}
    </div>
    <div className="flex w-[298px] shrink-0 flex-col gap-2 border-l border-[#E1E7F8] p-4">
      <span className="flex flex-col gap-0.5 text-xs leading-4"><span className="tracking-[0.4px] text-[#444655]">Pagamento via</span><span className="font-bold tracking-[0.4px] text-[#15161F]">{c.via}</span>{c.alteracaoPendente && <span className="tracking-[0.4px] text-[#BB6401]">Alteração da forma de pagamento já solicitada</span>}</span>
      {c.acoes.map((a) => { const Icone = iconeAcao[a]; const bloqueada = !!c.alteracaoPendente && a !== 'cartao'; return <button key={a} type="button" title={bloqueada ? dicaPendente : rotuloAcao[a]} disabled={bloqueada} onClick={() => onAcao?.(a)} className="flex h-8 w-full items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-800)] hover:bg-[#F2F4F6] disabled:cursor-not-allowed disabled:opacity-40"><Icone className="size-[18px]" aria-hidden />{rotuloAcaoDesktop[a]}</button> })}
    </div>
  </article>
  return <article className="flex flex-col rounded-xl bg-white">
    <div className="flex flex-col gap-3 border-b border-[#E1E7F8] p-3">
      <div className="flex h-5 items-center justify-between gap-3">
        <CaixaSelecao marcado={selecionada} onChange={onSelecionar} rotulo={`Selecionar cobrança de ${c.vencimento}`} />
        <span className="flex items-center gap-2"><Etiqueta esquema={esquemaCobranca[c.situacao]}>{c.situacao}</Etiqueta><span className="inline-flex h-5 items-center rounded-full bg-[#EDEFF1] px-2 py-0.5 text-xs leading-4 font-medium tracking-[0.5px] text-[#15161F]">{c.parcela}</span></span>
      </div>
      <div className="flex items-center gap-2 rounded-lg bg-[#F2F4F6] p-2">
        <span className="min-w-0 flex-1 truncate text-xs leading-4 tracking-[0.4px] text-[#15161F]">{c.linha}</span>
        <button type="button" onClick={copiar} aria-label={copiado ? 'Código copiado' : 'Copiar código'} title={copiado ? 'Copiado' : 'Copiar'} className="relative grid size-5 shrink-0 place-items-center rounded-full text-[#8B8B97] before:absolute before:-inset-[5px] before:rounded-full active:before:bg-[#15161F]/10">
          {copiado ? <IconCopiado className="size-[18px] text-[#27862C]" /> : <IconCopiar className="size-[18px]" />}
        </button>
      </div>
      <div className="flex h-[30px] items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
          <DicaCurso texto={c.curso}>{(abrir, aberta) => <button type="button" onClick={abrir} aria-expanded={aberta} aria-label="Curso da cobrança" className="grid size-[30px] shrink-0 place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] active:bg-[#F2F4F6]"><IconInfo className="size-[18px]" /></button>}</DicaCurso>
          <span>Venc.:</span><span>{c.vencimento}</span>{c.prazo && <><span aria-hidden>•</span><span>{c.prazo}</span></>}
        </span>
        <button type="button" onClick={onVerValor} className="shrink-0 text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F]">{c.valor}</button>
      </div>
      {c.desconto && <p className="flex items-center gap-1 rounded-full bg-[#D0FFD2] px-2 py-1 text-xs leading-4 font-medium tracking-[0.4px] text-[#27862C]"><IconEstrela className="size-4 shrink-0" aria-hidden />Pague até {c.vencimento} e ganhe {c.desconto} de desconto</p>}
    </div>
    <div className="flex items-center justify-between gap-2 px-3 pt-2 pb-3">
      <span className="flex flex-col gap-1 text-xs leading-4"><span className="tracking-[0.4px] text-[#444655]">Pagamento via:</span><span className="font-medium tracking-[0.5px] text-[#15161F]">{c.via}</span>{c.alteracaoPendente && <span className="tracking-[0.4px] text-[#BB6401]">Alteração da forma de pagamento já solicitada</span>}</span>
      <span className="flex gap-2">{c.acoes.map((a) => { const Icone = iconeAcao[a]; const bloqueada = !!c.alteracaoPendente && a !== 'cartao'; return <button key={a} type="button" aria-label={rotuloAcao[a]} title={bloqueada ? dicaPendente : rotuloAcao[a]} disabled={bloqueada} onClick={() => onAcao?.(a)} className="grid h-[30px] w-[50px] place-items-center rounded-full border border-[#E1E7F8] bg-white text-[var(--edu-p-800)] active:bg-[#F2F4F6] disabled:cursor-not-allowed disabled:opacity-40"><Icone className="size-[18px]" /></button> })}</span>
    </div>
  </article>
}

/** Modal - pagar com qr code (45015): diálogo centrado 328px, raio 18, QR com contorno, instrução, copiar e compartilhar. */
export function DialogoQrCode({ aberto, onFechar, imagem, codigo, valor }: { aberto: boolean; onFechar: () => void; imagem: string; codigo: string; /** App: "Valor: R$ …" abaixo do título. */ valor?: string }) {
  const caixa = useRef<HTMLDivElement>(null)
  const [copiado, setCopiado] = useState(false)
  const copiar = () => { navigator.clipboard?.writeText(codigo).catch(() => undefined); setCopiado(true); setTimeout(() => setCopiado(false), 1500); toast.success('Código Pix copiado', { description: 'O código Pix foi copiado para a área de transferência.' }) }
  const compartilhar = () => { if (navigator.share) navigator.share({ title: 'Código de pagamento', text: codigo }).catch(() => undefined); else copiar() }
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="dialogo-qr-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="dialogo-qr"
        className="fixed top-1/2 left-1/2 z-50 flex w-[328px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-6 rounded-[18px] bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
        <FabFechar className="absolute top-0 right-0.5" onClick={onFechar} />
        <DialogPrimitive.Title className="w-full px-6 text-center text-[22px] leading-7 !font-bold !text-[#15161F]">Pagar com QR-code</DialogPrimitive.Title>
        {valor && <p className="-mt-3 text-sm leading-5 tracking-[0.25px]">Valor: {valor}</p>}
        <div className="grid size-[246px] place-items-center rounded-xl border border-[#E1E7F8] bg-white p-6"><img src={imagem} alt="QR-Code para pagamento" className="size-[198px]" /></div>
        <p className="text-center text-sm leading-5 tracking-[0.25px]">Aponte a câmera do seu celular para o QR-Code a cima para efetuar o pagamento direto pelo aplicativo do seu banco.</p>
        <div className="flex w-full flex-col gap-2">
          <BotaoContorno className="w-full" icone={copiado ? <IconCopiado aria-hidden /> : <IconCopiar aria-hidden />} onClick={copiar}>{copiado ? 'Código Pix copiado' : 'Copiar código Pix'}</BotaoContorno>
          <BotaoContorno className="w-full" onClick={compartilhar}>Compartilhar</BotaoContorno>
        </div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

/** Bandeira Mastercard (Payment method / Mastercard): 34×26, raio 4, contorno #EAECF0. */
export function BandeiraMastercard() {
  return <span aria-label="Mastercard" role="img" className="grid h-[26px] w-[34px] shrink-0 place-items-center rounded border border-[#EAECF0] bg-white">
    <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden><circle cx="6" cy="6" r="6" fill="#EB001B" /><circle cx="14" cy="6" r="6" fill="#F79E1B" /><path d="M10 1.53a6 6 0 0 1 0 8.94 6 6 0 0 1 0-8.94Z" fill="#FF5F00" /></svg>
  </span>
}
export type CartaoPagamento = { apelido: string; final: string }
/** Linha do cartão (header-container #1932D4/5, raio 8): apelido 12/16, bandeira e "**** **** final" 16/24. */
export function LinhaCartao({ cartao }: { cartao: CartaoPagamento }) {
  return <div className="flex items-center justify-between gap-2 rounded-lg bg-[var(--edu-p-600)]/5 px-3 py-2">
    <span className="min-w-0 flex-1 truncate text-xs leading-4 tracking-[0.4px] text-[#15161F]">{cartao.apelido}</span>
    <span className="flex items-center gap-3.5"><BandeiraMastercard /><span className="flex gap-2 text-base leading-6 tracking-[0.5px]"><span className="text-[#15161F]">****</span><span className="text-[#15161F]">****</span><span className="text-[#444655]">{cartao.final}</span></span></span>
  </div>
}
/** Modal sheet - Cartão vinculado (45106): vencimento, parcela e o cartão da cobrança. */
export function FolhaCartaoVinculado({ aberto, onFechar, vencimento, parcela, cartao }: { aberto: boolean; onFechar: () => void; vencimento: string; parcela: string; cartao: CartaoPagamento }) {
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Cartão vinculado" divisoria className="rounded-t-2xl">
    <div className="flex flex-col gap-4 p-4 pb-6">
      <dl className="flex flex-col gap-2 text-xs leading-4">
        <div className="flex items-center justify-between gap-1.5"><dt className="tracking-[0.4px] text-[#444655]">Vencimento:</dt><dd className="font-medium tracking-[0.5px] text-[#15161F]">{vencimento}</dd></div>
        <div className="flex items-center justify-between gap-1.5"><dt className="tracking-[0.4px] text-[#444655]">Parcela:</dt><dd className="font-medium tracking-[0.5px] text-[#15161F]">{parcela}</dd></div>
      </dl>
      <LinhaCartao cartao={cartao} />
    </div>
  </FolhaModal>
}

// ── Meus cartões (Gestão de Cartões 44863 / 44878, ModalSheet - Credit_Card 44992, Modal - excluir cartão 44995) ──
export type CartaoSalvo = { id: string; apelido: string; final: string }
/** List_Card_Line: bandeira, "apelido • **** **** final" 14/20 e "Inativar" (app; Figma: "Excluir") 14/20 Medium #D41F1F. */
function LinhaCartaoSalvo({ cartao, onExcluir }: { cartao: CartaoSalvo; onExcluir: () => void }) {
  return <li className="flex items-center gap-3 py-2 pr-4 pl-2">
    <BandeiraMastercard />
    <span className="flex min-w-0 flex-1 items-center gap-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span className="truncate">{cartao.apelido}</span><span aria-hidden>•</span><span className="flex shrink-0 gap-1"><span>****</span><span>****</span><span>{cartao.final}</span></span></span>
    <button type="button" onClick={onExcluir} aria-label={`Inativar ${cartao.apelido}`} className="shrink-0 text-sm leading-5 font-medium tracking-[0.1px] text-[#D41F1F]">Inativar</button>
  </li>
}
/** List_Card_SENAI_SESI: "Meus cartões" 14/20 Bold na cor principal com o logo, aviso 12/16, lista com contorno e "Novo cartão". */
export function GrupoCartoes({ instituicao, logo, cartoes, onExcluir, onNovo, desktop }: { instituicao: 'SENAI' | 'SESI'; logo: ReactNode; cartoes: CartaoSalvo[]; onExcluir: (c: CartaoSalvo) => void; onNovo: () => void; /** Homolog: "Novo cartão" em botão com contorno à direita do título, em vez de centralizado embaixo. */ desktop?: boolean }) {
  return <section aria-label={`Cartões ${instituicao}`} className="flex flex-col gap-4 rounded-lg bg-white p-3">
    <div className="flex items-start justify-between gap-4">
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-3"><h2 className="text-sm leading-5 !font-bold tracking-[0.1px] !text-[var(--edu-p-600)]">Meus cartões </h2>{logo}</div>
      <p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Apenas cartões salvos em serviços do {instituicao} serão exibidos aqui.</p>
    </div>
    {desktop && <button type="button" onClick={onNovo} className="flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F] hover:bg-[#F2F4F6]"><IconAdicionar className="size-[18px]" aria-hidden />Novo cartão</button>}
    </div>
    {cartoes.length > 0 && <ul className="overflow-hidden rounded-lg border border-[#E1E7F8] [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">{cartoes.map((c) => <LinhaCartaoSalvo key={c.id} cartao={c} onExcluir={() => onExcluir(c)} />)}</ul>}
    {!desktop && <button type="button" onClick={onNovo} className="mx-auto flex h-5 items-center gap-1 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)]"><IconAdicionar className="size-[18px]" aria-hidden />Novo cartão</button>}
  </section>
}

/** Text_Field_Search Type=Fill (#F2F4F6, raio 8, 48px): rótulo 12/16 e valor 16/24; erro em #D41F1F abaixo. */
function CampoCartao({ rotulo, valor, onChange, placeholder, erro, modo, className, soRotulo }: { rotulo: string; valor: string; onChange: (v: string) => void; placeholder?: string; erro?: string; modo?: 'numeric' | 'text'; className?: string; /** Rótulo 16/24 no lugar do valor enquanto vazio (campo opcional do Figma). */ soRotulo?: boolean }) {
  return <label className={cn('flex flex-col gap-1', className)}>
    <span className={cn('flex h-12 flex-col justify-center rounded-lg bg-[#F2F4F6] px-3', erro && 'ring-2 ring-[#D41F1F] ring-inset')}>
      {!(soRotulo && !valor) && <span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">{rotulo}</span>}
      <input value={valor} onChange={(e) => onChange(e.target.value)} placeholder={soRotulo ? rotulo : placeholder} aria-label={soRotulo ? rotulo : undefined} inputMode={modo} aria-invalid={!!erro} className={cn('w-full bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none', soRotulo ? 'placeholder:text-[#15161F]' : 'placeholder:text-[#8B8B97]')} />
    </span>
    {erro && <span className="px-4 text-xs leading-4 tracking-[0.4px] text-[#D41F1F]">{erro}</span>}
  </label>
}
const soDigitos = (v: string, max: number) => v.replace(/\D/g, '').slice(0, max)
const mascaraNumero = (v: string) => soDigitos(v, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
const mascaraValidade = (v: string) => { const d = soDigitos(v, 4); return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d }
/** ModalSheet - Credit_Card (44992): avisos de segurança e da cobrança de teste, campos com máscara, "Escanear cartão"
 *  (simula a leitura: preenche número, validade e nome) e "Salvar" (valida e devolve o cartão). */
export function FolhaNovoCartao({ aberto, onFechar, onSalvar }: { aberto: boolean; onFechar: () => void; onSalvar: (c: { apelido: string; final: string }) => void }) {
  const [numero, setNumero] = useState('')
  const [validade, setValidade] = useState('')
  const [cvv, setCvv] = useState('')
  const [nome, setNome] = useState('')
  const [apelido, setApelido] = useState('')
  const [lendo, setLendo] = useState(false)
  const [erros, setErros] = useState<Record<string, string>>({})
  const escanear = () => { setLendo(true); setTimeout(() => { setNumero('5234 8812 4410 7790'); setValidade('08/29'); setNome('Talya Fernandes'); setErros({}); setLendo(false) }, 900) }
  const salvar = () => {
    const e: Record<string, string> = {}
    if (soDigitos(numero, 16).length < 16) e.numero = 'Informe um número de cartão válido'
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(validade)) e.validade = !validade ? 'Informe a validade (MM/AA)' : !/^\d{2}\/\d{2}$/.test(validade) ? 'Informe a validade (MM/AA)' : 'Mês inválido'
    if (cvv.length < 3) e.cvv = 'Informe o CVV'
    if (nome.trim().split(/\s+/).length < 2) e.nome = 'Informe nome e sobrenome'
    setErros(e)
    if (!Object.keys(e).length) onSalvar({ apelido: apelido.trim() || 'Cartão de crédito', final: soDigitos(numero, 16).slice(-4) })
  }
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Novo cartão de crédito" divisoria className="rounded-t-2xl"
    rodape={<BarraAcoes>
      <BotaoContorno icone={<IconEscanear aria-hidden />} onClick={escanear} disabled={lendo}>{lendo ? 'Lendo cartão…' : 'Escanear cartão'}</BotaoContorno>
      <BotaoCheio onClick={salvar}>Salvar</BotaoCheio>
    </BarraAcoes>}>
    <div className="flex flex-col gap-4 p-4">
      <div role="note" className="flex gap-3 rounded-lg bg-[#D0FFD2] px-3 py-2">
        <IconEscudo className="size-6 shrink-0 text-[#27862C]" aria-hidden />
        <div className="flex flex-col gap-1 text-xs leading-4 tracking-[0.4px] text-[#15161F]"><p className="font-bold">As informações do seu cartão estão protegidos</p><p>Estabelecemos parcerias com plataforma de pagamentos para garantir que os detalhes do seu cartão sejam bem protegidos. Não teremos acesso as informações do seu cartão.</p></div>
      </div>
      <div className="flex flex-col gap-4">
        <p className="flex items-center gap-3 text-xs leading-4 tracking-[0.4px] text-[var(--edu-pal-blue-baby-700)]"><IconInfo className="size-6 shrink-0" aria-hidden />Faremos uma pequena cobrança com devolução automática no cartão selecionado.</p>
        <CampoCartao rotulo="Número do cartão" valor={numero} onChange={(v) => setNumero(mascaraNumero(v))} placeholder="1234 5678 9123 1234" modo="numeric" erro={erros.numero} />
        <div className="flex gap-2">
          <CampoCartao className="flex-1" rotulo="Validade" valor={validade} onChange={(v) => setValidade(mascaraValidade(v))} placeholder="11/25" modo="numeric" erro={erros.validade} />
          <CampoCartao className="flex-1" rotulo="CVV" valor={cvv} onChange={(v) => setCvv(soDigitos(v, 3))} placeholder="123" modo="numeric" erro={erros.cvv} />
        </div>
        <CampoCartao rotulo="Nome impresso no cartão" valor={nome} onChange={setNome} placeholder="Luiz André Amaro" erro={erros.nome} />
        <CampoCartao rotulo="Apelido do cartão (opcional)" valor={apelido} onChange={setApelido} soRotulo />
      </div>
    </div>
  </FolhaModal>
}

/** Modal - excluir cartão (44995; app: "Inativar cartão"): título 22/28 Bold, o cartão, "Inativar" (#D41F1F) e "Cancelar". */
export function DialogoExcluirCartao({ cartao, onFechar, onExcluir }: { cartao?: CartaoSalvo; onFechar: () => void; onExcluir: () => void }) {
  const caixa = useRef<HTMLDivElement>(null)
  const [ultimo, setUltimo] = useState(cartao)
  if (cartao && cartao !== ultimo) setUltimo(cartao)
  return <DialogPrimitive.Root open={!!cartao} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="dialogo-excluir-cartao-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="dialogo-excluir-cartao"
        className="fixed top-1/2 left-1/2 z-50 flex w-[328px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-6 rounded-[18px] bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
        <DialogPrimitive.Title className="text-[22px] leading-7 !font-bold !text-[#15161F]">Inativar cartão</DialogPrimitive.Title>
        <p className="-mt-3 text-sm leading-5 tracking-[0.25px]">Você está preste a inativar um cartão</p>
        {ultimo && <p className="flex items-center gap-3 text-sm leading-5 tracking-[0.25px]"><BandeiraMastercard /><span className="flex min-w-0 items-center gap-1"><span className="truncate">{ultimo.apelido}</span><span aria-hidden>•</span><span>****</span><span>{ultimo.final}</span></span></p>}
        <div className="flex flex-col gap-2">
          <button type="button" onClick={onExcluir} className="h-10 rounded-full bg-[#D41F1F] px-4 text-sm leading-5 font-medium tracking-[0.1px] text-[#F2F4F6] active:opacity-90">Inativar</button>
          <BotaoContorno className="w-full" onClick={onFechar}>Cancelar</BotaoContorno>
        </div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

/** "Pagar agora" (pagar_com_cartao_dialog do app): escolhe um cartão salvo; o valor é lançado no cartão, sujeito ao limite e à operadora. */
export function DialogoPagarComCartao({ aberto, onFechar, cartoes, valor, onPagar }: { aberto: boolean; onFechar: () => void; cartoes: CartaoSalvo[]; valor: string; onPagar: (cartao: CartaoSalvo) => void }) {
  const caixa = useRef<HTMLDivElement>(null)
  const [escolhido, setEscolhido] = useState<string | undefined>()
  const atual = cartoes.find((c) => c.id === escolhido) ?? cartoes[0]
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="dialogo-pagar-cartao-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="dialogo-pagar-cartao"
        className="fixed top-1/2 left-1/2 z-50 flex w-[328px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-[18px] bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
        <DialogPrimitive.Title className="text-[22px] leading-7 !font-bold !text-[#15161F]">Deseja pagar agora?</DialogPrimitive.Title>
        <DialogPrimitive.Description className="text-sm leading-5 tracking-[0.25px]">O valor será lançado no cartão selecionado, mas a confirmação depende do limite ou aprovação da operadora.</DialogPrimitive.Description>
        <p className="text-base leading-6 font-medium tracking-[0.15px]">{valor}</p>
        {cartoes.length
          ? <div role="radiogroup" aria-label="Cartão para pagamento" className="flex flex-col gap-2">{cartoes.map((c) => <button key={c.id} type="button" role="radio" aria-checked={atual?.id === c.id} onClick={() => setEscolhido(c.id)} className={cn('rounded-lg text-left', atual?.id === c.id ? 'ring-2 ring-[var(--edu-p-600)]' : 'ring-1 ring-[#E1E7F8]')}><LinhaCartao cartao={c} /></button>)}</div>
          : <p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum cartão cadastrado.</p>}
        <div className="flex flex-col gap-2">
          <BotaoCheio className="w-full" onClick={() => { if (atual) onPagar(atual) }}>Pagar agora</BotaoCheio>
          <BotaoContorno className="w-full" onClick={onFechar}>Cancelar</BotaoContorno>
        </div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

// ── Contratos vigentes (44893, detalhe 44929, vazio 44908) ──
/** comunicado_prorrogacao_widget do app: "Data de Envio", "Enviado para" e "Ver Comunicado". */
export function CartaoComunicado({ dataEnvio, enviadoPara, onVer }: { dataEnvio: string; enviadoPara: string; onVer?: () => void }) {
  return <div className="flex flex-col gap-2 rounded-xl bg-white px-4 py-3">
    <dl className="flex flex-col gap-1 text-xs leading-4">
      <div className="flex items-center justify-between gap-1.5"><dt className="tracking-[0.4px] text-[#444655]">Data de Envio</dt><dd className="font-medium tracking-[0.5px] text-[#15161F]">{dataEnvio}</dd></div>
      <div className="flex items-center justify-between gap-1.5"><dt className="tracking-[0.4px] text-[#444655]">Enviado para</dt><dd className="min-w-0 truncate text-right font-medium tracking-[0.5px] text-[#15161F]">{enviadoPara}</dd></div>
    </dl>
    <BotaoContorno className="h-8 w-full" onClick={onVer}>Ver Comunicado</BotaoContorno>
  </div>
}
/** Card_UC_Action_Status_Title-Sub: instituição (Tag sm marca), turma 14/20 Medium, matrícula 12/16 e seta. */
export function CartaoContrato({ instituicao, turma, matricula, onClick }: { instituicao: string; turma: string; matricula: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className="flex w-full flex-col gap-1 rounded-xl bg-white px-4 py-3 text-left active:bg-[#F8FAFC]">
    <Etiqueta esquema="marca">{instituicao}</Etiqueta>
    <span className="flex items-center gap-2"><span className="flex min-w-0 flex-1 flex-col gap-1"><span className="text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F]">{turma}</span><span className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Matrícula: {matricula}</span></span>
      <span aria-hidden className="grid size-[30px] shrink-0 place-items-center text-[#444655]"><IconAvancar className="size-[18px]" /></span></span>
  </button>
}
/** Cartão da forma de pagamento do contrato: bandeira 40×30, apelido 12/16 e "**** **** **** final" 14/20. */
export function CartaoFormaPagamento({ cartao }: { cartao: CartaoPagamento }) {
  return <div className="flex items-center gap-4 rounded-lg border border-[#E1E7F8] bg-white px-3 py-2">
    <span aria-label="Mastercard" role="img" className="grid h-[30px] w-10 shrink-0 place-items-center rounded border border-[#EAECF0] bg-white"><svg width="26" height="16" viewBox="0 0 20 12" aria-hidden><circle cx="6" cy="6" r="6" fill="#EB001B" /><circle cx="14" cy="6" r="6" fill="#F79E1B" /><path d="M10 1.53a6 6 0 0 1 0 8.94 6 6 0 0 1 0-8.94Z" fill="#FF5F00" /></svg></span>
    <span className="flex min-w-0 flex-col gap-1"><span className="truncate text-xs leading-4 tracking-[0.4px] text-[#15161F]">{cartao.apelido}</span><span className="flex gap-2 text-sm leading-5 tracking-[0.25px]"><span>****</span><span>****</span><span>****</span><span className="text-[#444655]">{cartao.final}</span></span></span>
  </div>
}
/** Card_Summary_Details (#F2F4F6, raio 8): porcentagem, total, divisória e "Você ira pagar" 16/24 Medium. */
export function ResumoValores({ porcentagem, total, pagar, rotuloPorcentagem = 'Porcentagem', rotuloPagar = 'Você ira pagar' }: { porcentagem: string; total: string; pagar: string; /** App (rematrícula): "Desconto (-50%)" com o valor descontado. */ rotuloPorcentagem?: string; rotuloPagar?: string }) {
  return <dl className="flex flex-col gap-2 rounded-lg bg-[#F2F4F6] px-4 py-3 text-[#15161F]">
    <div className="flex items-center justify-between text-xs leading-4"><dt className="tracking-[0.4px]">{rotuloPorcentagem}</dt><dd className="font-medium tracking-[0.5px]">{porcentagem}</dd></div>
    <div className="flex items-center justify-between border-b border-[#E1E7F8] pb-2 text-xs leading-4"><dt className="tracking-[0.4px]">Total</dt><dd className="font-medium tracking-[0.5px]">{total}</dd></div>
    <div className="flex items-center justify-between"><dt className="text-sm leading-5 font-medium tracking-[0.1px]">{rotuloPagar}</dt><dd className="text-base leading-6 font-medium tracking-[0.15px]">{pagar}</dd></div>
  </dl>
}
/** Diálogo de aviso (base do Modal - confirmação): título 22/28 Bold, texto 14/20 e OK. */
export function DialogoAviso({ aberto, onFechar, titulo, texto }: { aberto: boolean; onFechar: () => void; titulo: string; texto?: string }) {
  const caixa = useRef<HTMLDivElement>(null)
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="dialogo-aviso-overlay" className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup ref={caixa} tabIndex={-1} initialFocus={caixa} data-slot="dialogo-aviso"
        className="fixed top-1/2 left-1/2 z-50 flex w-[328px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-xl bg-white p-6 text-center text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
        <IconInfo className="size-[72px] text-[var(--edu-pal-blue-baby-700)]" aria-hidden />
        <DialogPrimitive.Title className="w-full text-[22px] leading-7 !font-bold !text-[#15161F]">{titulo}</DialogPrimitive.Title>
        {texto && <DialogPrimitive.Description className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{texto}</DialogPrimitive.Description>}
        <BotaoContorno className="w-full" onClick={onFechar}>OK</BotaoContorno>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}