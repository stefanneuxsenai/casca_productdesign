import { useState } from 'react'
import { toast } from 'sonner'
import { modoMobile } from '@/hooks/use-mobile'
import { Alerta } from '@/components/ui/alert'
import { useCartoes } from '../financeiro/cartoes'
import { CabecalhoPedidoKit, CartaoPedidoKit, DialogoCancelarCompraKit, FormaPagamentoPedidoKit, ResumoCompraKit } from '../../design-system/componentes/kit-material'
import { BarraRematricula } from '../../design-system/componentes/rematricula'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { EtapaKit } from './etapa'
import { useEstadoPreviewKit } from './estado-preview'
import { cancelarCompraKit, definirCompraKit, encerrarCompraKit, resumoCompraKit, situacaoAposCompra, turmaKit, useCompraKit } from './compra-estado'
import { moeda } from './dados'
// Pedido concluído da compra de Kit Material com cartão (Figma ↳ Kit Material, desktop "Kit Material - … - conclusão" 98911:128369 (recorrente),
// 98911:128388 (1 vez) e 98911:128407 (parcelado); mobile 98941:198188, 98941:198865 e 98941:199786): aviso, "Pedido {nº}" com a situação, um cartão
// por dependente, a forma de pagamento (parcelas, titular e final do cartão) e o resumo. Parcelado fica "Pendência de pagamento" (aviso laranja,
// aguardando o cartão); recorrente fica "Pago, aguarde contato" (aviso verde) e 1 vez fica "Pago, aguarde contato" com o aviso laranja de pendente (Figma 98911:128388). Cancelar compra pergunta antes; Sair mantém o pedido.
export default function ConcluidaKit() {
  const navegar = useNavegarComTransicao()
  const compra = useCompraKit()
  const cartoes = useCartoes()
  const r = resumoCompraKit(compra)
  const [aviso, setAviso] = useState(true)
  const [cancelando, setCancelando] = useState(false)
  // Variações no seletor de estado: crédito em 1 vez (aviso verde), crédito parcelado (aviso laranja) e o aviso Cancelar compra aberto
  useEstadoPreviewKit((s) => {
    const parcelado = s === 'credito-parcelado'
    // Vindo do fluxo, com a compra já feita nessa forma, mantém o andamento real (o ?status= só espelha a forma no seletor)
    if (!(compra.pedido && compra.forma === (parcelado ? 'parcelado' : 'avista'))) definirCompraKit({ selecionados: ['marco'], forma: parcelado ? 'parcelado' : 'avista', cartaoId: cartoes.sesi[0]?.id, parcelas: parcelado ? 3 : undefined, pedido: 1042 })
    setAviso(true); setCancelando(s === 'cancelar-aberto')
  })
  const forma = compra.forma ?? 'avista'
  const situacao = situacaoAposCompra[forma]
  const cartao = cartoes.sesi.find((c) => c.id === compra.cartaoId)
  const parcelas = forma === 'recorrente' || forma === 'parcelado' ? compra.parcelas ?? 1 : 1
  const sair = () => { encerrarCompraKit(); navegar(rotasEstudante.kitMaterial, 'sair') }
  const cancelar = () => { cancelarCompraKit(); setCancelando(false); navegar(rotasEstudante.kitMaterial, 'sair'); toast.success('Compra cancelada', { description: 'Os materiais voltaram para "Disponível para compra".' }) }
  return <EtapaKit passo={4}
    rodape={<BarraRematricula plana={!modoMobile} rotuloEsquerda="Cancelar compra" esquerdaPerigo onEsquerda={() => setCancelando(true)} progresso={1} proximoRotulo="Sair" onProximo={sair} rotuloProgresso="Progresso da compra" />}>
    {aviso && (situacao === 'pendencia'
      ? <Alerta tipo="warning" tamanho="md" titulo="Sua compra está pendente!" onFechar={() => setAviso(false)}>Aguarde a confirmação do cartão selecionado!</Alerta>
      : <Alerta tipo="success" tamanho="md" titulo="Sua compra foi confirmada!" onFechar={() => setAviso(false)}>Aguardando retirada. A entrega será feita por dependente, presencialmente na unidade dele.</Alerta>)}
    <CabecalhoPedidoKit pedido={compra.pedido ?? 1042} situacao={situacao} />
    <div className="flex flex-col gap-2">
      {r.itens.map((i) => <CartaoPedidoKit key={i.id} dependente={i.dependente} matricula={turmaKit[i.id]?.matricula ?? ''} turma={turmaKit[i.id]?.turma ?? ''} titulo={i.titulo} subtotal={moeda(i.valor)} />)}
    </div>
    <FormaPagamentoPedidoKit valorParcelas={`${parcelas}x ${moeda(r.total / parcelas)}`} titular="Thays Medeiros" final={cartao?.final ?? '1234'}>
      <ResumoCompraKit contorno linhas={r.linhas.map((l) => ({ ...l, valor: moeda(l.valor) }))} desconto={r.desconto ? moeda(r.desconto) : undefined} rotuloDesconto="Desconto à vista (5% sobre o total)" total={moeda(r.total)} />
    </FormaPagamentoPedidoKit>
    <DialogoCancelarCompraKit aberto={cancelando} onFechar={() => setCancelando(false)} onConfirmar={cancelar} valor={moeda(r.total)} forma={`cartão de crédito final ${cartao?.final ?? '1234'}`} empilhado={modoMobile} />
  </EtapaKit>
}
