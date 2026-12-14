import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { BotaoVoltarInicio, ModalErroDesktop, TelaErroDesktop } from '../../design-system/componentes/erros-desktop'
import { soDesktop } from '../acesso/comum'
import { BarraTopoDesktop } from '../pagina-desktop'
import { rotasEstudante } from '../rotas-estudante'
// Telas de erro no desktop (Figma ↳ Estudante, "Desktop" 96800:303510; app real: error_screens): Erro 404 / Erro de busca (rota /404), Erro Geral (/erro,
// com o modal "Ooops Algo deu errado..." em ?status=modal) e Sistema em Manutenção / Sistema fora do Ar (/manutencao). 404 e erro geral mostram a barra do topo
// do perfil; manutenção e fora do ar não. Onde o Figma e o app divergem vale o Figma (por exemplo, a manutenção é uma página, sem o fundo escurecido do app).
// "Voltar ao início" leva à Home. As telas só abrem pela rota ou pelo seletor de estados, não substituem a rota desconhecida da casca.
// Estados de preview: 404 (padrao, busca), erro (padrao, modal), manutenção (manutencao, fora-do-ar).

function useIrParaInicio() { const navigate = useNavigate(); return () => navigate(rotasEstudante.inicio) }
function Erro404() {
  const status = useScreenStatus()
  const inicio = useIrParaInicio()
  const busca = status === 'busca'
  return <TelaErroDesktop barra={<BarraTopoDesktop ativo="" />} ilustracao={busca ? 'erro-busca' : 'erro-404'} titulo={busca ? 'Opa! Não encontramos essa página!' : 'Ops, algo saiu do lugar! Pagina não encontrada!'}
    texto="Tente voltar para o início para recomeçar" acao={<BotaoVoltarInicio onClick={inicio} />} />
}
function ErroGeral() {
  const status = useScreenStatus()
  const inicio = useIrParaInicio()
  const [modal, setModal] = useState(status === 'modal')
  useEffect(() => { setModal(status === 'modal') }, [status])
  return <TelaErroDesktop barra={<BarraTopoDesktop ativo="" />} ilustracao="erro-geral" titulo="Algo deu errado... e não foi sua culpa!" texto="Parece que alguma coisa saiu do controle. Que tal voltar para o início?" acao={<BotaoVoltarInicio onClick={inicio} />}>
    <ModalErroDesktop aberto={modal} onFechar={() => setModal(false)} onVoltarInicio={inicio} onTentar={() => setModal(false)} />
  </TelaErroDesktop>
}
function Manutencao() {
  const status = useScreenStatus()
  const foraDoAr = status === 'fora-do-ar'
  return foraDoAr
    ? <TelaErroDesktop ilustracao="erro-fora-do-ar" titulo="Ops, parece que estamos fora do ar" texto="Tente novamente em alguns minutos, logo voltamos à ativa!" />
    : <TelaErroDesktop ilustracao="erro-manutencao" titulo="Opa! Estamos trabalhando para melhorar sua experiência!" texto="O sistema está temporariamente indisponível enquanto realizamos atualizações importantes." />
}
export const TelaErro404 = soDesktop(Erro404, 'Erro 404')
export const TelaErroGeral = soDesktop(ErroGeral, 'Erro geral')
export const TelaManutencao = soDesktop(Manutencao, 'Sistema em manutenção')
