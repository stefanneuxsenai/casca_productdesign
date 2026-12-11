import { toast } from 'sonner'
import { BotaoAcesso, CartaoAcesso, TelaAcessoDesktop } from '../../design-system/componentes/acesso-desktop'
import qrCode from '../../design-system/ilustracoes/img/financeiro/qr-code.png'
import { soDesktop } from './comum'
// Pagamento por QR Code no desktop (Figma ↳ Recuperar conta, quadro "QRCODE" 96977:139602; app real: tela_qrcode.dart, aberta pelo link do boleto):
// mesma página de duas colunas, "QR Code" azul, "Aproxime a câmera do seu celular", QR, "Valor: R$ 250,00", datas de criação e expiração, o código Pix
// em texto pequeno e "Copiar Código PIX". Dados fictícios (o mesmo QR do diálogo de Financeiro).
const pix = '00020126580014br.gov.bcb.pix0136a1b2c3d4-0000-4000-8000-000000000000520400005303986540625.005802BR5913ESPACO ESTUDANTE6009SAO PAULO62070503***6304ABCD'
function QrCodePagamento() {
  const copiar = async () => {
    try { await navigator.clipboard.writeText(pix) } catch { /* sem permissão de área de transferência */ }
    toast.success('Código PIX copiado')
  }
  return <TelaAcessoDesktop>
    <CartaoAcesso>
      <div className="flex flex-col items-center gap-4 text-center">
        <div><h1 className="text-base leading-6 !font-bold !text-[var(--edu-p-600)]">QR Code</h1><p className="text-xs leading-4">Aproxime a câmera do seu celular</p></div>
        <img src={qrCode} alt="QR Code do pagamento Pix" className="size-[200px] rounded-lg bg-white shadow-[0_2px_8px_rgba(21,22,31,0.16)]" />
        <div className="flex flex-col gap-1 text-xs leading-4"><p className="font-bold text-[var(--edu-p-600)]">Valor: R$ 250,00</p><p>Criado em: 16/07/2025 às 10h28</p><p>Expira em: 16/07/2025 às 10h29</p></div>
        <p className="text-[10px] leading-3 break-all text-[#444655]">Código Pix: {pix}</p>
      </div>
      <BotaoAcesso onClick={copiar}>Copiar Código PIX</BotaoAcesso>
    </CartaoAcesso>
  </TelaAcessoDesktop>
}
export default soDesktop(QrCodePagamento, 'QR Code')
