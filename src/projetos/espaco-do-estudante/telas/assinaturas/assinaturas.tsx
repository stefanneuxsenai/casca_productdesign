import { useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { AbasPilula } from '../../design-system/componentes/abas'
import { BarraDocumento, CabecalhoDocumento, CartaoDocumentoAssinatura, DialogoAssinar, DialogoBaixar, DialogoSucesso, PaginasDocumento, VazioAssinatura } from '../../design-system/componentes/assinaturas'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { assinarDocumento, documentosAssinados, useDocumentosAssinatura } from './dados'
import { FaixaContexto } from '../faixa-contexto'

// Assinatura de documentos (Figma ↳ Estudante › Assinatura de documentos, nó 96862:13312): lista com as abas
// Aguardando (13313 / vazio 13334) e Assinado (13345 / vazio 13323) e o Visualizar documento (13352). Voltar sai pela
// direita para a Home; o termo em Aguardando entra pela direita no visualizador. Endereço: ?aba=aguardando|assinado.
// Estados de preview: "assinado" (depois de assinar, como o Figma) e "vazio" (sem documentos).
const abas = ['aguardando', 'assinado'] as const
type Aba = (typeof abas)[number]
export default function AssinaturaDocumentos() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const status = useScreenStatus()
  const guardados = useDocumentosAssinatura()
  const documentos = status === 'vazio' ? [] : status === 'assinado' ? documentosAssinados : guardados
  const [aba, setAba] = useState<Aba>((abas as readonly string[]).includes(params.get('aba') ?? '') ? params.get('aba') as Aba : 'aguardando')
  const lista = documentos.filter((d) => (aba === 'assinado' ? !!d.assinadoEm : !d.assinadoEm))
  // Confirmação "Documento assinado!" ao voltar do Assinar (não existe no Figma; pedido da usuária).
  const local = useLocation()
  const [confirmacao, setConfirmacao] = useState(!!(local.state as { assinado?: boolean } | null)?.assinado)
  const fecharConfirmacao = () => { setConfirmacao(false); navigate(`${local.pathname}${local.search}`, { replace: true, state: null }) }
  return <>
    {!modoMobile && <PageHeader title="Assinatura de documentos" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo="Assinatura de documentos" cor="branca" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      <FaixaContexto />
      <div className="bg-white px-4 py-2">
        <AbasPilula rotulo="Situação dos documentos" valor={aba} onChange={(id) => setAba(id as Aba)} abas={[{ id: 'aguardando', rotulo: 'Aguardando' }, { id: 'assinado', rotulo: 'Assinado' }]} />
      </div>
      {lista.length
        ? <div className="flex flex-col gap-6 p-4">{lista.map((d) => <CartaoDocumentoAssinatura key={d.id} documento={d}
            onClick={d.assinadoEm ? undefined : () => navegar(`${rotasEstudante.assinaturasDocumento}?doc=${d.id}`, 'entrar')} />)}</div>
        : <VazioAssinatura />}
    </TelaMobile>
    <DialogoSucesso aberto={confirmacao} onFechar={fecharConfirmacao} titulo="Documento assinado!" />
  </>
}

/** Visualizar documento (13352): título e fechar no topo, páginas roláveis e as barras de páginas e de ações embaixo.
 *  Fechar volta à lista (sai pela direita). Assinar abre a confirmação (13357); baixar mostra Baixando documento
 *  (13370) e Arquivo baixado! (13374) e salva a página do termo; Enviar via e-mail fica sem ação (decisões do plano). */
export function AssinaturaDocumento() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const documentos = useDocumentosAssinatura()
  const doc = documentos.find((d) => d.id === params.get('doc')) ?? documentos[0]
  const [confirmar, setConfirmar] = useState(false)
  const [baixando, setBaixando] = useState(false)
  const fechar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(rotasEstudante.assinaturas, 'sair'))
  // Figma: Assinar no diálogo leva à lista na aba Aguardando (agora vazia), entrando pela direita.
  const assinar = () => { setConfirmar(false); assinarDocumento(doc.id); navegar(`${rotasEstudante.assinaturas}?aba=aguardando`, 'entrar', { replace: true, state: { assinado: true } }) }
  const salvar = () => { const a = document.createElement('a'); a.href = doc.paginas[0]; a.download = `${doc.titulo} ${doc.ano}.png`; document.body.appendChild(a); a.click(); a.remove() }
  return <>
    {!modoMobile && <PageHeader title={`Assinatura de documentos · ${doc.titulo} ${doc.ano}`} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]"
      rodape={<BarraDocumento onBaixar={() => setBaixando(true)} onAssinar={doc.assinadoEm ? undefined : () => setConfirmar(true)} />}>
      <CabecalhoDocumento titulo={doc.tituloVisualizador} onFechar={fechar} />
      <PaginasDocumento paginas={doc.paginas} titulo={`${doc.titulo} ${doc.ano}`} />
    </TelaMobile>
    <DialogoAssinar aberto={confirmar} onFechar={() => setConfirmar(false)} onAssinar={assinar} />
    <DialogoBaixar aberto={baixando} onFechar={() => setBaixando(false)} onConcluir={salvar} />
  </>
}
