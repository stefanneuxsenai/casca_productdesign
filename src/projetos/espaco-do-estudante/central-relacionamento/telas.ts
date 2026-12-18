// Telas da Central de Relacionamento (só Desktop). Registradas no Espaço do Estudante por ../telas.ts.
import { Headset, LayoutGrid } from '@/components/icons'
import type { Screen } from '../../tipos'
import AcompanhamentoGestor from './gestor/acompanhamento'
import AtendimentosOperador from './operador/atendimentos'
import MensagensOperadorGestor from './gestor/mensagens-operador'
import TicketGestor from './gestor/ticket'
import { perfisCentral, rotasCentral } from './rotas'

export const telasCentralRelacionamento: Screen[] = [
  { path: rotasCentral.operadorAtendimentos, title: 'Central: atendimentos (Operador)', group: 'Telas', icon: Headset, component: AtendimentosOperador, profiles: [perfisCentral.operador] },
  { path: rotasCentral.gestorAcompanhamento, title: 'Central: acompanhamento (Gestor)', group: 'Telas', icon: LayoutGrid, component: AcompanhamentoGestor, profiles: [perfisCentral.gestor] },
  { path: rotasCentral.gestorTicket, title: 'Central: ticket (Gestor)', group: 'Telas', icon: LayoutGrid, component: TicketGestor, profiles: [perfisCentral.gestor], hidden: true },
  { path: rotasCentral.gestorMensagensOperador, title: 'Central: mensagens do operador (Gestor)', group: 'Telas', icon: LayoutGrid, component: MensagensOperadorGestor, profiles: [perfisCentral.gestor], hidden: true },
]
