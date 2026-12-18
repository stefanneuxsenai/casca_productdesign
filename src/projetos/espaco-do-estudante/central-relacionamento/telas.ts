// Telas da Central de Relacionamento (só Desktop). Registradas no Espaço do Estudante por ../telas.ts.
import { Headset, LayoutGrid } from '@/components/icons'
import type { Screen } from '../../tipos'
import AcompanhamentoGestor from './gestor/acompanhamento'
import AtendimentosOperador from './operador/atendimentos'
import { perfisCentral, rotasCentral } from './rotas'

export const telasCentralRelacionamento: Screen[] = [
  { path: rotasCentral.operadorAtendimentos, title: 'Central: atendimentos (Operador)', group: 'Telas', icon: Headset, component: AtendimentosOperador, profiles: [perfisCentral.operador] },
  { path: rotasCentral.gestorAcompanhamento, title: 'Central: acompanhamento (Gestor)', group: 'Telas', icon: LayoutGrid, component: AcompanhamentoGestor, profiles: [perfisCentral.gestor] },
]
