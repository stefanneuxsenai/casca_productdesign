import IconCasa from '~icons/material-symbols/home-rounded'
import IconCasaContorno from '~icons/material-symbols/home-outline-rounded'
import IconSino from '~icons/material-symbols/notifications-rounded'
import IconSinoContorno from '~icons/material-symbols/notifications-outline-rounded'
import IconDoc from '~icons/material-symbols/description-rounded'
import IconDocContorno from '~icons/material-symbols/description-outline-rounded'
import IconCartao from '~icons/material-symbols/credit-card-rounded'
import IconCartaoContorno from '~icons/material-symbols/credit-card-outline-rounded'
import IconGrafico from '~icons/material-symbols/bar-chart-rounded'
import IconAssina from '~icons/material-symbols/draw-rounded'
import IconAssinaContorno from '~icons/material-symbols/draw-outline-rounded'
import IconAjuda from '~icons/material-symbols/help-rounded'
import IconAjudaContorno from '~icons/material-symbols/help-outline-rounded'
import IconMais from '~icons/material-symbols/more-vert-rounded'
import type { ItemTopo } from '../design-system/componentes/nav-desktop'
// Itens da barra do topo das telas desktop do Estudante (NavTopoEE). Como no app real (nav_menu_entry.dart): ícone preenchido no
// item ativo e contorno nos demais; rótulo "Central de ajuda". Os ids batem com as chaves de rotasEstudante (e "mais" abre o menu).
export const itensTopoEstudante: ItemTopo[] = [
  { id: 'inicio', rotulo: 'Início', icone: <IconCasaContorno />, iconeAtivo: <IconCasa /> },
  { id: 'notificacoes', rotulo: 'Notificações', icone: <IconSinoContorno />, iconeAtivo: <IconSino />, aviso: true },
  { id: 'requerimentos', rotulo: 'Requerimentos', icone: <IconDocContorno />, iconeAtivo: <IconDoc /> },
  { id: 'financeiro', rotulo: 'Financeiro', icone: <IconCartaoContorno />, iconeAtivo: <IconCartao /> },
  { id: 'desempenho', rotulo: 'Desempenho', icone: <IconGrafico /> },
  { id: 'assinaturas', rotulo: 'Assinaturas', icone: <IconAssinaContorno />, iconeAtivo: <IconAssina /> },
  { id: 'ajuda', rotulo: 'Central de ajuda', icone: <IconAjudaContorno />, iconeAtivo: <IconAjuda /> },
  { id: 'mais', rotulo: 'Mais opções', icone: <IconMais /> },
]
