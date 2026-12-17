import { useState } from 'react'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { useNavigate } from 'react-router-dom'
import { BarraDocumento, CabecalhoDocumento, DialogoBaixar, DialogoSucesso, PaginasDocumento } from '../../design-system/componentes/assinaturas'
import { CartaoEmpresaTransporte, DialogoCompartilhar, DialogoRemoverCompartilhamento, FolhaHistoricoAceite } from '../../design-system/componentes/carteira-transporte'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { VisualizadorArquivo } from '../../design-system/componentes/documentos'
import { CabecalhoTela } from '../../design-system/componentes/pendencias'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import iconeCarteira from '../../design-system/ilustracoes/img/carteira-transporte/carteira.svg'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { curso, dadosCompartilhados, definirCompartilhamento, empresa, estadoCompartilhado, paginasTermo, useCarteiraTransporte } from './dados'
import { FaixaContexto } from '../faixa-contexto'
import { EtapaGaveta } from '../etapa-gaveta'
import { PaginaDesktop } from '../pagina-desktop'

// Carteira de transporte público (Figma ↳ Estudante › Carteira de transporte púbico, nó 96862:13378): não compartilhado
// (13379) e compartilhado (13388). Voltar sai pela direita para a Home. Compartilhado: termo → visualizador em tela cheia
// com "Enviar por e-mail" (13407, sem ação), histórico → folha "Histórico de aceite" (13409, sobe de baixo).
// Estados de preview: "compartilhado" e "vazio" (sem empresas; não existe no Figma).
export default function CarteiraTransporte() {
  const navegar = useNavegarComTransicao()
  const status = useScreenStatus()
  const guardado = useCarteiraTransporte()
  const atual = status === 'compartilhado' ? estadoCompartilhado : guardado
  const [historico, setHistorico] = useState(false)
  const [termo, setTermo] = useState(false)
  const [remover, setRemover] = useState(false)
  const [removido, setRemovido] = useState(false)
  const desktop = !modoMobile
  const conteudo = status === 'vazio'
    ? <div className="flex flex-col items-center gap-4 p-8"><Ilustracao nome={desktop ? 'vazio-certificado' : 'vazio-carteira'} tamanho={106} /><p className="text-center text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">{desktop ? 'Nenhum dado de transporte encontrado.' : 'Nenhuma empresa de transporte disponível'}</p></div>
    : <section className={desktop ? 'flex flex-col gap-3' : 'flex flex-col gap-3 px-4'}>
        <h2 className="text-sm leading-5 !font-bold tracking-[0.1px] !text-[#15161F]">{curso}</h2>
        <CartaoEmpresaTransporte desktop={desktop} empresa={{ nome: empresa, compartilhado: atual.compartilhado }}
          onCompartilhar={() => navegar(rotasEstudante.carteiraTermo, 'entrar')}
          onRemover={() => setRemover(true)} onTermo={() => setTermo(true)} onHistorico={() => setHistorico(true)} />
      </section>
  const sobreposicoes = <>
    <DialogoRemoverCompartilhamento aberto={remover} onFechar={() => setRemover(false)} empresa={empresa}
      onRemover={() => { setRemover(false); definirCompartilhamento(false); setRemovido(true) }} />
    <DialogoSucesso aberto={removido} onFechar={() => setRemovido(false)} titulo="Compartilhamento removido" />
    <FolhaHistoricoAceite aberto={historico} onFechar={() => setHistorico(false)} registros={atual.historico} />
    <VisualizadorArquivo arquivo={termo ? { titulo: 'Termo de aceite', imagem: paginasTermo[0], nomeDownload: 'Termo de aceite.png' } : undefined} onFechar={() => setTermo(false)}
      ajuste="contain" acao={{ rotulo: 'Enviar por e-mail' }} />
  </>
  // Desktop (app: public_transport_card_screen em 692): sem o ícone grande, introdução à esquerda; histórico em diálogo; o termo
  // abre na gaveta de 600 sobre esta página (CarteiraTermo)
  if (desktop) return <PaginaDesktop ativo="carteira" titulo="Carteira de transporte público" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')}>
    {status !== 'vazio' && <p className="-mt-2 text-sm leading-5 tracking-[0.25px] text-[#444655]">Disponibilize suas informações com a empresa de transporte listada para ter acesso a carteira de transporte público</p>}
    <FaixaContexto />
    {conteudo}
    {sobreposicoes}
  </PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo="" cor="clara" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      <FaixaContexto />
      <div className="flex flex-col gap-4 pb-6">
        <CabecalhoTela icone={iconeCarteira} titulo="Carteira de transporte público" descricao="Disponibilize suas informações com a empresa de transporte listada para ter acesso a carteira de transporte público" />
        {conteudo}
      </div>
    </TelaMobile>
    {sobreposicoes}
  </>
}

/** Visualizar documento (13397): o termo de aceite no visualizador da Assinatura de documentos. Assinar abre a
 *  confirmação com os dados compartilhados (13430); "Assinar eletronicamente" troca para "Termo assinado com sucesso!"
 *  (13437) e o OK volta à carteira já compartilhada (13388). Fechar volta à carteira; baixar repete o
 *  "Baixando documento → Arquivo baixado!"; Enviar via e-mail fica sem ação (decisões do plano). */
export function CarteiraTermo() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [confirmar, setConfirmar] = useState(false)
  const [sucesso, setSucesso] = useState(false)
  const [baixando, setBaixando] = useState(false)
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(rotasEstudante.carteira, 'sair', { replace: true }))
  const salvar = () => { const a = document.createElement('a'); a.href = paginasTermo[0]; a.download = 'Termo de aceite.png'; document.body.appendChild(a); a.click(); a.remove() }
  // Desktop (app: public_transport_card_screen com !isSm): a carteira ao fundo e o termo numa gaveta de 600; assinar fecha a
  // gaveta e mostra "Termo assinado com sucesso!" sobre a carteira
  const fecharDesktop = () => navigate(rotasEstudante.carteira, { replace: true })
  const dialogos = <>
    <DialogoCompartilhar aberto={confirmar} onFechar={() => setConfirmar(false)} empresa={empresa} dados={dadosCompartilhados}
      onAssinar={() => { setConfirmar(false); definirCompartilhamento(true); setSucesso(true) }} />
    <DialogoSucesso aberto={sucesso} botaoOk titulo="Termo assinado com sucesso!" onFechar={() => { setSucesso(false); if (modoMobile) voltar(); else fecharDesktop() }} />
    <DialogoBaixar aberto={baixando} onFechar={() => setBaixando(false)} onConcluir={salvar} />
  </>
  return <EtapaGaveta fundo={<CarteiraTransporte />} voltarPara={rotasEstudante.carteira} titulo="Termo de aceite" largura={600} semFechar conteudoClassName="bg-[#F2F4F6]"
    rodape={<BarraDocumento onBaixar={() => setBaixando(true)} onAssinar={() => setConfirmar(true)} />}>
    <CabecalhoDocumento titulo="Termo de aceite" onFechar={modoMobile ? voltar : fecharDesktop} />
    <PaginasDocumento paginas={paginasTermo} titulo="Termo de aceite" />
    {dialogos}
  </EtapaGaveta>
}
