import { useState } from 'react'
import { toast } from 'sonner'
import { modoMobile } from '@/hooks/use-mobile'
import { FolhaNovoCartao } from '../../design-system/componentes/financeiro'
import { FormasPagamentoKit, ResumoCompraKit, type FormaPagamentoKit } from '../../design-system/componentes/kit-material'
import { BarraRematricula } from '../../design-system/componentes/rematricula'
import { salvarCartoes, useCartoes } from '../financeiro/cartoes'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { EtapaKit } from './etapa'
import { useEstadoPreviewKit } from './estado-preview'
import { atualizarCompraKit, confirmarCompraKit, definirCompraKit, parcelasMaximasKit, resumoCompraKit, useCompraKit } from './compra-estado'
import { moeda } from './dados'
// Passo 2 da compra de Kit Material: "Forma de pagamento" (Figma ↳ Kit Material, desktop "KIT MATERIAIS - Compra 2" 98911:128133 e mobile
// "MOBILE - KIT MATERIAIS - Compra 2" 98941:197267). Pix (5% de desconto) escolhe direto; Cartão de Crédito Recorrente, Crédito em 1 vez
// (5% de desconto) e Crédito Parcelado expandem "Meus cartões" do SESI (os mesmos do Financeiro; "Novo cartão" abre a folha e o cartão novo
// também aparece lá). Recorrente e Parcelado pedem as Parcelas (01 até 12x, com parcela de no mínimo R$ 50,00; 01 se não escolher). O resumo mostra o "Desconto à vista" e o Total
// novo. Finalizar só libera com a forma escolhida: Pix segue para o QR-Code e os cartões para o pedido concluído. Voltar guarda a escolha.
export default function PagamentoKit() {
  const navegar = useNavegarComTransicao()
  const compra = useCompraKit()
  const cartoes = useCartoes()
  const [aberta, setAberta] = useState<FormaPagamentoKit | undefined>(compra.cartaoId ? compra.forma : undefined)
  const [novo, setNovo] = useState(false)
  const [vez, setVez] = useState(0)
  const r = resumoCompraKit(compra)
  // Variações no seletor de estado: Pix escolhido, crédito em 1 vez (lista de cartões aberta e com cartão) e crédito parcelado (aberto e com parcelas)
  useEstadoPreviewKit((s) => {
    const cartaoId = cartoes.sesi[0]?.id
    const base = { selecionados: ['marco'] }
    if (s === 'pix') definirCompraKit({ ...base, forma: 'pix' })
    else if (s === 'credito-1-vez-cartao') definirCompraKit({ ...base, forma: 'avista', cartaoId })
    else if (s === 'parcelado-parcelas') definirCompraKit({ ...base, forma: 'parcelado', cartaoId, parcelas: 3 })
    else definirCompraKit(base)
    setAberta(s === 'credito-1-vez' || s === 'credito-1-vez-cartao' ? 'avista' : s === 'parcelado' || s === 'parcelado-parcelas' ? 'parcelado' : undefined)
  })
  const voltar = () => navegar(rotasEstudante.kitMaterialCompra, 'sair')
  const proximo = () => { confirmarCompraKit(cartoes.sesi.find((c) => c.id === compra.cartaoId)?.final); navegar(compra.forma === 'pix' ? rotasEstudante.kitMaterialPix : `${rotasEstudante.kitMaterialConcluida}?status=${compra.forma === 'parcelado' ? 'credito-parcelado' : 'credito-1-vez'}`, 'entrar') }
  return <>
    <EtapaKit passo={2} rotuloEsquerda="Voltar" onEsquerda={voltar}
      rodape={<>
        <ResumoCompraKit linhas={r.linhas.map((l) => ({ ...l, valor: moeda(l.valor) }))} desconto={r.desconto ? moeda(r.desconto) : undefined} rotuloDesconto="Desconto à vista (5% sobre o total)" total={moeda(r.total)} />
        <BarraRematricula plana={!modoMobile} rotuloEsquerda="Voltar" onEsquerda={voltar} progresso={0.66} desativado={!compra.forma}
          proximoRotulo="Finalizar" onProximo={proximo} rotuloProgresso="Progresso da compra" />
      </>}>
      <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">Forma de pagamento</h2>
      <FormasPagamentoKit cartoes={cartoes.sesi} aberta={aberta} onAbrir={setAberta} forma={compra.forma} cartaoId={compra.cartaoId} parcelas={compra.parcelas} onParcelas={(n) => atualizarCompraKit({ parcelas: n })} maximoParcelas={parcelasMaximasKit(r.total)}
        onPix={() => { atualizarCompraKit({ forma: 'pix', cartaoId: undefined, parcelas: undefined }); setAberta(undefined) }}
        onCartao={(f, c) => atualizarCompraKit({ forma: f, cartaoId: c.id, parcelas: f === compra.forma ? compra.parcelas : undefined })}
        onNovoCartao={() => { setVez((v) => v + 1); setNovo(true) }} />
      <FolhaNovoCartao key={vez} aberto={novo} onFechar={() => setNovo(false)} onSalvar={(c) => {
        salvarCartoes({ ...cartoes, sesi: [...cartoes.sesi, { id: `k${Date.now()}`, ...c }] }); setNovo(false)
        toast.success('Cartão salvo', { description: 'Seu cartão foi adicionado com sucesso.' })
      }} />
    </EtapaKit>
  </>
}
