import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import { useCartoes } from '../../telas/financeiro/cartoes'
import imagemQr from '../ilustracoes/img/financeiro/qr-code.png'
import { CabecalhoPedidoKit, CaixaDescricaoKit, CampoParcelasKit, CardMetadataKit, CartaoMaterialSelecionavel, CartaoPedidoKit, CobrancaPixKit, DialogoCancelarCompraKit, PushNotificacaoKit, EtiquetaSituacaoKit, FormaPagamentoPedidoKit, FormasPagamentoKit, PagamentoOutroKit, PassosKit, ResumoCompraKit, SecaoComprarMaterial, type FormaPagamentoKit, type SituacaoKit } from './kit-material'
import { BarraRematricula } from './rematricula'
// Seção da vitrine: Kit Material / Comprar Material do Responsável, mobile e desktop (registrada em src/projetos/vitrines.ts).
const situacoes: SituacaoKit[] = ['disponivel', 'aguardando', 'pago', 'pendencia', 'entregue', 'aguardando-outro', 'recusado']
const descricao = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque at pulvinar justo. Nulla facilisi. Integer varius massa a tincidunt vehila. Duis tristique, nunc ut interdum suscipit.'
const fundo = 'flex flex-col gap-3 rounded-xl bg-[#F2F4F6] p-4'
const linhas = [{ id: 'm', texto: 'Marco A.: Kit Educação Infantil 2026 x1', valor: 'R$ 1.000,00' }]
export function VitrineKitMaterial() {
  const cartoes = useCartoes()
  const [marcado, setMarcado] = useState(true)
  const [aberta, setAberta] = useState<FormaPagamentoKit | undefined>('parcelado')
  const [forma, setForma] = useState<FormaPagamentoKit | undefined>('parcelado')
  const [cartaoId, setCartaoId] = useState<string | undefined>('e1')
  const [parcelas, setParcelas] = useState<number>()
  const [aviso, setAviso] = useState<'desktop' | 'mobile'>()
  return <div className="flex flex-col gap-6">
    <Bloco titulo="Situação do material" nota="EtiquetaSituacaoKit (Tag_Basic Secondary, 24px em pílula): seta quando abre a compra, olho quando abre o detalhe; semIcone no pedido concluído">
      <div className="flex flex-wrap items-center gap-2">{situacoes.map((s) => <EtiquetaSituacaoKit key={s} situacao={s} responsavel="André L." />)}</div>
    </Bloco>
    <Bloco titulo="Cartão do material" nota="CardMetadataKit (Card_Metadata_Student_Details Type=KIT): desktop com a etiqueta ao lado do nome e mobile com a etiqueta em cima; CaixaDescricaoKit expande no Ver mais">
      <div className="flex flex-wrap items-start gap-4">
        <div className={`${fundo} w-[692px] max-w-full`}>
          <CardMetadataKit dependente="Marco A." titulo="Kit Educação Infantil 2026" valor="R$ 1.000,00" ate="31/02" situacao="disponivel" descricao={descricao} />
          <CardMetadataKit dependente="Luisa M." titulo="Material Ciências 2026/01 (individual)" valor="R$ 380,00" situacao="aguardando-outro" responsavel="André L." compradoPorOutro descricao={descricao} />
        </div>
        <div className={`${fundo} w-[360px]`}>
          <CardMetadataKit mobile dependente="Matheus A." titulo="Material Artes 2026/03 (individual)" valor="R$ 450,00" ate="27/01" situacao="pago" descricao={descricao} />
          <CaixaDescricaoKit texto={descricao} />
        </div>
      </div>
    </Bloco>
    <Bloco titulo="Bloco da Home" nota="SecaoComprarMaterial: banner em degradê com o livro, título, subtítulo e a etiqueta Novo (desktop 604×90 e mobile 328×90); abre Comprar Material">
      <div className="flex flex-wrap items-start gap-4">
        <div className={`${fundo} w-[560px] max-w-full`}><SecaoComprarMaterial /></div>
        <div className={`${fundo} w-[360px]`}><SecaoComprarMaterial mobile /></div>
      </div>
    </Bloco>
    <Bloco titulo="Passo 1: selecionar o material" nota="PassosKit (3 passos, o 4 marca todos concluídos), CartaoMaterialSelecionavel (verde marcado, cinza não marcado) e ResumoCompraKit na faixa cinza do rodapé">
      <div className={`${fundo} w-[570px] max-w-full bg-white`}>
        <PassosKit atual={1} /><PassosKit atual={2} /><PassosKit atual={4} />
        <CartaoMaterialSelecionavel dependente="Marco A." matricula="102914" turma="EI CPSI 2025/1 INT2 (SESI/SC - Brusque II)" titulo="Kit Educação Infantil 2026" descricao={descricao} subtotal="R$ 1.000,00" marcado={marcado} onChange={setMarcado} />
        <CartaoMaterialSelecionavel dependente="Matheus A." matricula="117025" turma="EI CPSI 2025/1 INT2 (SESI/SC - Brusque II)" titulo="Material Artes 2026/03 (individual)" descricao={descricao} subtotal="R$ 450,00" marcado={false} onChange={() => undefined} />
        <ResumoCompraKit linhas={linhas} total="R$ 1.000,00" />
        <ResumoCompraKit linhas={linhas} desconto="R$ 50,00" rotuloDesconto="Desconto à vista (5% sobre o total)" total="R$ 950,00" />
        <BarraRematricula plana rotuloEsquerda="Cancelar" onEsquerda={() => undefined} onProximo={() => undefined} progresso={0} rotuloProgresso="Progresso da compra" />
      </div>
    </Bloco>
    <Bloco titulo="Passo 2: forma de pagamento" nota="FormasPagamentoKit (Pix com radio; os de cartão expandem Meus cartões do SESI com radio e Novo cartão) e CampoParcelasKit (01 a 06) depois de escolher o cartão">
      <div className={`${fundo} w-[570px] max-w-full bg-white`}>
        <FormasPagamentoKit cartoes={cartoes.sesi} aberta={aberta} onAbrir={setAberta} forma={forma} cartaoId={cartaoId} parcelas={parcelas} onParcelas={setParcelas}
          onPix={() => { setForma('pix'); setCartaoId(undefined); setAberta(undefined) }} onCartao={(f, c) => { setForma(f); setCartaoId(c.id) }} onNovoCartao={() => undefined} />
        <CampoParcelasKit valor={parcelas} onChange={setParcelas} />
      </div>
    </Bloco>
    <Bloco titulo="Pix, pedido e cancelamento" nota="CobrancaPixKit (QR-Code e tempo para pagar), CabecalhoPedidoKit, CartaoPedidoKit, FormaPagamentoPedidoKit e PagamentoOutroKit (visualizar compra e conclusão), BarraRematricula esquerdaPerigo e DialogoCancelarCompraKit (lado a lado no desktop, empilhado no mobile)">
      <div className="flex flex-wrap items-start gap-4">
        <div className={`${fundo} w-[570px] max-w-full bg-white`}><CobrancaPixKit imagem={imagemQr} tempo="5:59:25" onCopiar={() => undefined} /></div>
        <div className={`${fundo} w-[570px] max-w-full bg-white`}>
          <CabecalhoPedidoKit pedido={1039} data="12/06/2026" situacao="pago" />
          <CartaoPedidoKit dependente="Matheus A." matricula="117025" turma="EM EMIN 2026/1 M1 (SESI/SC - Joinville Moinho)" titulo="Material 2026/03 (individual)" subtotal="R$ 450,00" />
          <FormaPagamentoPedidoKit valorParcelas="1x R$ 427,50" titular="Thays Medeiros" final="1234" status={{ texto: 'Pagamento aprovado', tom: 'positivo' }}>
            <ResumoCompraKit contorno linhas={[{ id: 's', texto: 'Subtotal', valor: 'R$ 450,00' }]} desconto="R$ 22,50" rotuloDesconto="Desconto à vista (5% sobre o total)" total="R$ 427,50" />
          </FormaPagamentoPedidoKit>
          <PagamentoOutroKit nome="André Luiz" cpf="123.456.789-00"><ResumoCompraKit contorno linhas={[{ id: 's', texto: 'Subtotal', valor: 'R$ 450,00' }]} total="R$ 450,00" /></PagamentoOutroKit>
          <BarraRematricula plana rotuloEsquerda="Cancelar compra" esquerdaPerigo onEsquerda={() => undefined} onProximo={() => undefined} progresso={1} proximoRotulo="Sair" rotuloProgresso="Progresso da compra" />
          <div className="flex gap-2"><Button variant="outline" onClick={() => setAviso('desktop')}>Cancelar compra (desktop)</Button><Button variant="outline" onClick={() => setAviso('mobile')}>Cancelar compra (mobile)</Button></div>
        </div>
      </div>
    </Bloco>
    <Bloco titulo="Notificação: pagamento não aprovado" nota="PushNotificacaoKit (tela bloqueada, sem valores) e a mesma notificação em Notificações > Pendências do Responsável, que abre o Visualizar compra com o aviso, Tentar outra forma de pagamento e Cancelar compra">
      <div className={`${fundo} w-[420px] max-w-full`}><PushNotificacaoKit titulo="Pagamento não aprovado" texto="Não conseguimos aprovar o pedido 1041. Toque para revisar." /></div>
    </Bloco>
    <DialogoCancelarCompraKit aberto={!!aviso} onFechar={() => setAviso(undefined)} onConfirmar={() => setAviso(undefined)} valor="R$ 427,50" forma="cartão de crédito final 1234" empilhado={aviso === 'mobile'} />
  </div>
}
