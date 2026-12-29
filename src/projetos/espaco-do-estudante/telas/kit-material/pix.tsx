import { useState } from 'react'
import { toast } from 'sonner'
import { modoMobile } from '@/hooks/use-mobile'
import { CobrancaPixKit, DialogoCancelarCompraKit, ResumoCompraKit } from '../../design-system/componentes/kit-material'
import { BarraRematricula } from '../../design-system/componentes/rematricula'
import imagemQr from '../../design-system/ilustracoes/img/financeiro/qr-code.png'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { EtapaKit } from './etapa'
import { useEstadoPreviewKit } from './estado-preview'
import { cancelarCompraKit, codigoPixKit, definirCompraKit, encerrarCompraKit, formatarTempoKit, resumoCompraKit, useCompraKit, useSegundosPixKit } from './compra-estado'
import { moeda } from './dados'
// Pix da compra de Kit Material (Figma ↳ Kit Material, desktop "KIT MATERIAIS - Compra PIX" 98911:128169 e mobile 98941:197517): os 3 passos
// concluídos, "Agora falta pouco!" com o QR-Code, o tempo para pagar (4h, contando para trás), Copiar código e o resumo já com o desconto.
// Cancelar compra pergunta antes e devolve os materiais para "Disponível para compra"; Sair mantém o pedido como "Aguardando pagamento".
export default function PixKit() {
  const navegar = useNavegarComTransicao()
  const compra = useCompraKit()
  const r = resumoCompraKit(compra)
  const restante = useSegundosPixKit(compra.pedido)
  const [copiado, setCopiado] = useState(false)
  const [cancelando, setCancelando] = useState(false)
  // Variações no seletor de estado: QR-Code e o aviso Cancelar compra aberto
  useEstadoPreviewKit((s) => { definirCompraKit({ selecionados: ['marco'], forma: 'pix', pedido: 1042 }); setCancelando(s === 'cancelar-aberto') })
  const copiar = () => {
    navigator.clipboard?.writeText(codigoPixKit).catch(() => undefined)
    setCopiado(true); setTimeout(() => setCopiado(false), 1500)
    toast.success('Código Pix copiado', { description: 'O código Pix foi copiado para a área de transferência.' })
  }
  const sair = () => { encerrarCompraKit(); navegar(rotasEstudante.kitMaterial, 'sair') }
  const cancelar = () => { cancelarCompraKit(); setCancelando(false); navegar(rotasEstudante.kitMaterial, 'sair'); toast.success('Compra cancelada', { description: 'Os materiais voltaram para "Disponível para compra".' }) }
  return <EtapaKit passo={4}
    rodape={<>
      <ResumoCompraKit linhas={r.linhas.map((l) => ({ ...l, valor: moeda(l.valor) }))} desconto={r.desconto ? moeda(r.desconto) : undefined} rotuloDesconto="Desconto à vista (5% sobre o total)" total={moeda(r.total)} />
      <BarraRematricula plana={!modoMobile} rotuloEsquerda="Cancelar compra" esquerdaPerigo onEsquerda={() => setCancelando(true)} progresso={1} proximoRotulo="Sair" onProximo={sair} rotuloProgresso="Progresso da compra" />
    </>}>
    <CobrancaPixKit imagem={imagemQr} tempo={formatarTempoKit(restante)} onCopiar={copiar} copiado={copiado} />
    <DialogoCancelarCompraKit aberto={cancelando} onFechar={() => setCancelando(false)} onConfirmar={cancelar} valor={moeda(r.total)} forma="Pix" empilhado={modoMobile} />
  </EtapaKit>
}
