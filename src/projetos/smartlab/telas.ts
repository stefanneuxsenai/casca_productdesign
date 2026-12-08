// Telas do SMARTLAB (rota + menu). As páginas ficam em ./telas/. Estudante e Docente: reconstrução da homologação.
import { BarChart3, BookOpen, LayoutDashboard, LogIn, MonitorCog, UserRound, UserRoundCheck, Wrench } from './icones'
import type { Screen } from '../tipos'
import PraticasTecnicas, { praticasPath } from './telas/estudante/praticas'
import PraticaDetalhe, { praticaPath } from './telas/estudante/pratica'
import SelecaoPerfil, { selecaoPerfilPath } from './telas/entrada/selecao-perfil'
import Login, { loginPath } from './telas/entrada/login'
import PainelDocente, { painelPath } from './telas/docente/painel'
import Supervisao, { supervisaoPath } from './telas/docente/supervisao'
import { DesempenhoAluno, DesempenhoTurma, desempenhoAlunoPath, desempenhoTurmaPath } from './telas/docente/desempenho'
export const telasSmartlab: Screen[] = [
  { path: praticasPath, title: 'Prática Técnica', group: 'Telas', telaCheia: true, profiles: ['Estudante'], component: PraticasTecnicas, icon: BookOpen },
  { path: praticaPath, title: 'Prática', group: 'Telas', telaCheia: true, profiles: ['Estudante'], hidden: true, component: PraticaDetalhe, icon: Wrench },
  { path: painelPath, title: 'Painel do Docente', group: 'Telas', telaCheia: true, profiles: ['Docente'], component: PainelDocente, icon: LayoutDashboard },
  { path: supervisaoPath, title: 'Supervisão do laboratório', group: 'Telas', telaCheia: true, profiles: ['Docente'], hidden: true, component: Supervisao, icon: MonitorCog },
  { path: desempenhoTurmaPath, title: 'Desempenho da turma', group: 'Telas', telaCheia: true, profiles: ['Docente'], hidden: true, component: DesempenhoTurma, icon: BarChart3 },
  { path: desempenhoAlunoPath, title: 'Desempenho do estudante', group: 'Telas', telaCheia: true, profiles: ['Docente'], hidden: true, component: DesempenhoAluno, icon: UserRound },
  // Entrada: login sem autenticação real e seleção de perfil, comum aos dois perfis.
  { path: loginPath, title: 'Login', group: 'Telas', telaCheia: true, profiles: ['Estudante', 'Docente'], component: Login, icon: LogIn },
  { path: selecaoPerfilPath, title: 'Seleção de perfil', group: 'Telas', telaCheia: true, profiles: ['Estudante', 'Docente'], component: SelecaoPerfil, icon: UserRoundCheck },
]
