import { useEffect, useState, useSyncExternalStore } from 'react'
import type { SituacaoKit } from '../../design-system/componentes/kit-material'
import { comprasKit, ocultosKit, pedidosFixosKit, pendenciasKit, type ItemKit } from './dados'
// Andamento da compra de Kit Material (Figma ↳ Kit Material): materiais marcados no passo 1, forma de pagamento e parcelas do passo 2 e o
// pedido gerado ao confirmar. Guardado no módulo enquanto o protótipo está aberto, para o passo a passo (cada passo é uma rota) manter o que
// foi escolhido e para a lista mostrar a nova situação dos materiais comprados.
export type FormaKit = 'pix' | 'recorrente' | 'avista' | 'parcelado'
export type CompraKit = { selecionados: string[]; forma?: FormaKit; cartaoId?: string; parcelas?: number; pedido?: number }
/** Materiais da lista de Pendências com a situação "Disponível para compra" do Figma. */
const baseDisponiveisKit: ItemKit[] = pendenciasKit.filter((i) => i.situacao === 'disponivel')
/** Dados do passo 1 que o Figma mostra no cartão: matrícula e turma de cada dependente. */
export const turmaKit: Record<string, { matricula: string; turma: string }> = {
  marco: { matricula: '102914', turma: 'EI CPSI 2025/1 INT2 (SESI/SC - Brusque II)' },
  'matheus-artes': { matricula: '117025', turma: 'EI CPSI 2025/1 INT2 (SESI/SC - Brusque II)' },
  'matheus-recusado': { matricula: '117025', turma: 'EM EMIN 2026/1 M1 (SESI/SC - Joinville Moinho)' },
}
export const descontoAvista = 0.05
export const formasComDesconto: FormaKit[] = ['pix', 'avista']
/** Parcelamento: até 12x, desde que cada parcela fique com no mínimo R$ 50,00. */
export const maximoParcelasKit = 12
export const parcelaMinimaKit = 50
export const parcelasMaximasKit = (total: number) => Math.max(1, Math.min(maximoParcelasKit, Math.floor(total / parcelaMinimaKit)))
let compra: CompraKit = { selecionados: [] }
/** Pedido de cada material comprado nesta sessão, por id do item. */
export type PedidoKit = { pedido: number; data: string; situacao: SituacaoKit; forma: FormaKit; parcelas: number; cartaoFinal?: string }
let compradas: Record<string, PedidoKit> = {}
let ultimoPedido = 1041
const ouvintes = new Set<() => void>()
const avisar = () => ouvintes.forEach((o) => o())
const assinar = (o: () => void) => { ouvintes.add(o); return () => ouvintes.delete(o) }
export const useCompraKit = () => useSyncExternalStore(assinar, () => compra)
const useCompradas = () => useSyncExternalStore(assinar, () => compradas)
/** Itens das duas abas com a situação atual (os comprados nesta sessão mudam de "Disponível para compra" para a situação do pagamento). */
export function useItensKit() {
  const feitas = useCompradas()
  const aplicar = (i: ItemKit): ItemKit => (feitas[i.id] ? { ...i, situacao: feitas[i.id].situacao } : i)
  return { pendencias: pendenciasKit.map(aplicar), compras: comprasKit.map(aplicar) }
}
/** Materiais ainda disponíveis para comprar (passo 1). */
export function useDisponiveisKit() {
  const feitas = useCompradas()
  return baseDisponiveisKit.filter((i) => !feitas[i.id])
}
export const itemKitPorId = (id: string) => baseDisponiveisKit.find((i) => i.id === id)
/** Começa uma compra nova: com `id` só esse material vem marcado; sem ele, o primeiro disponível. */
export function iniciarCompraKit(id?: string) {
  const primeiro = baseDisponiveisKit.find((i) => !compradas[i.id])?.id
  compra = { selecionados: [id ?? primeiro].filter(Boolean) as string[] }
  avisar()
}
/** Tentar outra forma de pagamento: recomeça a compra no passo de pagamento só com o material do pedido recusado. */
export function retomarCompraKit(id: string) { compra = { selecionados: [id] }; avisar() }
/** Variações de tela (seletor de estado da casca): define o andamento da compra para a tela mostrar a variação escolhida. */
export function definirCompraKit(c: CompraKit) { compra = c; avisar() }
export const compraKitVazia = () => compra.selecionados.length === 0
export function atualizarCompraKit(parte: Partial<CompraKit>) { compra = { ...compra, ...parte }; avisar() }
export function marcarMaterialKit(id: string, marcado: boolean) {
  const selecionados = marcado ? [...compra.selecionados, id] : compra.selecionados.filter((s) => s !== id)
  // Mudar os materiais muda o total: a forma de pagamento escolhida volta a ser decidida no passo 2
  compra = { selecionados, forma: undefined, cartaoId: undefined, parcelas: undefined }
  avisar()
}
export type LinhaResumo = { id: string; texto: string; valor: number }
export function resumoCompraKit(c: CompraKit) {
  const itens = [...baseDisponiveisKit, ...ocultosKit].filter((i) => c.selecionados.includes(i.id))
  const linhas: LinhaResumo[] = itens.map((i) => ({ id: i.id, texto: `${i.dependente}: ${i.titulo} x1`, valor: i.valor }))
  const subtotal = itens.reduce((t, i) => t + i.valor, 0)
  const desconto = c.forma && formasComDesconto.includes(c.forma) ? Math.round(subtotal * descontoAvista * 100) / 100 : 0
  return { itens, linhas, subtotal, desconto, total: subtotal - desconto }
}
/** Situação dos materiais depois de pagar: Pix aguarda o pagamento, cartão em 1 vez ou recorrente já fica pago e o parcelado fica com pendência. */
export const situacaoAposCompra: Record<FormaKit, SituacaoKit> = { pix: 'aguardando', avista: 'pago', recorrente: 'pago', parcelado: 'pendencia' }
/** Tempo para pagar o Pix (Figma: "Expira em 3:59:25"): 4 horas, contando para trás. Cada pedido Pix guarda o instante em que o código expira. */
export const duracaoPixKit = 4 * 3600
const expiracoes: Record<number, number> = {}
/** Instante (ms) em que o código Pix do pedido expira; o primeiro uso (pedidos fixos do Figma) abre a contagem. */
export function expiraEmPixKit(pedido: number) { return expiracoes[pedido] ??= Date.now() + duracaoPixKit * 1000 }
/** Segundos que faltam para o código Pix do pedido expirar (atualiza a cada segundo). */
export function useSegundosPixKit(pedido: number | undefined) {
  const [agora, setAgora] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => setAgora(Date.now()), 1000); return () => clearInterval(t) }, [])
  return pedido === undefined ? 0 : Math.max(Math.ceil((expiraEmPixKit(pedido) - agora) / 1000), 0)
}
/** Código Pix de copia e cola (mock). */
export const codigoPixKit = '00020126580014br.gov.bcb.pix0136kit-material-sesi-senai-sc5204000053039865802BR5920SESI SENAI SC6009FLORIANOP62070503***6304A1B2'
/** Cronômetro h:mm:ss. */
export const formatarTempoKit = (s: number) => `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`/** Data de hoje no protótipo (a mesma da Home). */
const hojeKit = '22/06/2026'
/** Confirma a compra (Pix gerado ou cartão escolhido): gera o pedido e muda a situação dos materiais na lista. */
export function confirmarCompraKit(cartaoFinal?: string) {
  if (!compra.forma) return
  const forma = compra.forma
  const parcelas = forma === 'recorrente' || forma === 'parcelado' ? compra.parcelas ?? 1 : 1
  ultimoPedido += 1
  const pedido: PedidoKit = { pedido: ultimoPedido, data: hojeKit, situacao: situacaoAposCompra[forma], forma, parcelas, cartaoFinal }
  compradas = { ...compradas, ...Object.fromEntries(compra.selecionados.map((id) => [id, pedido])) }
  if (forma === 'pix') expiracoes[ultimoPedido] = Date.now() + duracaoPixKit * 1000
  compra = { ...compra, pedido: ultimoPedido, parcelas }
  avisar()
}
/** Cancela o pedido inteiro (todos os dependentes): os materiais voltam a "Disponível para compra". */
export function cancelarPedidoKit(numero: number) {
  compradas = Object.fromEntries(Object.entries(compradas).filter(([, p]) => p.pedido !== numero))
  if (compra.pedido === numero) compra = { selecionados: [] }
  avisar()
}
/** Cancela a compra que acabou de ser confirmada (Cancelar compra nos passos finais). */
export function cancelarCompraKit() { if (compra.pedido) cancelarPedidoKit(compra.pedido); else { compra = { selecionados: [] }; avisar() } }
export type DetalheKit = {
  item: ItemKit; pedido: number; data: string; matricula: string; turma: string
  forma?: FormaKit; parcelas: number; final?: string; pagador?: { nome: string; cpf: string }
  /** Valor sem desconto, desconto e total do material; `totalPedido` soma todos os materiais do mesmo pedido (o cancelamento vale para o pedido inteiro). */
  subtotal: number; desconto: number; total: number; totalPedido: number
}
/** Dados da tela "Visualizar compra" de um material: pedido da sessão ou pedido fixo do Figma. */
export function useDetalheKit(id: string | null): DetalheKit | undefined {
  const feitas = useCompradas()
  const item = [...pendenciasKit, ...comprasKit, ...ocultosKit].find((i) => i.id === id)
  if (!item) return undefined
  const calc = (i: ItemKit, forma?: FormaKit) => { const desconto = forma && formasComDesconto.includes(forma) ? Math.round(i.valor * descontoAvista * 100) / 100 : 0; return { subtotal: i.valor, desconto, total: i.valor - desconto } }
  const feito = feitas[item.id]
  if (feito) {
    const irmaos = Object.entries(feitas).filter(([, p]) => p.pedido === feito.pedido).map(([k]) => [...pendenciasKit, ...comprasKit, ...ocultosKit].find((i) => i.id === k)).filter(Boolean) as ItemKit[]
    const t = turmaKit[item.id]
    return { item, pedido: feito.pedido, data: feito.data, matricula: t?.matricula ?? '', turma: t?.turma ?? '', forma: feito.forma, parcelas: feito.parcelas, final: feito.cartaoFinal,
      ...calc(item, feito.forma), totalPedido: irmaos.reduce((s, i) => s + calc(i, feito.forma).total, 0) }
  }
  const fixo = pedidosFixosKit[item.id]
  if (!fixo) return undefined
  return { item, pedido: fixo.pedido, data: fixo.data, matricula: fixo.matricula, turma: fixo.turma, forma: fixo.forma, parcelas: fixo.parcelas ?? 1, final: fixo.final, pagador: fixo.pagador,
    ...calc(item, fixo.forma), totalPedido: calc(item, fixo.forma).total }
}
/** Fecha o passo a passo (Sair): a compra confirmada fica na lista. */
export function encerrarCompraKit() { compra = { selecionados: [] }; avisar() }
