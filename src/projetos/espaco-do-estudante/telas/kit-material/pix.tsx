import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { modoMobile } from '@/hooks/use-mobile'
import { CobrancaPixKit, DialogoCancelarCompraKit, ResumoCompraKit } from '../../design-system/componentes/kit-material'
import { BarraRematricula } from '../../design-system/componentes/rematricula'
import imagemQr from '../../design-system/ilustracoes/img/financeiro/qr-code.png'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { EtapaKit } from './etapa'
import { cancelarCompraKit, encerrarCompraKit, resumoCompraKit, useCompraKit } from './compra-estado'
import { moeda } from './dados'
// Pix da compra de Kit Material (Figma ↳ Kit Material, desktop "KIT MATERIAIS - Compra PIX" 98911:128169 e mobile 98941:197517): os 3 passos
// concluídos, "Agora falta pouco!" com o QR-Code, o tempo para pagar (6h, contando para trás), Copiar código e o resumo já com o desconto.
// Cancelar compra pergunta antes e devolve os materiais para "Disponível para compra"; Sair mantém o pedido como "Aguardando pagamento".
const codigoPix = '00020126580014br.gov.bcb.pix0136kit-material-sesi-senai-sc5204000053039865802BR5920SESI SENAI SC6009FLORIANOP62070503***6304A1B2'
const segundosIniciais = 5 * 3600 + 59 * 60 + 25
const formatar = (s: number) => `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
export default function PixKit() {
  const navegar = useNavegarComTransicao()
  const compra = useCompraKit()
  const r = resumoCompraKit(compra)
  const [restante, setRestante] = useState(segundosIniciais)
  const [copiado, setCopiado] = useState(false)
  const [cancelando, setCancelando] = useState(false)
  useEffect(() => { const t = setInterval(() => setRestante((s) => Math.max(s - 1, 0)), 1000); return () => clearInterval(t) }, [])
  const copiar = () => {
    navigator.clipboard?.writeText(codigoPix).catch(() => undefined)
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
    <CobrancaPixKit imagem={imagemQr} tempo={formatar(restante)} onCopiar={copiar} copiado={copiado} />
    <DialogoCancelarCompraKit aberto={cancelando} onFechar={() => setCancelando(false)} onConfirmar={cancelar} valor={moeda(r.total)} forma="Pix" empilhado={modoMobile} />
  </EtapaKit>
}
