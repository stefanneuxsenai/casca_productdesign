import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { modoMobile } from '@/hooks/use-mobile'
import { CabecalhoPedidoKit, CartaoPedidoKit, DialogoCancelarCompraKit, FormaPagamentoPedidoKit, PagamentoOutroKit, ResumoCompraKit } from '../../design-system/componentes/kit-material'
import imagemQr from '../../design-system/ilustracoes/img/financeiro/qr-code.png'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { EtapaKit } from './etapa'
import { cancelarPedidoKit, codigoPixKit, formatarTempoKit, gerarNovoCodigoKit, useDetalheKit, useItensKit, useSegundosPixKit } from './compra-estado'
import { moeda } from './dados'
// Visualizar compra de Kit Material (Figma ↳ Kit Material, desktop "KIT MATERIAIS - Visualizar Compra" 98911:128426 e 98941:192429; mobile
// "MOBILE - KIT MATERIAIS - Visualizar Compra" 98941:196931 e 98941:197034): "Pedido {nº}" com a data e a situação, o material do dependente e
// o pagamento. Comprado por você: "Forma de pagamento" (cartão com parcelas, titular e "Pagamento aprovado", ou Pix aguardando) e o resumo
// com o desconto à vista; "Cancelar compra" (vermelho, na base) vale para o pedido inteiro. Comprado por outro responsável: "Pagamento" com o
// nome e o CPF dele, sem cancelar. Material entregue também não cancela.
export default function DetalheKit() {
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const id = params.get('id')
  const detalhe = useDetalheKit(id)
  const { pendencias, compras } = useItensKit()
  const item = [...pendencias, ...compras].find((i) => i.id === id)
  const [cancelando, setCancelando] = useState(false)
  const [copiado, setCopiado] = useState(false)
  const restante = useSegundosPixKit(detalhe?.forma === 'pix' && !detalhe.pagador ? detalhe.pedido : undefined)
  const voltar = () => navegar(rotasEstudante.kitMaterial, 'sair')
  if (!detalhe || !item) return <EtapaKit rotuloEsquerda="Voltar" onEsquerda={voltar}><p className="py-8 text-center text-sm leading-5 text-[#8B8B97]">Compra não encontrada.</p></EtapaKit>
  const situacao = item.situacao
  const pagador = detalhe.pagador
  const podeCancelar = !pagador && (situacao === 'aguardando' || situacao === 'pago' || situacao === 'pendencia')
  const cancelar = () => { cancelarPedidoKit(detalhe.pedido); setCancelando(false); navegar(rotasEstudante.kitMaterial, 'sair'); toast.success('Compra cancelada', { description: 'Os materiais voltaram para "Disponível para compra".' }) }
  const copiar = () => {
    navigator.clipboard?.writeText(codigoPixKit).catch(() => undefined)
    setCopiado(true); setTimeout(() => setCopiado(false), 1500)
    toast.success('Código Pix copiado', { description: 'O código Pix foi copiado para a área de transferência.' })
  }
  const linhas = [{ id: 'subtotal', texto: 'Subtotal', valor: moeda(detalhe.subtotal) }]
  const resumo = <ResumoCompraKit contorno linhas={linhas} desconto={detalhe.desconto ? moeda(detalhe.desconto) : undefined} rotuloDesconto="Desconto à vista (5% sobre o total)" total={moeda(detalhe.total)} />
  const status = situacao === 'pendencia' ? { texto: 'Aguardando confirmação do cartão', tom: 'aviso' as const } : situacao === 'aguardando' ? { texto: 'Aguardando pagamento', tom: 'aviso' as const } : { texto: 'Pagamento aprovado', tom: 'positivo' as const }
  const rotuloForma = detalhe.forma === 'pix' ? 'Pix' : `cartão de crédito final ${detalhe.final ?? '1234'}`
  return <EtapaKit rotuloEsquerda="Voltar" onEsquerda={voltar}
    rodape={podeCancelar ? <div className="bg-white px-4 py-3"><button type="button" onClick={() => setCancelando(true)} className="h-10 w-full rounded-full bg-[#D41F1F] text-sm leading-5 font-medium tracking-[0.1px] text-white active:opacity-90">Cancelar compra</button></div> : undefined}>
    <CabecalhoPedidoKit pedido={detalhe.pedido} data={detalhe.data} situacao={situacao} responsavel={pagador ? 'André L.' : undefined} />
    <CartaoPedidoKit dependente={item.dependente} matricula={detalhe.matricula} turma={detalhe.turma} rotuloMatricula={modoMobile} titulo={item.titulo} subtotal={moeda(detalhe.subtotal)} />
    {pagador
      ? <PagamentoOutroKit nome={pagador.nome} cpf={pagador.cpf}>{resumo}</PagamentoOutroKit>
      : detalhe.forma === 'pix'
        ? <FormaPagamentoPedidoKit pix empilhado={modoMobile} status={status} cobranca={situacao === 'aguardando' ? (restante > 0 ? { imagem: imagemQr, tempo: formatarTempoKit(restante), onCopiar: copiar, copiado } : { expirado: true, onNovoCodigo: () => gerarNovoCodigoKit(detalhe.pedido) }) : undefined}>{resumo}</FormaPagamentoPedidoKit>
        : <FormaPagamentoPedidoKit valorParcelas={`${detalhe.parcelas}x ${moeda(detalhe.total / detalhe.parcelas)}`} titular="Thays Medeiros" final={detalhe.final ?? '1234'} status={status}>{resumo}</FormaPagamentoPedidoKit>}
    <DialogoCancelarCompraKit aberto={cancelando} onFechar={() => setCancelando(false)} onConfirmar={cancelar} valor={moeda(detalhe.totalPedido)} forma={rotuloForma} empilhado={modoMobile} />
  </EtapaKit>
}
