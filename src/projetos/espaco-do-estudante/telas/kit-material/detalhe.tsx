import { useEffect, useState } from 'react'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Alerta } from '@/components/ui/alert'
import { modoMobile } from '@/hooks/use-mobile'
import { CabecalhoPedidoKit, CartaoPedidoKit, DialogoCancelarCompraKit, FormaPagamentoPedidoKit, PagamentoOutroKit, ResumoCompraKit } from '../../design-system/componentes/kit-material'
import imagemQr from '../../design-system/ilustracoes/img/financeiro/qr-code.png'
import { BarraRematricula } from '../../design-system/componentes/rematricula'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { EtapaKit } from './etapa'
import { cancelarPedidoKit, codigoPixKit, retomarCompraKit, formatarTempoKit, useDetalheKit, useItensKit, useSegundosPixKit } from './compra-estado'
import { moeda, ocultosKit } from './dados'
// Visualizar compra de Kit Material (Figma ↳ Kit Material, desktop "KIT MATERIAIS - Visualizar Compra" 98911:128426 e 98941:192429; mobile
// "MOBILE - KIT MATERIAIS - Visualizar Compra" 98941:196931 e 98941:197034): "Pedido {nº}" com a data e a situação, o material do dependente e
// o pagamento. Comprado por você: "Forma de pagamento" (cartão com parcelas, titular e "Pagamento aprovado", ou Pix aguardando) e o resumo
// com o desconto à vista; "Cancelar compra" (vermelho, na base) vale para o pedido inteiro. Comprado por outro responsável: "Pagamento" com o
// nome e o CPF dele, sem cancelar. Material entregue também não cancela.
// Variações no seletor de estado (sem ?id=): cada uma abre um pedido do Figma; Cancelar compra aberto usa o pedido pago
const idPorEstado: Record<string, string> = { 'pix-aguardando': 'luisa', pago: 'matheus-pago', entregue: 'alexandra', 'outro-responsavel': 'luisa-outro', 'pagamento-recusado': 'matheus-recusado', 'cartao-recusado': 'matheus-recusado', 'cancelar-aberto': 'matheus-pago' }
export default function DetalheKit() {
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const estado = useScreenStatus()
  const id = params.get('id') ?? idPorEstado[estado] ?? 'luisa'
  const detalhe = useDetalheKit(id)
  const { pendencias, compras } = useItensKit()
  const item = [...pendencias, ...compras, ...ocultosKit].find((i) => i.id === id)
  const [cancelando, setCancelando] = useState(estado === 'cancelar-aberto')
  useEffect(() => { setCancelando(estado === 'cancelar-aberto') }, [estado])
  const [copiado, setCopiado] = useState(false)
  const restante = useSegundosPixKit(detalhe?.forma === 'pix' && !detalhe.pagador ? detalhe.pedido : undefined)
  const voltar = () => navegar(rotasEstudante.kitMaterial, 'sair')
  if (!detalhe || !item) return <EtapaKit rotuloEsquerda="Voltar" onEsquerda={voltar}><p className="py-8 text-center text-sm leading-5 text-[#8B8B97]">Compra não encontrada.</p></EtapaKit>
  const situacao = item.situacao
  const pagador = detalhe.pagador
  const recusado = situacao === 'recusado'
  const podeCancelar = !pagador && (situacao === 'aguardando' || situacao === 'pago' || situacao === 'pendencia' || recusado)
  const cancelar = () => { cancelarPedidoKit(detalhe.pedido); setCancelando(false); navegar(rotasEstudante.kitMaterial, 'sair'); toast.success('Compra cancelada', { description: 'Os materiais voltaram para "Disponível para compra".' }) }
  // Pagamento não aprovado: recomeça a compra no passo de pagamento, só com este material
  const tentarOutra = () => { retomarCompraKit(item.id); navegar(rotasEstudante.kitMaterialPagamento, 'entrar') }
  const copiar = () => {
    navigator.clipboard?.writeText(codigoPixKit).catch(() => undefined)
    setCopiado(true); setTimeout(() => setCopiado(false), 1500)
    toast.success('Código Pix copiado', { description: 'O código Pix foi copiado para a área de transferência.' })
  }
  const linhas = [{ id: 'subtotal', texto: 'Subtotal', valor: moeda(detalhe.subtotal) }]
  const resumo = <ResumoCompraKit contorno linhas={linhas} desconto={detalhe.desconto ? moeda(detalhe.desconto) : undefined} rotuloDesconto="Desconto à vista (5% sobre o total)" total={moeda(detalhe.total)} />
  const status = recusado ? { texto: estado === 'cartao-recusado' ? 'Cartão recusado pela operadora' : 'Pagamento recusado', tom: 'negativo' as const } : situacao === 'pendencia' ? { texto: 'Aguardando confirmação do cartão', tom: 'aviso' as const } : situacao === 'aguardando' ? { texto: 'Aguardando pagamento', tom: 'aviso' as const } : { texto: 'Pagamento aprovado', tom: 'positivo' as const }
  const trocar = <button type="button" onClick={tentarOutra} className="h-10 w-full rounded-full bg-[var(--edu-p-600)] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Trocar forma de pagamento</button>
  const rotuloForma = detalhe.forma === 'pix' ? 'Pix' : `cartão de crédito final ${detalhe.final ?? '1234'}`
  return <EtapaKit rotuloEsquerda="Voltar" onEsquerda={voltar}
    rodape={recusado
      ? <BarraRematricula plana={!modoMobile} rotuloEsquerda="Cancelar compra" esquerdaPerigo onEsquerda={() => setCancelando(true)} progresso={1} proximoRotulo="Sair" onProximo={voltar} rotuloProgresso="Progresso da compra" />
      : podeCancelar ? <div className="bg-white px-4 py-3"><button type="button" onClick={() => setCancelando(true)} className="h-10 w-full rounded-full bg-[#D41F1F] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Cancelar compra</button></div> : undefined}>
    {recusado && <Alerta tipo="destructive" tamanho="md" titulo="Pagamento não aprovado">{estado === 'cartao-recusado' ? `O cartão final ${detalhe.final ?? '1234'} foi recusado pela operadora. Use outro cartão ou escolha outra forma de pagamento.` : 'Não conseguimos aprovar o pagamento. Tente outra forma de pagamento ou use outro cartão.'}</Alerta>}
    <CabecalhoPedidoKit pedido={detalhe.pedido} data={detalhe.data} situacao={situacao} responsavel={pagador ? 'André L.' : undefined} />
    <CartaoPedidoKit dependente={item.dependente} matricula={detalhe.matricula} turma={detalhe.turma} rotuloMatricula={modoMobile} titulo={item.titulo} subtotal={moeda(detalhe.subtotal)} />
    {pagador
      ? <PagamentoOutroKit nome={pagador.nome} cpf={pagador.cpf}>{resumo}</PagamentoOutroKit>
      : detalhe.forma === 'pix'
        ? <FormaPagamentoPedidoKit pix empilhado={modoMobile} status={status} cobranca={situacao === 'aguardando' ? { imagem: imagemQr, tempo: formatarTempoKit(restante), onCopiar: copiar, copiado } : undefined}>{resumo}</FormaPagamentoPedidoKit>
        : <FormaPagamentoPedidoKit valorParcelas={`${detalhe.parcelas}x ${moeda(detalhe.total / detalhe.parcelas)}`} titular="Thays Medeiros" final={detalhe.final ?? '1234'} status={status}>{recusado ? <>{resumo}{trocar}</> : resumo}</FormaPagamentoPedidoKit>}
    <DialogoCancelarCompraKit aberto={cancelando} onFechar={() => setCancelando(false)} onConfirmar={cancelar} valor={moeda(detalhe.totalPedido)} forma={rotuloForma} empilhado={modoMobile} />
  </EtapaKit>
}
