import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { TelaCentral } from '../componentes/tela-central'
import { ListaTransmissao } from '../componentes/transmissoes'
import { useEstadoGestor } from '../dados/estado-gestor'
import { rotasCentral } from '../rotas'

// Lista de transmissão de um operador, vista pelo Gestor (app real: coordenador/lista_transmissao/lista_transmissao_coordenador_screen.dart,
// sub-rota das mensagens do operador): sem "Adicionar transmissão", com o perfil do operador; o voltar retorna para as mensagens dele.
export default function TransmissoesGestor() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { operadores } = useEstadoGestor()
  const operador = operadores.find((o) => o.id === params.get('operador'))
  if (!operador) return <Navigate to={rotasCentral.gestorAcompanhamento} replace />
  return <TelaCentral ativo="acompanhamento" subperfil="gestor" className="overflow-y-auto [scrollbar-width:none]">
    <ListaTransmissao autor={operador.nome} perfil={{ nome: operador.nome, setores: operador.setores.map((s) => s.setor) }}
      onVoltar={() => navigate(`${rotasCentral.gestorMensagensOperador}?id=${operador.id}`)} />
  </TelaCentral>
}
