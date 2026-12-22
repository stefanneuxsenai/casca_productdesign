// Telas da Central de Relacionamento (só Desktop). Registradas no Espaço do Estudante por ../telas.ts.
import { Headset, LayoutGrid } from '@/components/icons'
import type { Screen } from '../../tipos'
import AcompanhamentoGestor from './gestor/acompanhamento'
import DashboardGestor from './gestor/dashboard'
import AtendimentosOperador from './operador/atendimentos'
import MensagensOperadorGestor from './gestor/mensagens-operador'
import TicketGestor from './gestor/ticket'
import TransmissoesGestor from './gestor/transmissoes'
import TransmissoesOperador from './operador/transmissoes'
import { perfisCentral, rotasCentral } from './rotas'

export const telasCentralRelacionamento: Screen[] = [
  { path: rotasCentral.operadorAtendimentos, title: 'Central: atendimentos (Operador)', group: 'Telas', icon: Headset, component: AtendimentosOperador, profiles: [perfisCentral.operador] },
  { path: rotasCentral.operadorTransmissoes, title: 'Central: lista de transmissão (Operador)', group: 'Telas', icon: Headset, component: TransmissoesOperador, profiles: [perfisCentral.operador], hidden: true },
  { path: rotasCentral.gestorAcompanhamento, title: 'Central: acompanhamento (Gestor)', group: 'Telas', icon: LayoutGrid, component: AcompanhamentoGestor, profiles: [perfisCentral.gestor] },
  { path: rotasCentral.gestorDashboard, title: 'Central: dashboard (Gestor)', group: 'Telas', icon: LayoutGrid, component: DashboardGestor, profiles: [perfisCentral.gestor] },
  { path: rotasCentral.gestorTicket, title: 'Central: atendimento (Gestor)', group: 'Telas', icon: LayoutGrid, component: TicketGestor, profiles: [perfisCentral.gestor], hidden: true },
  { path: rotasCentral.gestorMensagensOperador, title: 'Central: mensagens do operador (Gestor)', group: 'Telas', icon: LayoutGrid, component: MensagensOperadorGestor, profiles: [perfisCentral.gestor], hidden: true },
  { path: rotasCentral.gestorTransmissoes, title: 'Central: lista de transmissão do operador (Gestor)', group: 'Telas', icon: LayoutGrid, component: TransmissoesGestor, profiles: [perfisCentral.gestor], hidden: true },
]
