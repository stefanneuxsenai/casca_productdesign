import { useNavigate } from 'react-router-dom'
import { TelaCentral } from '../componentes/tela-central'
import { ListaTransmissao } from '../componentes/transmissoes'
import { operadorAtual } from '../dados/mensagens'
import { rotasCentral } from '../rotas'

// Lista de transmissão do Operador (app real: operador/lista_transmissao/lista_transmissao_screen.dart, rota /lista-transmissao), aberta pelo
// botão "Lista de transmissão" da barra lateral dos atendimentos (no protótipo o botão aparece sempre; no app depende de permissão).
export default function TransmissoesOperador() {
  const navigate = useNavigate()
  return <TelaCentral ativo="atendimentos" subperfil="operador" className="overflow-y-auto [scrollbar-width:none]">
    <ListaTransmissao autor={operadorAtual.nome} podeAdicionar onVoltar={() => navigate(rotasCentral.operadorAtendimentos)} />
  </TelaCentral>
}
