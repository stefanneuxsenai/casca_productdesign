import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import IconCopiar from '~icons/material-symbols/content-copy-rounded'
import IconFechar from '~icons/material-symbols/close-rounded'
import { Ilustracao } from '../ilustracoes/ilustracao'
import simboloApp from '../marca/svg/simbolo-espaco-estudante.svg'
import { cn } from '@/lib/utils'
import IconSetaDireita from '~icons/material-symbols/arrow-forward-ios-rounded'
import IconOlho from '~icons/material-symbols/visibility-rounded'
import IconCerto from '~icons/material-symbols/check-rounded'
import IconCima from '~icons/material-symbols/keyboard-arrow-up-rounded'
import IconBaixo from '~icons/material-symbols/keyboard-arrow-down-rounded'
import IconMais from '~icons/material-symbols/add-rounded'
import { AvatarEdu } from './avatar'
import { CaixaSelecao } from './caixa-selecao'
import { Radio } from './radio-select'
import { BandeiraMastercard, type CartaoSalvo } from './financeiro'
import { IconeMetodo } from './rematricula'
import { Marca } from '../marca/marca'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
import materialGenerico from '../ilustracoes/img/kit-material/material-generico.png'
import bannerFundoDesktop from '../ilustracoes/img/kit-material/banner-fundo-desktop.svg'
import bannerFundoMobile from '../ilustracoes/img/kit-material/banner-fundo-mobile.svg'
import bannerLivro from '../ilustracoes/img/kit-material/banner-livro.svg'
import fotoDependente1 from '../ilustracoes/img/responsavel/dependente-1.png'
import fotoDependente2 from '../ilustracoes/img/responsavel/dependente-2.png'
import fotoDependente3 from '../ilustracoes/img/responsavel/dependente-3.png'
// Kit Material / Comprar Material do Responsável (Figma ↳ Kit Material, 98911:126905).
//   SituacaoKit        = situações do material: disponível para compra, aguardando pagamento, pago (aguarde contato), entregue e
//                        aguardando pagamento de outro responsável.
//   EtiquetaSituacaoKit= Tag_Basic Variant=Secondary, 24px em pílula, com seta (disponível, abre a compra) ou olho (abre o detalhe).
//   CaixaDescricaoKit  = caixa cinza "Descrição" com 2 linhas e o link "Ver mais" na ponta da segunda linha.
//   CardMetadataKit    = Card_Metadata_Student_Details Type=KIT (Dispositivo=Desktop e Mobile): avatar do material, nome do dependente,
//                        título e "R$ valor até data", e a caixa de descrição.
export type SituacaoKit = 'disponivel' | 'aguardando' | 'pago' | 'pendencia' | 'entregue' | 'aguardando-outro' | 'recusado'
export const situacaoKit: Record<SituacaoKit, { rotulo: (responsavel?: string) => string; esquema: EsquemaEtiqueta; abre: 'compra' | 'detalhe' }> = {
  disponivel: { rotulo: () => 'Disponível para compra', esquema: 'aviso', abre: 'compra' },
  aguardando: { rotulo: () => 'Aguardando pagamento', esquema: 'secundaria', abre: 'detalhe' },
  pago: { rotulo: () => 'Pago, aguardando retirada', esquema: 'info', abre: 'detalhe' },
  pendencia: { rotulo: () => 'Aguardando pagamento', esquema: 'secundaria', abre: 'detalhe' },
  recusado: { rotulo: () => 'Pagamento não aprovado', esquema: 'perigo', abre: 'detalhe' },
  entregue: { rotulo: () => 'Entregue', esquema: 'positivo', abre: 'detalhe' },
  'aguardando-outro': { rotulo: (responsavel) => `Compra feita por ${responsavel ?? '{Responsável}'}`, esquema: 'positivo', abre: 'detalhe' },
}
export function EtiquetaSituacaoKit({ situacao, responsavel, className, semIcone }: { situacao: SituacaoKit; responsavel?: string; className?: string; /** No pedido concluído a etiqueta é só informativa, sem seta nem olho. */ semIcone?: boolean }) {
  const s = situacaoKit[situacao]
  return <Etiqueta esquema={s.esquema} className={cn('h-6 py-1', semIcone ? 'px-3' : 'pr-1', className)}>
    <span className="truncate">{s.rotulo(responsavel)}</span>
    {!semIcone && (s.abre === 'compra' ? <IconSetaDireita className="size-4 shrink-0" aria-hidden /> : <IconOlho className="size-4 shrink-0" aria-hidden />)}
  </Etiqueta>
}
export function CaixaDescricaoKit({ texto }: { texto: string }) {
  const [aberta, setAberta] = useState(false)
  return <div onClick={(e) => e.stopPropagation()} className="relative flex flex-col gap-1 rounded-xl bg-[#F2F4F6] px-3 py-2">
    <span className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Descrição</span>
    <p className={cn('text-sm leading-5 tracking-[0.25px] text-[#15161F]', !aberta && 'line-clamp-2 pr-[72px]')}>{texto}{aberta && <> <button type="button" onClick={() => setAberta(false)} className="text-xs leading-4 font-medium tracking-[0.5px] text-[var(--edu-p-600)]">Ver menos</button></>}</p>
    {!aberta && <button type="button" onClick={() => setAberta(true)} className="absolute right-3 bottom-2 bg-[#F2F4F6] pl-1 text-xs leading-4 font-medium tracking-[0.5px] text-[var(--edu-p-600)]">Ver mais</button>}
  </div>
}
// Passo a passo da compra (gaveta de 570 no Desktop, telas cheias no Mobile; Figma "KIT MATERIAIS - Compra 1/2" 98911:128116/128133).
//   PassosKit              = Group_Steps_Mark de 3 passos: atual preenchido, concluído com check e linhas que ocupam o espaço entre eles.
//   CartaoMaterialSelecionavel = Card_UC_Details_Price_Selectable (Type=Payment select/unselect): dependente, matrícula • turma, caixa com o
//                            material e o rodapé "Subtotal" (verde quando marcado, cinza quando não).
//   ResumoCompraKit        = Card_Summary_Details: linhas do pedido, "Desconto à vista" em verde, divisória e Total.
//   FormasPagamentoKit     = "Forma de pagamento": Pix, Crédito em 1 vez e Crédito Parcelado; os de cartão
//                            expandem "Meus cartões" (SESI) com radio por cartão e Novo cartão.
export function PassosKit({ atual, total = 3 }: { atual: number; total?: number }) {
  return <ol aria-label={`Passo ${atual} de ${total}`} className="flex items-center gap-2 px-16 py-0.5">
    {Array.from({ length: total }, (_, i) => i + 1).map((n) => <li key={n} aria-current={n === atual ? 'step' : undefined} className={cn('flex items-center gap-2', n > 1 && 'flex-1')}>
      {n > 1 && <span aria-hidden className="h-1 flex-1 rounded-full bg-[#E1E7F8]" />}
      <span className={cn('grid h-7 w-[29px] shrink-0 place-items-center rounded-full border text-base leading-6', n === atual ? 'border-transparent bg-[var(--edu-p-600)] text-white' : n < atual ? 'border-[var(--edu-p-100)] bg-[var(--edu-p-100)]' : 'border-[var(--edu-p-100)] bg-white text-[#15161F]')}>
        {n < atual ? <IconCerto className="size-[18px] text-[var(--edu-p-600)]" aria-label="Concluído" /> : n}
      </span>
    </li>)}
  </ol>
}
export function CartaoMaterialSelecionavel({ dependente, matricula, turma, titulo, descricao, subtotal, marcado, onChange }: { dependente: string; matricula: string; turma: string; titulo: string; descricao: string; subtotal: string; marcado: boolean; onChange: (v: boolean) => void }) {
  return <div className={cn('overflow-hidden rounded-xl border bg-white', marcado ? 'border-[var(--edu-p-600)]' : 'border-[#EDEFF1]')}>
    <label className="flex cursor-pointer items-start gap-4 border-b border-[#E1E7F8] px-4 py-2">
      <span className="min-w-0 flex-1">
        <span className={cn('block text-base leading-6 font-bold tracking-[0.5px]', marcado ? 'text-[var(--edu-p-600)]' : 'text-[#15161F]')}>{dependente}</span>
        <span className="block truncate text-xs leading-4 tracking-[0.4px] text-[#15161F]">{matricula} • {turma}</span>
      </span>
      <CaixaSelecao marcado={marcado} onChange={onChange} rotulo={`Selecionar material de ${dependente}`} className="mt-1" />
    </label>
    <div className="px-4 py-2"><div className="rounded-xl bg-[#F2F4F6] px-3 py-2">
      <p className="text-sm leading-5 tracking-[0.25px] text-[#444655]">{titulo}</p>
      <CaixaDescricaoTextoKit texto={descricao} />
    </div></div>
    <div className={cn('flex items-center justify-end px-4 py-2 text-sm leading-5 tracking-[0.25px]', marcado ? 'bg-[var(--edu-p-600)] text-white' : 'bg-[#EDEFF1] text-[#15161F]')}>Subtotal: {subtotal}</div>
  </div>
}
/** Texto de duas linhas com "Ver mais" (dentro do cartão do material, sobre o rótulo "Descrição" já substituído pelo título). */
function CaixaDescricaoTextoKit({ texto }: { texto: string }) {
  const [aberta, setAberta] = useState(false)
  return <div className="relative" onClick={(e) => e.preventDefault()}>
    <p className={cn('text-sm leading-5 tracking-[0.25px] text-[#15161F]', !aberta && 'line-clamp-2 pr-[72px]')}>{texto}{aberta && <> <button type="button" onClick={() => setAberta(false)} className="text-xs leading-4 font-medium tracking-[0.5px] text-[var(--edu-p-600)]">Ver menos</button></>}</p>
    {!aberta && <button type="button" onClick={() => setAberta(true)} className="absolute right-0 bottom-0 bg-[#F2F4F6] pl-1 text-xs leading-4 font-medium tracking-[0.5px] text-[var(--edu-p-600)]">Ver mais</button>}
  </div>
}
export function ResumoCompraKit({ linhas, desconto, rotuloDesconto, total, contorno }: { linhas: { id: string; texto: string; valor: string }[]; desconto?: string; rotuloDesconto?: string; total: string; /** Dentro do pedido concluído: caixa branca com borda, em vez da faixa cinza do rodapé. */ contorno?: boolean }) {
  return <div className={cn('flex flex-col gap-3 px-4 py-3', contorno ? 'rounded-lg border border-[#E1E7F8] bg-white' : 'bg-[#F2F4F6]')}>
    <dl className="flex flex-col gap-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
      {linhas.map((l) => <div key={l.id} className="flex items-center justify-between gap-2"><dt className="min-w-0 truncate">{l.texto}</dt><dd className="shrink-0">{l.valor}</dd></div>)}
      {desconto && <div className="flex items-center justify-between gap-2 font-medium text-[#27862C]"><dt>{rotuloDesconto}</dt><dd>-{desconto}</dd></div>}
    </dl>
    <hr className="border-[#757687]" />
    <div className="flex items-center justify-between text-[#15161F]"><span className="text-sm leading-5 font-medium">Total</span><span className="text-base leading-6 font-bold">{total}</span></div>
  </div>
}
export type FormaPagamentoKit = 'pix' | 'recorrente' | 'avista' | 'parcelado'
const formasKit: { id: FormaPagamentoKit; rotulo: string; detalhe?: string; metodo: 'pix' | 'cartao' }[] = [
  { id: 'pix', rotulo: 'Pix', detalhe: '5% de desconto sobre o total', metodo: 'pix' },
  { id: 'avista', rotulo: 'Crédito em 1 vez', detalhe: '5% de desconto sobre o total', metodo: 'cartao' },
  { id: 'parcelado', rotulo: 'Crédito Parcelado', detalhe: 'até 12x sobre o total, sem desconto', metodo: 'cartao' },
]
export function FormasPagamentoKit({ cartoes, aberta, onAbrir, forma, cartaoId, parcelas, onParcelas, maximoParcelas, onPix, onCartao, onNovoCartao }: {
  cartoes: CartaoSalvo[]; aberta?: FormaPagamentoKit; onAbrir: (f?: FormaPagamentoKit) => void; forma?: FormaPagamentoKit; cartaoId?: string
  /** Parcelas escolhidas (cartão recorrente e crédito parcelado, depois de escolher o cartão). */
  parcelas?: number; onParcelas?: (n: number) => void
  /** Máximo de parcelas liberado para o total (até 12x, parcela de no mínimo R$ 50,00). */
  maximoParcelas?: number
  onPix: () => void; onCartao: (f: FormaPagamentoKit, cartao: CartaoSalvo) => void; onNovoCartao: () => void
}) {
  return <ul className="overflow-hidden rounded-xl border border-[#E1E7F8] bg-white [&>li:not(:last-child)]:border-b [&>li:not(:last-child)]:border-[#E1E7F8]">
    {formasKit.map((f) => {
      const pix = f.id === 'pix'
      const expandida = aberta === f.id
      const Seta = expandida ? IconCima : IconBaixo
      const textoForma = <span className="flex min-w-0 flex-1 flex-col"><span className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">{f.rotulo}</span>{f.detalhe && <span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{f.detalhe}</span>}</span>
      return <li key={f.id}>
        {pix
          ? <label className="flex w-full cursor-pointer items-center gap-3 px-2 py-2 text-left active:bg-[#F8FAFC]">
            <IconeMetodo metodo={f.metodo} />{textoForma}
            <Radio marcado={forma === 'pix'} rotulo="Pix" onChange={onPix} className="-my-3 -mr-1.5" />
          </label>
          : <button type="button" aria-expanded={expandida} onClick={() => onAbrir(expandida ? undefined : f.id)} className="flex w-full items-center gap-3 px-2 py-2 text-left active:bg-[#F8FAFC]">
            <IconeMetodo metodo={f.metodo} />{textoForma}
            <Seta className="mr-1 size-6 shrink-0 text-[var(--edu-p-600)]" aria-hidden />
          </button>}
        {expandida && <div className="flex flex-col gap-3 px-4 pt-1 pb-3">
          {f.id === 'recorrente' && <p className="text-xs leading-4 tracking-[0.4px] text-[#444655]">No pagamento recorrente, a cobrança é mensal e sem comprometer o limite total. No parcelado comum, todas as parcelas são lançadas de uma vez.</p>}
          <div className="mt-1 flex items-center gap-3"><h3 className="text-sm leading-5 !font-bold !text-[var(--edu-p-600)]">Meus cartões</h3><Marca nome="sesi" altura={24} /></div>
          <p className="text-xs leading-4 tracking-[0.4px] text-[#15161F]">Apenas cartões que foram salvos em serviços do SESI serão exibidos aqui</p>
          {cartoes.length > 0
            ? <ul className="overflow-hidden rounded-lg border border-[#E1E7F8] [&>li:not(:last-child)]:border-b [&>li:not(:last-child)]:border-[#E1E7F8]">{cartoes.map((c) => <li key={c.id}>
              <label className="flex cursor-pointer items-center gap-3 px-2 py-1 active:bg-[#F8FAFC]"><BandeiraMastercard />
                <span className="flex min-w-0 flex-1 items-center gap-1.5 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span className="truncate">{c.apelido}</span><span aria-hidden>•</span><span className="shrink-0">**** **** {c.final}</span></span>
                <Radio marcado={forma === f.id && cartaoId === c.id} rotulo={`${c.apelido} final ${c.final}`} onChange={() => onCartao(f.id, c)} className="-mr-2" /></label></li>)}</ul>
            : <p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum cartão salvo</p>}
          <button type="button" onClick={onNovoCartao} className="mx-auto flex items-center gap-1 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)]"><IconMais className="size-[18px]" aria-hidden />Novo cartão</button>
          {(f.id === 'recorrente' || f.id === 'parcelado') && forma === f.id && cartaoId && onParcelas && <CampoParcelasKit valor={parcelas} onChange={onParcelas} maximo={maximoParcelas} />}
        </div>}
      </li>
    })}
  </ul>
}
/** Banner "Comprar Material" da Home do Responsável (Figma desktop 99048:120932, 604×90, e mobile 98968:70652, 328×90): fundo em degradê azul/verde-água, padrão de quadrados e livro à direita,
 *  título com subtítulo e a etiqueta Novo. Todo o banner abre a lista de Comprar Material. */
export function SecaoComprarMaterial({ mobile, onAbrir }: { mobile?: boolean; onAbrir?: () => void }) {
  return <button type="button" aria-label="Comprar Material, novo" onClick={onAbrir}
    style={{ background: mobile ? 'linear-gradient(270deg, #7CF2D8 11%, #107CD1 61%, #003C6B 100%)' : 'linear-gradient(270deg, #7CF2D8 12%, #107CD1 66%, #003C6B 100%)' }}
    className={cn('relative block h-[90px] overflow-hidden rounded-xl text-left text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-300)] active:opacity-95', mobile ? 'mx-4 w-[calc(100%-32px)]' : 'w-full')}>     <img src={mobile ? bannerFundoMobile : bannerFundoDesktop} alt="" aria-hidden className={cn('absolute top-0 right-0 h-[90px]', mobile ? 'w-[150px]' : 'w-[172px]')} />
    <img src={bannerLivro} alt="" aria-hidden className={cn('absolute top-[-18px] size-[133px] opacity-90', mobile ? 'right-[6px]' : 'right-[10.5px]')} />
    <span className={cn('absolute flex flex-col gap-0.5', mobile ? 'top-[18px] left-[15px] w-[153px]' : 'top-6 left-[15.5px] w-[279px]')}>
      <span className={cn('font-bold !text-white', mobile ? 'text-sm leading-5 tracking-[0.25px]' : 'text-base leading-6 tracking-[0.15px]')}>Comprar Material</span>
      <span className="text-xs leading-4 tracking-[0.4px] !text-white">Material didático dos seus dependentes</span>
    </span>
    <span className={cn('absolute top-[11px] flex w-[46px] justify-center rounded-full bg-[var(--edu-p-600)] px-1.5 py-0.5 text-xs leading-4 tracking-[0.4px] text-white', mobile ? 'right-2' : 'right-[12.5px]')}>Novo</span>
  </button>
}type CardKitProps = { dependente: string; titulo: string; valor?: string; ate?: string; situacao: SituacaoKit; responsavel?: string; descricao?: string; compradoPorOutro?: boolean; mobile?: boolean; onClick?: () => void }
const fotosDependenteKit: Record<string, string> = { Luisa: fotoDependente1, Marco: fotoDependente2, Matheus: fotoDependente3 }
export function CardMetadataKit({ dependente, titulo, valor, ate, situacao, responsavel, descricao, compradoPorOutro, mobile, onClick }: CardKitProps) {
  const preco: ReactNode = <>{valor && <b className="font-bold">{valor}</b>}{ate && <b className="font-bold"> até {ate}</b>}</>
  // No mobile o Figma mostra a foto do dependente (as mesmas da Home); no desktop, o avatar genérico do material
  const foto = mobile && situacao !== 'aguardando-outro' ? fotosDependenteKit[dependente.split(' ')[0]] : undefined
  const imagem = <img src={foto ?? materialGenerico} alt="" className={cn('shrink-0 rounded-full border border-[#E1E7F8] object-cover', mobile ? 'size-8' : 'size-10')} />
  return <div role="button" tabIndex={0} onClick={onClick} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick?.() } }}
    className="flex w-full cursor-pointer flex-col gap-2 rounded-lg border border-[#E1E7F8] bg-white p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-300)]">
    {mobile && <EtiquetaSituacaoKit situacao={situacao} responsavel={responsavel} className="self-start" />}
    <div className="flex gap-3">
      {imagem}
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
        <div className="flex items-center gap-3">
          <b className={cn('min-w-0 flex-1 truncate font-bold text-[#15161F]', mobile ? 'text-sm leading-5 tracking-[0.25px]' : 'text-base leading-6 tracking-[0.5px]')}>{dependente}</b>
          {!mobile && <EtiquetaSituacaoKit situacao={situacao} responsavel={responsavel} className="max-w-[60%]" />}
        </div>
        <p className={cn('flex min-w-0 text-[#444655]', mobile ? 'flex-col text-xs leading-4 tracking-[0.4px]' : 'items-center gap-1 text-sm leading-5 tracking-[0.25px]')}>
          <span className="truncate">{titulo}</span>
          {!mobile && (valor || compradoPorOutro) && <span aria-hidden>•</span>}
          <span className={cn('flex items-center gap-1', !mobile && 'shrink-0')}>
            {preco}
            {compradoPorOutro && <><span aria-hidden>{valor ? '•' : ''}</span><b className="truncate font-bold">Comprado por outro responsável</b></>}
          </span>
        </p>
      </div>
    </div>
    {descricao && <CaixaDescricaoKit texto={descricao} />}
  </div>
}

/** "Parcelas" (Figma Dropdown Parcelas 98911:128226): campo cinza com o rótulo (que sobe pequeno depois da escolha) e menu branco com 01 até o máximo (até 12, com parcela mínima de R$ 50,00), baixo (168px) e com rolagem para ver todas as opções. */
export function CampoParcelasKit({ valor, onChange, maximo = 12 }: { valor?: number; onChange: (n: number) => void; maximo?: number }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLUListElement>(null)
  useEffect(() => {
    if (!aberto) return
    // O menu entra no fluxo (não flutua) e rola até aparecer inteiro: a barra do resumo fixa na base não o esconde
    menu.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberto(false) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])
  const dois = (n: number) => String(n).padStart(2, '0')
  return <div ref={caixa} className="relative">
    <button type="button" aria-haspopup="listbox" aria-expanded={aberto} onClick={() => setAberto((v) => !v)} className="flex h-12 w-full items-center gap-3 rounded-lg bg-[#F2F4F6] px-4 py-1 text-left">
      <span className="flex min-w-0 flex-1 flex-col justify-center">
        <span className={cn('truncate tracking-[0.4px] text-[#15161F]', valor ? 'text-xs leading-4' : 'text-base leading-6')}>Parcelas</span>
        {valor && <span className="truncate text-base leading-6 tracking-[0.5px] text-[#15161F]">{dois(valor)}</span>}
      </span>
      <IconBaixo className={cn('size-6 shrink-0 text-[#444655] transition-transform', aberto && 'rotate-180')} aria-hidden />
    </button>
    {aberto && <ul ref={menu} role="listbox" aria-label="Parcelas" className="mt-1 flex max-h-[168px] scroll-mb-4 flex-col overflow-y-auto overscroll-contain rounded-lg bg-white px-4 py-2 shadow-(--edu-elevacao-1)">
      {Array.from({ length: maximo }, (_, i) => i + 1).map((n) => <li key={n}><button type="button" role="option" aria-selected={n === valor} onClick={() => { onChange(n); setAberto(false) }} className="flex h-10 w-full items-center text-left text-sm leading-5 tracking-[0.25px] text-[#15161F]">{dois(n)}</button></li>)}
    </ul>}
  </div>
}
/** Pedido concluído (Figma "Kit Material - … - conclusão" 98911:128369, 128388, 128407): título "Pedido {nº}" com a situação, um cartão por dependente e a forma de pagamento. */
export function CabecalhoPedidoKit({ pedido, situacao, data, responsavel, etiquetaPequena }: { pedido: number; situacao: SituacaoKit; /** Etiqueta de 20px (pedido com o pagamento não aprovado). */ etiquetaPequena?: boolean; /** Data do pedido, embaixo do título (Visualizar compra). */ data?: string; responsavel?: string }) {
  return <div className="flex items-start justify-between gap-3">
    <div><h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">Pedido {pedido}</h2>{data && <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{data}</p>}</div>
    <EtiquetaSituacaoKit situacao={situacao} responsavel={responsavel} semIcone className={cn('mt-1 min-w-0 max-w-[60%]', etiquetaPequena && 'h-5 px-2 py-0.5')} />
  </div>
}
export function CartaoPedidoKit({ dependente, matricula, turma, titulo, subtotal, rotuloMatricula }: { dependente: string; matricula: string; turma: string; titulo: string; subtotal: string; /** Mobile do Visualizar compra: "Matrícula: 117025 • turma". */ rotuloMatricula?: boolean }) {
  return <div className="flex flex-col gap-2 rounded-xl border border-[#E1E7F8] bg-white p-3">
    <div><p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{dependente}</p><p className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{rotuloMatricula && 'Matrícula: '}{matricula} • {turma}</p></div>
    <dl className="flex flex-col gap-1 rounded-lg bg-[#F2F4F6] px-3 py-2 text-xs leading-4 tracking-[0.4px] text-[#15161F]">
      <div className="flex justify-between gap-2"><dt className="min-w-0">{titulo}</dt><dd className="shrink-0 font-bold">x1</dd></div>
      <div className="flex justify-between gap-2"><dt>Subtotal</dt><dd className="shrink-0 font-bold">{subtotal}</dd></div>
    </dl>
  </div>
}
/** Pix ainda por pagar dentro do pedido (Figma "Visualizar Compra Aguardando pagamento" 98968:14483): QR-Code, "Expira em" com o tempo e Copiar código. */
export type CobrancaPedidoKit = { imagem: string; tempo: string; onCopiar: () => void; copiado?: boolean }
export function FormaPagamentoPedidoKit({ valorParcelas, titular, final, pix, status, cobranca, empilhado, children }: { valorParcelas?: string; titular?: string; final?: string; /** Pagamento por Pix: ícone do Pix e o nome, sem cartão. */ pix?: boolean; /** Situação do pagamento embaixo (ex.: "Pagamento aprovado"). */ status?: { texto: string; tom: 'positivo' | 'aviso' | 'negativo' }; /** Pix aguardando pagamento: QR-Code com o tempo ou o aviso de código expirado. */ cobranca?: CobrancaPedidoKit; /** Mobile: o QR-Code fica acima das informações. */ empilhado?: boolean; children: ReactNode }) {
  const aguardando = cobranca
  return <section aria-label="Forma de pagamento" className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white p-3">
    <h3 className="text-base leading-6 !font-bold !text-[#15161F]">Forma de pagamento</h3>
    {aguardando && <div className={cn('flex gap-3', empilhado ? 'flex-col items-center' : 'items-center')}>
      <div className="grid size-[172px] shrink-0 place-items-center rounded-xl border border-[#E1E7F8] bg-white p-4 shadow-[0px_12px_16px_6px_rgba(0,0,0,0.1)]"><img src={aguardando.imagem} alt="QR-Code para pagamento" className="size-full object-cover" /></div>
      <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center gap-3 px-2 py-1"><IconeMetodo metodo="pix" /><p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Pix</p></div>
        <p className="text-center text-base leading-6 tracking-[0.5px] text-[#444655]">Expira em</p>
        <p role="timer" className="text-center text-[28px] leading-9 font-bold text-[#15161F]">{aguardando.tempo}</p>
        <button type="button" onClick={aguardando.onCopiar} className="flex h-10 w-full items-center justify-center gap-1 rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]">
          {aguardando.copiado ? <IconCerto className="size-[18px]" aria-hidden /> : <IconCopiar className="size-[18px]" aria-hidden />}{aguardando.copiado ? 'Código copiado' : 'Copiar código'}</button>
      </div></div>}
    {!cobranca && <div className="flex items-start gap-3">{pix ? <IconeMetodo metodo="pix" /> : <BandeiraMastercard />}
      <div className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">
        {pix ? <p className="py-2.5">Pix</p> : <><p>{valorParcelas}</p><p>{titular} <span aria-hidden>•</span> **** **** {final}</p></>}
        {status && <p className={cn('text-xs leading-4 tracking-[0.4px]', status.tom === 'positivo' ? 'text-[#27862C]' : status.tom === 'negativo' ? 'text-[#D41F1F]' : 'text-[#773F00]')}>{status.texto}</p>}
      </div></div>}
    {children}
  </section>
}
/** "Pagamento" de um material comprado por outro responsável (Figma 98911:128426 em "Aguardando pagamento de André L."): avatar com a inicial, nome e CPF dele. */
export function PagamentoOutroKit({ nome, cpf, children }: { nome: string; cpf: string; children: ReactNode }) {
  return <section aria-label="Pagamento" className="flex flex-col gap-3 rounded-xl border border-[#E1E7F8] bg-white p-3">
    <h3 className="text-base leading-6 !font-bold !text-[#15161F]">Pagamento</h3>
    <div className="flex items-center gap-3"><AvatarEdu tamanho="md" letra={nome} />
      <div className="text-sm leading-5 tracking-[0.25px]"><p className="text-[#15161F]">{nome}</p><p className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{cpf}</p></div></div>
    {children}
  </section>
}
/** Pix gerado (Figma "KIT MATERIAIS - Compra PIX" 98911:128169): QR-Code, tempo para pagar e Copiar código. */
export function CobrancaPixKit({ imagem, tempo, onCopiar, copiado }: { imagem: string; tempo: string; onCopiar: () => void; copiado?: boolean }) {
  return <div className="flex flex-col items-center gap-4">
    <div className="text-center"><h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">Agora falta pouco!</h2>
      <p className="mt-1 text-sm leading-5 tracking-[0.25px] text-[#15161F]">Aponte a câmera do seu celular para o QR-Code a cima para efetuar o pagamento direto pelo aplicativo do seu banco.</p></div>
    <div className="grid size-[246px] place-items-center rounded-xl bg-white p-6 shadow-[0_1px_3px_1px_rgba(0,0,0,0.15),0_1px_2px_0_rgba(0,0,0,0.3)]"><img src={imagem} alt="QR-Code para pagamento" className="size-[198px]" /></div>
    <div className="text-center"><p className="text-sm leading-5 tracking-[0.25px] text-[#444655]">Expira em</p><p role="timer" className="text-[22px] leading-7 font-bold text-[#15161F]">{tempo}</p></div>
    <button type="button" onClick={onCopiar} className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]">
      {copiado ? <IconCerto className="size-[18px]" aria-hidden /> : <IconCopiar className="size-[18px]" aria-hidden />}{copiado ? 'Código copiado' : 'Copiar código'}</button>
  </div>
}
/** "Deseja cancelar esta compra?" (Figma "Modal - Cancelar" 98911:128443 e "Modal - cancelar compra" 98944:63923): botões lado a lado no Desktop e empilhados no Mobile. */
export function DialogoCancelarCompraKit({ aberto, onFechar, onConfirmar, valor, forma, empilhado }: { aberto: boolean; onFechar: () => void; onConfirmar: () => void; valor: string; forma: string; empilhado?: boolean }) {
  // Fica dentro da gaveta da compra: z-60 e fundo forçado (o Base UI não desenha o fundo de um diálogo aninhado) para ficar acima dela
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop forceRender className="fixed inset-0 z-[60] bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup tabIndex={-1} className={cn('fixed top-1/2 left-1/2 z-[60] flex max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-6 bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95', empilhado ? 'w-[328px] rounded-[18px]' : 'w-[570px] rounded-xl')}>
        <DialogPrimitive.Title className="w-full text-[22px] leading-7 !font-bold !text-[#15161F]">Deseja cancelar esta compra?</DialogPrimitive.Title>
        <DialogPrimitive.Description className={cn('text-[#15161F]', empilhado ? 'text-base leading-6 tracking-[0.5px]' : 'text-sm leading-5 tracking-[0.25px]')}>A compra inteira (todos os dependentes) será cancelada e o valor total de {valor} será reembolsado via {forma}.</DialogPrimitive.Description>
        <div className={cn('flex gap-2', empilhado ? 'flex-col [&>button]:flex-none' : 'flex-row')}>
          <button type="button" onClick={onFechar} className={cn('h-10 shrink-0 flex-1 rounded-full border border-[#E1E7F8] bg-white text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-700)] active:bg-[var(--edu-p-100)]', empilhado && 'order-2')}>Voltar</button>
          <button type="button" onClick={onConfirmar} className="h-10 shrink-0 flex-1 rounded-full bg-[#D41F1F] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Confirmar cancelamento</button>
        </div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

/** "Material disponível novamente!" (Figma "Modal - alerta de disponibilidade" desktop 99048:174240 e mobile 99048:120612): aviso ao entrar em Comprar Material; ilustração, título, texto com o dependente, X no canto e "Estou ciente". */
export function AlertaDisponibilidadeKit({ aberto, dependente, onFechar, empilhado }: { aberto: boolean; dependente: string; onFechar: () => void; empilhado?: boolean }) {
  return <DialogPrimitive.Root open={aberto} onOpenChange={(v) => !v && onFechar()}>
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop forceRender className="fixed inset-0 z-[60] bg-[rgba(0,0,0,0.5)] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Popup tabIndex={-1} className={cn('fixed top-1/2 left-1/2 z-[60] flex max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-6 rounded-[18px] bg-white p-6 text-[#15161F] outline-none duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95', empilhado ? 'w-[328px]' : 'w-[570px]')}>
        <button type="button" aria-label="Fechar" onClick={onFechar} className="absolute top-2 right-2 grid size-[30px] place-items-center rounded-full bg-[#F2F4F6] text-[#444655] active:opacity-80"><IconFechar className="size-[18px]" aria-hidden /></button>
        <Ilustracao nome="vazio-certificado" tamanho={106} />
        <DialogPrimitive.Title className="w-full text-center text-[22px] leading-7 !font-bold !text-[#15161F]">Material disponível novamente!</DialogPrimitive.Title>
        <DialogPrimitive.Description className="w-full text-center text-sm leading-5 tracking-[0.25px] text-[#15161F]">O material didático de {dependente} está liberado e pode ser adquirido novamente!</DialogPrimitive.Description>
        <button type="button" onClick={onFechar} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Estou ciente</button>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  </DialogPrimitive.Root>
}

/** Notificação push do app na tela bloqueada (modelo de notificações da compra de material): ícone do app, "Espaço do Estudante" com o horário, título e texto curto, sem valores. */
export function PushNotificacaoKit({ titulo, texto, quando = 'agora' }: { titulo: string; texto: string; quando?: string }) {
  return <div role="group" aria-label="Notificação push" className="flex w-[360px] max-w-full items-start gap-3 rounded-2xl bg-white/95 p-3 shadow-[0_1px_3px_1px_rgba(0,0,0,0.15),0_1px_2px_0_rgba(0,0,0,0.3)]">
    <img src={simboloApp} alt="" className="size-10 shrink-0 rounded-xl border border-[#E1E7F8] bg-white p-1.5" />
    <div className="min-w-0 flex-1">
      <p className="flex items-center justify-between text-xs leading-4 tracking-[0.4px] text-[#8B8B97]"><span>Espaço do Estudante</span><span>{quando}</span></p>
      <p className="text-sm leading-5 font-bold tracking-[0.25px] text-[#15161F]">{titulo}</p>
      <p className="text-sm leading-5 tracking-[0.25px] text-[#444655]">{texto}</p>
    </div>
  </div>
}