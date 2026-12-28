import { useNavigate } from 'react-router-dom'
import { BarraNavegacao, type ItemNavegacao } from '../design-system/componentes/navegacao-app'
import { IconeEduca } from '../design-system/icones/icone-educa'
import { useProfile } from '@/journey/profile'
import { rotasEstudante } from './rotas-estudante'

// Barra inferior do app do Estudante (Figma: Início, Desempenho, Financeiro, Notificações, Perfil), com os Menu Icons
// do EducaUI. Destinos iguais aos do protótipo do Figma (Nav_item → Home - Main, Desempenho, Financeiro, Notificações, Perfil).
const rotas: Record<string, string> = { inicio: rotasEstudante.inicio, desempenho: rotasEstudante.desempenho, financeiro: rotasEstudante.financeiro, notificacoes: rotasEstudante.notificacoes, perfil: rotasEstudante.perfil, agenda: rotasEstudante.agendaDigital, mensagens: rotasEstudante.mensagens, acompanhamento: rotasEstudante.acompanhamento }

const itens: ItemNavegacao[] = [
  { id: 'inicio', rotulo: 'Início', icone: <IconeEduca nome="menu-home" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-home-filled" tamanho={20} /> },
  { id: 'desempenho', rotulo: 'Desempenho', icone: <IconeEduca nome="menu-chart" tamanho={20} /> },
  { id: 'financeiro', rotulo: 'Financeiro', icone: <IconeEduca nome="menu-money" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-money-filled" tamanho={20} /> },
  { id: 'notificacoes', rotulo: 'Notificações', icone: <IconeEduca nome="menu-notification" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-notification-filled" tamanho={20} /> },
  { id: 'perfil', rotulo: 'Perfil', icone: <IconeEduca nome="menu-user" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-user-filled" tamanho={20} /> },
]

// Barra do Responsável (Figma ↳ Responsável): Início, Agenda digital, Mensagens, Notificações, Perfil.
const itensResponsavel: ItemNavegacao[] = [
  itens[0],
  { id: 'agenda', rotulo: 'Agenda digital', icone: <IconeEduca nome="menu-note" tamanho={20} /> },
  { id: 'mensagens', rotulo: 'Mensagens', icone: <IconeEduca nome="menu-chat" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-chat-filled" tamanho={20} /> },
  itens[3],
  itens[4],
]

// Barra do Monitor (Figma ↳ Monitor, "[local] - Monitor Navigation bar"): Início, Jovem Aprendiz (acompanhamento de cotistas), Notificações, Perfil.
const itensMonitor: ItemNavegacao[] = [
  itens[0],
  { id: 'acompanhamento', rotulo: 'Jovem Aprendiz', icone: <IconeEduca nome="menu-school" tamanho={20} />, iconeAtivo: <IconeEduca nome="menu-school-filled" tamanho={20} /> },
  itens[3],
  itens[4],
]
/** `variante` força a barra do estudante (Home do Responsável que também é estudante, sem Agenda Digital). */
export function RodapeEstudante({ ativo, variante }: { ativo: string; variante?: 'estudante' | 'responsavel' }) {
  const navigate = useNavigate()
  const perfil = useProfile()
  const responsavel = (variante ?? (perfil === 'Responsável' ? 'responsavel' : 'estudante')) === 'responsavel'
  const monitor = !variante && perfil === 'Monitor'
  return <BarraNavegacao itens={monitor ? itensMonitor : responsavel ? itensResponsavel : itens} ativo={ativo} onSelect={(id) => { if (id !== ativo) navigate(rotas[id]) }} />
}