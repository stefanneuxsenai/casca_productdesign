import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Navigate, useNavigate } from 'react-router-dom'
import IconChat from '~icons/material-symbols/chat-rounded'
import IconChatContorno from '~icons/material-symbols/chat-outline-rounded'
import IconSino from '~icons/material-symbols/notifications-rounded'
import IconSinoContorno from '~icons/material-symbols/notifications-outline-rounded'
import IconDashboard from '~icons/material-symbols/bar-chart-rounded'
import IconDashboardContorno from '~icons/material-symbols/insert-chart-outline-rounded'
import IconAcompanhamento from '~icons/material-symbols/forum-rounded'
import IconAcompanhamentoContorno from '~icons/material-symbols/forum-outline-rounded'
import { useProfile } from '@/journey/profile'
import { profileOf } from '@/journey/profiles'
import { cn } from '@/lib/utils'
import { NavTopoEE, type ItemTopo } from '../../design-system/componentes/nav-desktop'
import { perfisCentral, rotaInicialCentral, rotasCentral } from '../rotas'
import { avisarCentral, FeedbackCentral } from './feedback-central'

// Base das telas da Central de Relacionamento (só Desktop), como o app real (operador_atendimento_screen.dart e o homolog):
//   TelaCentral      = tela inteira por cima do menu e do topo da casca (portal no <body>, como o TelaCheiaDesktop do EE, para não
//                      piscar a casca durante o esqueleto de carregamento) com a barra do topo e o conteúdo abaixo.
//   BarraTopoCentral = NavTopoEE na cor do perfil (azul padrão), itens do subperfil, nome da pessoa e "Perfil: Operador(a)" à direita e o botão sair.
//   Subperfil errado na rota (a casca mantém a tela ao trocar o subperfil): a tela leva para a inicial do subperfil ativo.

const itensOperador: ItemTopo[] = [
  { id: 'atendimentos', rotulo: 'Atendimentos', icone: <IconChatContorno />, iconeAtivo: <IconChat /> },
  { id: 'notificacoes', rotulo: 'Notificações', icone: <IconSinoContorno />, iconeAtivo: <IconSino />, aviso: true },
]
const itensGestor: ItemTopo[] = [
  { id: 'acompanhamento', rotulo: 'Acompanhamento', icone: <IconAcompanhamentoContorno />, iconeAtivo: <IconAcompanhamento /> },
  { id: 'dashboard', rotulo: 'Dashboard', icone: <IconDashboardContorno />, iconeAtivo: <IconDashboard /> },
  { id: 'notificacoes', rotulo: 'Notificações', icone: <IconSinoContorno />, iconeAtivo: <IconSino />, aviso: true },
]
const destinos: Record<string, string> = { atendimentos: rotasCentral.operadorAtendimentos, acompanhamento: rotasCentral.gestorAcompanhamento, dashboard: rotasCentral.gestorDashboard }

export function BarraTopoCentral({ ativo }: { ativo: string }) {
  const navigate = useNavigate()
  const perfil = useProfile()
  const gestor = perfil === perfisCentral.gestor
  const usuario = profileOf(perfil).user
  const emConstrucao = (o: string) => avisarCentral({ tipo: 'info', titulo: o, texto: 'Em construção no protótipo.' })
  const ir = (id: string) => destinos[id] ? navigate(destinos[id]) : emConstrucao('Notificações')
  return <NavTopoEE itens={gestor ? itensGestor : itensOperador} ativo={ativo} onSelect={ir} onLogo={() => navigate(rotaInicialCentral(perfil))}
    usuario={{ nome: usuario?.nome, perfil: gestor ? 'Gestor(a)' : 'Operador(a)', onPerfil: () => emConstrucao('Troca de perfil') }}
    onSair={() => emConstrucao('Sair')} />
}

export function TelaCentral({ ativo, subperfil, className, children }: {
  /** Item do topo marcado. */
  ativo: string
  /** Subperfil dono da tela: com o outro subperfil ativo, a tela leva para a inicial dele. */
  subperfil: 'operador' | 'gestor'
  className?: string
  children: ReactNode
}) {
  const perfil = useProfile()
  const outro = subperfil === 'operador' ? perfisCentral.gestor : perfisCentral.operador
  if (perfil === outro) return <Navigate to={rotaInicialCentral(perfil)} replace />
  return createPortal(<div className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-[#F2F4F6]">
    <BarraTopoCentral ativo={ativo} />
    <div className={cn('flex min-h-0 flex-1', className)}>{children}</div>
    <FeedbackCentral />
  </div>, document.body)
}
