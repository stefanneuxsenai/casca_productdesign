import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfile } from '@/journey/profile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { BotaoVoltarInicio, ModalErroDesktop, TelaErroDesktop } from '../../design-system/componentes/erros-desktop'
import { NavTopoEE } from '../../design-system/componentes/nav-desktop'
import avatarEstudante from '../../design-system/ilustracoes/img/avatar-talya.png'
import avatarThays from '../../design-system/ilustracoes/img/responsavel/avatar-thays.png'
import { soDesktop } from '../acesso/comum'
import { MenuMaisOpcoes } from '../home-extras'
import { itensTopoEstudante, itensTopoResponsavel } from '../itens-topo-desktop'
import { rotasEstudante } from '../rotas-estudante'
// Telas de erro no desktop (Figma ↳ Estudante, "Desktop" 96800:303510; app real: error_screens): Erro 404 / Erro de busca (rota /404), Erro Geral (/erro,
// com o modal "Ooops Algo deu errado..." em ?status=modal) e Sistema em Manutenção / Sistema fora do Ar (/manutencao). 404 e erro geral mostram a barra do topo
// do perfil; manutenção e fora do ar não. Onde o Figma e o app divergem vale o Figma (por exemplo, a manutenção é uma página, sem o fundo escurecido do app).
// "Voltar ao início" leva à Home. As telas só abrem pela rota ou pelo seletor de estados, não substituem a rota desconhecida da casca.
// Estados de preview: 404 (padrao, busca), erro (padrao, modal), manutenção (manutencao, fora-do-ar).
function BarraTopo({ ativo }: { ativo?: string }) {
  const navigate = useNavigate()
  const responsavel = useProfile() === 'Responsável'
  const [menu, setMenu] = useState(false)
  const ir = (id: string) => {
    if (id === 'mais') return setMenu(true)
    const rota = (rotasEstudante as Record<string, string>)[id]
    if (rota) navigate(rota)
  }
  return <>
    <NavTopoEE itens={responsavel ? itensTopoResponsavel : itensTopoEstudante} ativo={ativo ?? ''} onSelect={ir} onLogo={() => navigate(rotasEstudante.inicio)} usuario={{ src: responsavel ? avatarThays : avatarEstudante, onClick: () => navigate(rotasEstudante.perfil) }} />
    <MenuMaisOpcoes key={menu ? 'aberto' : 'fechado'} aberto={menu} onFechar={() => setMenu(false)} responsavel={responsavel} />
  </>
}
function useIrParaInicio() { const navigate = useNavigate(); return () => navigate(rotasEstudante.inicio) }
function Erro404() {
  const status = useScreenStatus()
  const inicio = useIrParaInicio()
  const busca = status === 'busca'
  return <TelaErroDesktop barra={<BarraTopo />} ilustracao={busca ? 'erro-busca' : 'erro-404'} titulo={busca ? 'Opa! Não encontramos essa página!' : 'Ops, algo saiu do lugar! Pagina não encontrada!'}
    texto="Tente voltar para o início para recomeçar" acao={<BotaoVoltarInicio onClick={inicio} />} />
}
function ErroGeral() {
  const status = useScreenStatus()
  const inicio = useIrParaInicio()
  const [modal, setModal] = useState(status === 'modal')
  useEffect(() => { setModal(status === 'modal') }, [status])
  return <TelaErroDesktop barra={<BarraTopo />} ilustracao="erro-geral" titulo="Algo deu errado... e não foi sua culpa!" texto="Parece que alguma coisa saiu do controle. Que tal voltar para o início?" acao={<BotaoVoltarInicio onClick={inicio} />}>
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
