import { Alerta } from '@/components/ui/alert'
import { useState, type ReactNode } from 'react'
import IconCodigo from '~icons/material-symbols/barcode'
import IconDocumento from '~icons/material-symbols/description-rounded'
import IconCopiar from '~icons/material-symbols/content-copy-rounded'
import IconCerto from '~icons/material-symbols/check-rounded'
import IconCurso from '~icons/material-symbols/school-rounded'
import IconMatricula from '~icons/material-symbols/badge-rounded'
import IconInfo from '~icons/material-symbols/info-outline-rounded'
import IconPredio from '~icons/material-symbols/apartment-rounded'
import IconBusca from '~icons/material-symbols/search-rounded'
import IconCamera from '~icons/material-symbols/photo-camera-rounded'
import IconImagem from '~icons/material-symbols/image-rounded'
import IconVideo from '~icons/material-symbols/movie-rounded'
import IconPdf from '~icons/material-symbols/description-rounded'
import IconBaixar from '~icons/material-symbols/download-rounded'
import { cn } from '@/lib/utils'
import { Etiqueta, type EsquemaEtiqueta } from './desempenho-conteudo'
import { LinhaDoTempo, type StatusEtapa } from './etapas'
import { FolhaModal } from './folha-modal'
import { useModoDesktop } from './modo-desktop'
import { SideSheetModal } from './sheets'
// Requerimentos (Figma ↳ Estudante › Requerimento - NOVO, nó 96862:51230), fase 1: lista e detalhes.
//   IconeRequerimentos        = ícone do topo da lista (arquivo periwinkle com a dobra azul, 36x42).
//   CampoBuscaRequerimentos   = Text_Field_Search da lista: pílula branca de 48 com a lupa azul e "ID ou título".
//   CartaoRequerimento        = cartão branco de raio 12: etiqueta + ID em azul, título 16 Medium, caixa com Contato e Solicitado em,
//                               linha "Resultado da Solicitação" (botão de código de barras, botão do documento), aviso laranja do
//                               boleto vencido e faixa rosa "N Nova mensagem!".
//   CabecalhoRequerimento     = topo azul do detalhe: título 22, ID com copiar, curso, matrícula, linha do tempo recolhível, cartão
//                               Valor (Ver boleto / Boleto indisponível), aviso laranja e as abas Geral / Mensagens (ponto vermelho).
//   SecaoDetalhesSolicitacao, SecaoUcsSelecionadas, SecaoObservacao, SecaoAnexos = cartões brancos da aba Geral.
//   CabecalhoAtendimento, AnexoMensagem = faixa "Atendimento de Trâmites" com o aviso do chat e o arquivo dentro da bolha.
//   FolhaTipoArquivo, FolhaCancelarRequerimento = folhas "Tipo do arquivo" (51765) e "Cancelar requerimento" (56836).
export const esquemaRequerimento: Record<string, EsquemaEtiqueta> = { 'Aguardando Retorno Cliente': 'perigo', 'Aguardando Retorno': 'aviso', 'Aguardando Assinatura Digital': 'aviso', 'Em Análise': 'info', 'Transferência de Unidade': 'info', Aprovado: 'positivo', Reprovado: 'perigo', Cancelado: 'neutro' }
export function IconeRequerimentos() {
  return <svg width="36" height="42" viewBox="0 0 36 42" aria-hidden><path d="M0 6a6 6 0 0 1 6-6h14l16 16v20a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6z" fill="#9AA4FF" /><path d="M20 0l16 16h-10a6 6 0 0 1-6-6z" fill="var(--edu-p-600)" /></svg>
}
/** Busca por ID ou título. `compacto`: versão web do app (request_search_bar_widget no Desktop): 38px, fundo Surface Container High, contorno e "Código ou título". */
export function CampoBuscaRequerimentos({ valor, onChange, compacto }: { valor: string; onChange: (v: string) => void; compacto?: boolean }) {
  return <label className={cn('flex items-center gap-3 rounded-full px-4', compacto ? 'h-[38px] border border-[#757687] bg-[var(--edu-m3-surface-container-high)]' : 'h-12 bg-white')}><IconBusca className={cn('shrink-0 text-[var(--edu-p-600)]', compacto ? 'size-5' : 'size-6')} aria-hidden />
    <input type="search" value={valor} onChange={(e) => onChange(e.target.value)} placeholder={compacto ? 'Código ou título' : 'ID ou título'} aria-label={compacto ? 'Buscar requerimento por código ou título' : 'Buscar requerimento por ID ou título'} className="min-w-0 flex-1 bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#444655] [&::-webkit-search-cancel-button]:hidden" /></label>
}
const botaoResultado = 'grid h-10 w-[60px] place-items-center rounded-full'
/** `desktop` (homolog): os botões de resultado têm nome (Boleto, Documento). */
export function CartaoRequerimento({ id, titulo, situacao, contato, solicitadoEm, resultado, boletoVencido, naoLidas, onClick, onBoleto, onDocumento, desktop }: {
  id: string; titulo: string; situacao: string; contato: string; solicitadoEm: string; resultado?: { boleto?: boolean; documento?: string }; boletoVencido?: boolean; naoLidas?: number
  onClick?: () => void; onBoleto?: () => void; onDocumento?: () => void; desktop?: boolean
}) {
  return <article className="flex flex-col gap-3 rounded-xl bg-white p-4">
    <button type="button" onClick={onClick} className="flex flex-col gap-3 text-left" aria-label={`Abrir requerimento ${id}: ${titulo}`}>
      <span className="flex items-center justify-between gap-2"><Etiqueta esquema={esquemaRequerimento[situacao] ?? 'neutro'}>{situacao}</Etiqueta><span className="text-xs leading-4 font-medium tracking-[0.4px] text-[var(--edu-p-600)]">{id}</span></span>
      <span className="text-base leading-6 font-medium tracking-[0.15px] text-[#15161F]">{titulo}</span>
      <dl className="flex flex-col gap-1 rounded-lg border border-[#E1E7F8] p-3 text-xs leading-4 tracking-[0.4px]">
        <div className="flex items-center justify-between gap-2"><dt className="text-[#8B8B97]">Contato</dt><dd className="min-w-0 truncate font-medium text-[#15161F]">{contato}</dd></div>
        <div className="flex items-center justify-between gap-2"><dt className="text-[#8B8B97]">Solicitado em</dt><dd className="font-medium text-[#15161F]">{solicitadoEm}</dd></div>
      </dl>
    </button>
    {resultado && <div className="-mx-4 flex flex-col gap-3 border-t border-[#E1E7F8] px-4 pt-3">
      <div className="flex items-center justify-between gap-2"><span className="text-xs leading-4 font-bold tracking-[0.4px] text-[#15161F]">Resultado da Solicitação</span>
        <span className="flex items-center gap-2">
          {resultado.boleto && <button type="button" onClick={onBoleto} disabled={boletoVencido} aria-label="Ver boleto" className={cn(desktop ? 'flex h-8 items-center gap-2 rounded-full px-4 text-sm leading-5 font-medium tracking-[0.1px]' : botaoResultado, 'border border-[#E1E7F8] bg-white text-[var(--edu-p-600)] active:bg-[var(--edu-p-100)] disabled:text-[#8B8B97]')}><IconCodigo className={desktop ? 'size-[18px]' : 'size-6'} aria-hidden />{desktop && 'Boleto'}</button>}
          {resultado.documento && <button type="button" onClick={onDocumento} aria-label="Baixar documento" className={desktop ? 'flex h-8 items-center gap-2 rounded-full border border-[#E1E7F8] bg-white px-4 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)] active:bg-[var(--edu-p-100)]' : cn(botaoResultado, 'bg-[var(--edu-p-600)] text-white active:opacity-90')}><IconDocumento className={desktop ? 'size-[18px]' : 'size-5'} aria-hidden />{desktop && 'Documento'}</button>}
        </span></div>
      {boletoVencido && <AvisoBoletoVencido />}
    </div>}
    {!!naoLidas && <button type="button" onClick={onClick} className="flex items-center gap-2 rounded-lg bg-[#FFE0E0] px-3 py-2 text-left text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span className="grid size-4 place-items-center rounded-full bg-[#D41F1F] text-[10px] leading-4 font-bold text-white">{naoLidas}</span>Nova mensagem!</button>}
  </article>
}
export function AvisoBoletoVencido({ className }: { className?: string }) {
  return <Alerta tipo="warning" semIcone titulo="Boleto vencido ou cancelado" className={className}>Para dar continuidade à solicitação, realize um novo requerimento para gerar um novo boleto.</Alerta>
}
function LinhaCabecalho({ icone, children, claro }: { icone: ReactNode; children: ReactNode; claro?: boolean }) {
  return <div className={cn('flex items-center gap-3 text-sm leading-5 tracking-[0.25px]', claro ? 'text-[#15161F]' : 'text-white')}><span className={cn('grid size-5 shrink-0 place-items-center rounded-full [&>svg]:size-3.5', claro ? 'bg-[var(--edu-p-100)] text-[var(--edu-p-600)]' : 'bg-white text-[var(--edu-p-600)]')} aria-hidden>{icone}</span><span>{children}</span></div>
}
/** Topo do detalhe do requerimento. `desktop`: versão web do app (request_details_header `_buildWebHeader`): cartão branco raio 16 com
 *  título 24 Bold, as mesmas linhas, a linha do tempo, o alerta e o Valor; as abas Geral e Mensagens no pé do cartão, na cor do perfil. */
export function CabecalhoRequerimento({ titulo, id, curso, matricula, historico, valor, boleto, alerta, aba, onAba, mensagensNovas, onBoleto, desktop }: {
  titulo: string; id: string; curso: string; matricula: string; historico: StatusEtapa[]; valor?: string; boleto?: 'disponivel' | 'vencido' | 'indisponivel'
  alerta?: ReactNode; aba: 'geral' | 'mensagens'; onAba: (a: 'geral' | 'mensagens') => void; mensagensNovas?: boolean; onBoleto?: () => void; desktop?: boolean
}) {
  const [copiado, setCopiado] = useState(false)
  const copiar = () => { void navigator.clipboard?.writeText(id).catch(() => undefined); setCopiado(true); setTimeout(() => setCopiado(false), 2000) }
  if (desktop) {
    const abaD = (v: 'geral' | 'mensagens', rotulo: string) => <button type="button" role="tab" aria-selected={aba === v} onClick={() => onAba(v)} className={cn('relative flex h-12 items-center gap-1 px-4 text-sm leading-5 font-medium tracking-[0.1px]', aba === v ? 'text-[var(--edu-p-600)]' : 'text-[#444655]')}>
      {rotulo}{v === 'mensagens' && mensagensNovas && <span aria-label="Mensagens novas" className="size-1.5 rounded-full bg-[#D41F1F]" />}{aba === v && <span aria-hidden className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-[var(--edu-p-600)]" />}</button>
    return <section className="flex flex-col gap-4 rounded-2xl bg-white px-6 pt-4">
      <h2 className="text-2xl leading-8 !font-bold !text-[#15161F]">{titulo}</h2>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <LinhaCabecalho claro icone={<IconInfo />}>Código: <span className="ml-1">{id}</span><button type="button" onClick={copiar} aria-label={copiado ? 'Código copiado' : 'Copiar código'} className="ml-2 inline-grid size-5 place-items-center align-middle text-[var(--edu-p-600)]">{copiado ? <IconCerto className="size-4" aria-hidden /> : <IconCopiar className="size-4" aria-hidden />}</button></LinhaCabecalho>
        <LinhaCabecalho claro icone={<IconMatricula />}>Matrícula: <span className="ml-1">{matricula}</span></LinhaCabecalho>
        <div className="basis-full"><LinhaCabecalho claro icone={<IconCurso />}>{curso}</LinhaCabecalho></div>
      </div>
      <LinhaDoTempo itens={historico} recolhivel caixa rotulo="Status do requerimento" />
      {alerta && <div role="note" className="rounded-lg bg-[#FFE0C2] px-3 py-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]">{alerta}</div>}
      {valor && <div className="flex items-center justify-between rounded-xl bg-[#F2F4F6] px-4 py-3 text-[#15161F]"><span className="flex flex-col"><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">Valor</span><span className="text-base leading-6 font-medium tracking-[0.15px]">{valor}</span></span>
        {boleto === 'disponivel' ? <button type="button" onClick={onBoleto} className="text-sm leading-5 font-bold tracking-[0.1px] text-[var(--edu-p-600)]">Ver boleto</button> : boleto === 'vencido' ? <span className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Boleto vencido</span> : <span className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Boleto indisponível</span>}</div>}
      <div role="tablist" aria-label="Seções do requerimento" className="-mx-2 flex">{abaD('geral', 'Geral')}{abaD('mensagens', 'Mensagens')}</div>
    </section>
  }
  const aba_ = (v: 'geral' | 'mensagens', rotulo: string) => <button type="button" role="tab" aria-selected={aba === v} onClick={() => onAba(v)} className={cn('relative flex h-10 items-center gap-1 px-4 text-sm leading-5 font-medium tracking-[0.1px]', aba === v ? 'text-white' : 'text-white/60')}>
    {rotulo}{v === 'mensagens' && mensagensNovas && <span aria-label="Mensagens novas" className="size-1.5 rounded-full bg-[#FF3B3B]" />}{aba === v && <span aria-hidden className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-white" />}</button>
  return <div className="flex flex-col gap-3 bg-[var(--edu-p-600)] pt-3 text-white">
    <div className="flex flex-col gap-3 px-4">
      <h2 className="text-[22px] leading-7 !font-normal !text-white">{titulo}</h2>
      <div className="flex flex-col gap-2">
        <LinhaCabecalho icone={<IconInfo />}>ID: <span className="ml-1">{id}</span><button type="button" onClick={copiar} aria-label={copiado ? 'ID copiado' : 'Copiar ID'} className="ml-2 inline-grid size-5 place-items-center align-middle">{copiado ? <IconCerto className="size-4" aria-hidden /> : <IconCopiar className="size-4" aria-hidden />}</button></LinhaCabecalho>
        <LinhaCabecalho icone={<IconCurso />}>{curso}</LinhaCabecalho>
        <LinhaCabecalho icone={<IconMatricula />}>Matrícula: <span className="ml-1">{matricula}</span></LinhaCabecalho>
      </div>
      <LinhaDoTempo itens={historico} recolhivel inversa rotulo="Status do requerimento" />
      {alerta && <div role="note" className="rounded-lg bg-[#FFE0C2] px-3 py-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]">{alerta}</div>}
      {valor && <div className="flex items-center justify-between rounded-lg bg-white px-4 py-2 text-[#15161F]"><span className="flex flex-col"><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">Valor</span><span className="text-base leading-6 font-medium tracking-[0.15px]">{valor}</span></span>
        {boleto === 'disponivel' ? <button type="button" onClick={onBoleto} className="text-sm leading-5 font-bold tracking-[0.1px] text-[var(--edu-p-600)]">Ver boleto</button> : boleto === 'vencido' ? <span className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Boleto vencido</span> : <span className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Boleto indisponível</span>}</div>}
    </div>
    <div role="tablist" aria-label="Seções do requerimento" className="flex px-2">{aba_('geral', 'Geral')}{aba_('mensagens', 'Mensagens')}</div>
  </div>
}
const cartao = 'flex flex-col gap-3 rounded-xl bg-white p-4'
const tituloCartao = 'text-sm leading-5 !font-bold tracking-[0.1px] !text-[#15161F]'
/** Desktop (homolog): título 15px em peso médio. */
const tituloCartaoD = 'text-[15px] leading-6 !font-medium tracking-[0.15px] !text-[#15161F]'
export function SecaoDetalhesSolicitacao({ solicitadoEm, email, extras, desktop }: { solicitadoEm: string; email: string; extras?: [string, string][]; desktop?: boolean }) {
  return <section className={cartao}><h3 className={desktop ? tituloCartaoD : tituloCartao}>Detalhes da Solicitação</h3>
    <dl className="flex flex-col gap-2 text-xs leading-4 tracking-[0.4px]">
      <div className="flex justify-between"><dt className="text-[#8B8B97]">Solicitado em:</dt><dd className={cn('text-[#15161F]', !desktop && 'font-bold')}>{solicitadoEm}</dd></div>
      <div className="flex justify-between"><dt className="text-[#8B8B97]">E-mail de contato:</dt><dd className="text-[#15161F]">{email}</dd></div>
      {extras?.map(([r, v]) => <div key={r} className="flex justify-between gap-4"><dt className="shrink-0 text-[#8B8B97]">{r}</dt><dd className="text-right text-[#15161F]">{v}</dd></div>)}
    </dl></section>
}
export function SecaoUcsSelecionadas({ periodos, desktop }: { periodos: { periodo: string; ucs: { nome: string; horas: string }[] }[]; desktop?: boolean }) {
  return <section className={cartao}><h3 className={desktop ? tituloCartaoD : tituloCartao}>Unidades Curriculares Selecionadas</h3>
    {periodos.map((p) => <div key={p.periodo} className="flex flex-col gap-1">
      <p className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{p.periodo}</p>
      <ul className="border-l-[3px] border-[#E1E7F8] pl-2">{p.ucs.map((u) => <li key={u.nome} className="flex items-start justify-between gap-3 py-0.5 text-sm leading-5 tracking-[0.25px] text-[#15161F]"><span>• {u.nome}</span><span className="shrink-0">{u.horas}</span></li>)}</ul>
    </div>)}</section>
}
export function SecaoObservacao({ texto }: { texto: string }) {
  return <section className={cartao}><div className="flex flex-col gap-1 rounded-lg bg-[#F2F4F6] px-3 py-2"><span className="text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">Observação</span><p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">{texto}</p></div>
    <p className="text-right text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{texto.length}/500</p></section>
}
/** App (SenaiAttachmentTileWidget): tocar no anexo abre o visualizador de arquivo, no mobile e na web; o cartão não tem botão de baixar. */
export function SecaoAnexos({ anexos, onAbrir, desktop }: { anexos: { nome: string; tamanho: string }[]; onAbrir?: (anexo: { nome: string; tamanho: string }) => void; desktop?: boolean }) {
  return <section className={cartao}><h3 className={desktop ? tituloCartaoD : tituloCartao}>Anexos</h3>
    {anexos.map((a, i) => <button key={`${a.nome}${i}`} type="button" onClick={() => onAbrir?.(a)} aria-label={`Abrir ${a.nome}`} className="flex w-full items-center gap-2 rounded-lg border border-[#E1E7F8] p-1 text-left hover:bg-[#15161F]/[0.04] active:bg-[#15161F]/[0.08]"><span className="grid size-8 place-items-center rounded bg-[#E1E7F8] text-[var(--edu-p-600)]"><IconDocumento className="size-5" aria-hidden /></span>
      <span className="flex min-w-0 flex-col text-xs leading-4 tracking-[0.4px] text-[#15161F]"><span className="truncate">{a.nome}</span><span className="text-[#8B8B97]">{a.tamanho}</span></span></button>)}</section>
}
export function CabecalhoAtendimento() {
  return <div className="flex flex-col gap-2 px-4 pt-3"><div className="flex items-center gap-2"><IconPredio className="size-6 text-[var(--edu-p-600)]" aria-hidden /><h3 className="text-base leading-6 !font-bold !text-[#15161F]">Atendimento de Trâmites</h3></div>
    <p role="note" className="rounded-lg bg-[#FFE0C2] px-3 py-2 text-sm leading-5 tracking-[0.25px] text-[#15161F]">O chat não é em tempo real. Aguarde a resposta.</p></div>
}
export function AnexoMensagem({ nome, tamanho, onBaixar }: { nome: string; tamanho: string; onBaixar?: () => void }) {
  return <span className="flex items-center gap-2 rounded-lg bg-white/15 p-2"><span className="grid size-8 shrink-0 place-items-center rounded bg-white text-[var(--edu-p-600)]"><IconPdf className="size-5" aria-hidden /></span>
    <span className="flex min-w-0 flex-1 flex-col text-sm leading-5 tracking-[0.25px]"><span className="truncate">{nome}</span><span className="text-xs leading-4 text-white/70">({tamanho})</span></span>
    <button type="button" onClick={onBaixar} aria-label={`Baixar ${nome}`} className="grid size-8 place-items-center text-white"><IconBaixar className="size-5" aria-hidden /></button></span>
}
export type TipoArquivo = 'camera' | 'imagem' | 'video' | 'pdf'
const tiposArquivo: { id: TipoArquivo; rotulo: string; Icone: typeof IconCamera }[] = [{ id: 'camera', rotulo: 'Abrir camera', Icone: IconCamera }, { id: 'imagem', rotulo: 'Imagem', Icone: IconImagem }, { id: 'video', rotulo: 'Vídeo', Icone: IconVideo }, { id: 'pdf', rotulo: 'Documento PDF', Icone: IconPdf }]
export function FolhaTipoArquivo({ aberto, onFechar, onEscolher }: { aberto: boolean; onFechar: () => void; onEscolher: (t: TipoArquivo) => void }) {
  return <FolhaModal aberto={aberto} onFechar={onFechar} titulo="Tipo do arquivo" rotulo="Tipo do arquivo" className="rounded-t-2xl">
    <ul className="flex flex-col gap-1 px-4 pb-6">{tiposArquivo.map(({ id, rotulo, Icone }) => <li key={id}><button type="button" onClick={() => onEscolher(id)} className="flex w-full items-center gap-4 rounded-lg py-2 text-left text-base leading-6 tracking-[0.5px] text-[#15161F] active:bg-[#F2F4F6]"><span className="grid size-10 place-items-center rounded-lg bg-[#F2F4F6] text-[var(--edu-p-600)]"><Icone className="size-5" aria-hidden /></span>{rotulo}</button></li>)}</ul>
  </FolhaModal>
}
export function FolhaCancelarRequerimento({ aberto, onFechar, onCancelar }: { aberto: boolean; onFechar: () => void; onCancelar: (motivo: string) => void }) {
  const [motivo, setMotivo] = useState('')
  // Desktop (app: request_general_tab com onOpenDrawer): o motivo abre numa gaveta de 500 à direita
  const desktop = useModoDesktop()
  const fechar = () => { onFechar(); setMotivo('') }
  const corpo = (classe: string) => <div className={cn('flex flex-col gap-2', classe)}>
      <label className="flex flex-col gap-1 rounded-lg bg-[#F2F4F6] px-3 py-2"><span className="text-base leading-6 font-bold tracking-[0.15px] text-[#15161F]">Motivo do Cancelamento</span>
        <textarea value={motivo} maxLength={1000} onChange={(e) => setMotivo(e.target.value)} placeholder="Escreva o motivo" className="h-[250px] w-full resize-none bg-transparent text-base leading-6 tracking-[0.5px] text-[#15161F] outline-none placeholder:text-[#15161F]" /></label>
      <p className="text-right text-xs leading-4 tracking-[0.4px] text-[#8B8B97]">{motivo.length}/1000</p>
      <button type="button" disabled={!motivo.trim()} onClick={() => { onCancelar(motivo); setMotivo('') }} className="h-10 w-full rounded-full bg-[#D41F1F] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90 disabled:bg-[#E1E7F8] disabled:text-[#8B8B97]">Cancelar requerimento</button>
    </div>
  if (desktop) return <SideSheetModal aberto={aberto} onFechar={fechar} titulo="Cancelar requerimento" largura={500}>{corpo('py-2')}</SideSheetModal>
  return <FolhaModal aberto={aberto} onFechar={fechar} titulo="Cancelar requerimento" rotulo="Cancelar requerimento" divisoria className="rounded-t-2xl">
    {corpo('px-4 pt-4 pb-4')}
  </FolhaModal>
}
