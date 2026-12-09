import { useState } from 'react'
import { Bloco } from '@/pages/vitrine-ui'
import { Button } from '@/components/ui/button'
import imagemQr from '../ilustracoes/img/financeiro/qr-code.png'
import { AvisoInfo, CaixaSelecao, CartaoCobranca, CartaoContrato, CartaoFormaPagamento, DialogoAviso, ResumoValores, DialogoExcluirCartao, DialogoPagarComCartao, CartaoComunicado, DialogoQrCode, FolhaCartaoVinculado, FolhaNovoCartao, GrupoCartoes, LinhaCartao, ResumoCobrancas, type CartaoSalvo, type Cobranca } from './financeiro'
import { Marca } from '../marca/marca'
// Seção da vitrine: componentes do Financeiro (registrada em src/projetos/vitrines.ts).
const exemplo: Cobranca = { id: 'v1', situacao: 'Aguardando', parcela: '2/5', linha: '894946189498465156489166548964631668', vencimento: '30/10/2024', valor: 'R$ 333,00', via: 'Cartão de Credito', curso: 'Técnico em Desenvolvimento de Sistemas - T TDES 2024/1 M1 - Presencial - Luis Fernando Schwartz', acoes: ['cartao', 'qrcode', 'boleto'] }
export function VitrineFinanceiro() {
  const [marcado, setMarcado] = useState(false)
  const [sel, setSel] = useState(false)
  const [qr, setQr] = useState(false)
  const [cartao, setCartao] = useState(false)
  const [novo, setNovo] = useState(false)
  const [aviso, setAviso] = useState(false)
  const [pagar, setPagar] = useState(false)
  const [excluir, setExcluir] = useState<CartaoSalvo | undefined>()
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CartaoCobranca (Card_Payment_Finance)" nota="seleção, situação, parcela, linha digitável com copiar, (i) com a dica do curso, vencimento, valor, forma de pagamento e ações">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoCobranca cobranca={exemplo} selecionada={sel} onSelecionar={setSel} />
        <CartaoCobranca cobranca={{ ...exemplo, id: 'v2', situacao: 'A vencer', parcela: '5/5', prazo: 'Em 10 dias', via: 'Pix', acoes: ['qrcode', 'boleto'], desconto: 'R$ 20,00' }} selecionada={false} onSelecionar={() => undefined} />
        <CartaoCobranca cobranca={{ ...exemplo, id: 'v3', situacao: 'Vencida', parcela: '3/5', prazo: 'Há 8 dias', acoes: ['pagar', 'cartao', 'boleto'], alteracaoPendente: true }} selecionada={false} onSelecionar={() => undefined} />
      </div>
    </Bloco>
    <Bloco titulo="ResumoCobrancas, AvisoInfo e CaixaSelecao" nota="Resumo (barra Pagos/A vencer/Aguardando/Vencido; some a situação sem cobrança), Alert_Action informativo e Checkboxes (desmarcada, marcada, parcial)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <ResumoCobrancas pagos={10} vencidos={3} aVencer={1} aguardando={1} />
        <AvisoInfo titulo="Alterações na forma de pagamento apenas na versão web." texto="Acesse pelo navegador para continuar." />
        <div className="flex gap-6 px-2"><CaixaSelecao marcado={marcado} onChange={setMarcado} rotulo="Exemplo" /><CaixaSelecao marcado onChange={() => undefined} rotulo="Marcada" /><CaixaSelecao marcado={false} parcial onChange={() => undefined} rotulo="Parcial" /></div>
      </div>
    </Bloco>
    <Bloco titulo="DialogoQrCode, FolhaCartaoVinculado e LinhaCartao" nota="Modal - pagar com qr code (45015) e Modal sheet - Cartão vinculado (45106)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <div className="rounded-xl bg-white p-4"><LinhaCartao cartao={{ apelido: 'Cartão pessoal', final: '123' }} /></div>
        <div className="flex gap-2"><Button variant="outline" onClick={() => setQr(true)}>QR-code</Button><Button variant="outline" onClick={() => setCartao(true)}>Cartão vinculado</Button><Button variant="outline" onClick={() => setPagar(true)}>Pagar agora</Button></div>
      </div>
      <DialogoQrCode aberto={qr} onFechar={() => setQr(false)} imagem={imagemQr} codigo="894946189498465156489166548964631668" />
      <DialogoPagarComCartao aberto={pagar} onFechar={() => setPagar(false)} cartoes={[{ id: 'a', apelido: 'Cartão pessoal', final: '1234' }, { id: 'b', apelido: 'Cartão da empresa', final: '5678' }]} valor="R$ 333,00" onPagar={() => setPagar(false)} />
      <FolhaCartaoVinculado aberto={cartao} onFechar={() => setCartao(false)} vencimento="30/10/2024" parcela="R$ 333,00" cartao={{ apelido: 'Cartão pessoal', final: '123' }} />
    </Bloco>
    <Bloco titulo="GrupoCartoes, FolhaNovoCartao e DialogoExcluirCartao" nota="List_Card_SENAI_SESI (44863), ModalSheet - Credit_Card (44992, Escanear simula a leitura) e Modal - excluir cartão (44995; no app é Inativar)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <GrupoCartoes instituicao="SENAI" logo={<Marca nome="senai" altura={22} />} cartoes={[{ id: 'a', apelido: 'Cartão pessoal', final: '1234' }, { id: 'b', apelido: 'Cartão da empresa', final: '5678' }]} onExcluir={setExcluir} onNovo={() => setNovo(true)} />
      </div>
      <FolhaNovoCartao aberto={novo} onFechar={() => setNovo(false)} onSalvar={() => setNovo(false)} />
      <DialogoExcluirCartao cartao={excluir} onFechar={() => setExcluir(undefined)} onExcluir={() => setExcluir(undefined)} />
    </Bloco>
    <Bloco titulo="Contratos: CartaoComunicado, CartaoContrato, CartaoFormaPagamento, ResumoValores e DialogoAviso" nota="Contratos vigentes (44893) e Detalhes de contratos (44929)">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <CartaoComunicado dataEnvio="12/09/2024" enviadoPara="exemplo.conta@gmail.com" />
        <CartaoContrato instituicao="SENAI" turma="Ensino Médio - EM EM 2023/1 M6" matricula="1809590" onClick={() => undefined} />
        <div className="space-y-3 rounded-xl bg-white p-4"><CartaoFormaPagamento cartao={{ apelido: 'Cartão pessoal', final: '1234' }} /><ResumoValores porcentagem="-50%" total="R$ 594,00" pagar="R$ 297,00" /></div>
        <Button variant="outline" onClick={() => setAviso(true)}>Diálogo de aviso</Button>
      </div>
      <DialogoAviso aberto={aviso} onFechar={() => setAviso(false)} titulo="Alterações na forma de pagamento apenas na versão web." texto="Acesse pelo navegador para continuar." />
    </Bloco>
  </div>
}
