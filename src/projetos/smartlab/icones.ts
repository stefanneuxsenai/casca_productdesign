// Ícones do SMARTLAB. Os nomes seguem a biblioteca Lucide usada nas telas originais (inclusive a prop `size`);
// os glifos são Material Symbols (padrão da casca). Os que a casca já tem vêm de '@/components/icons'; os demais
// ficam aqui, para o projeto não alterar arquivos da casca.
import { createElement } from 'react'
import type { ComponentType, SVGProps } from 'react'
import * as casca from '@/components/icons'
import IconBarChart from '~icons/material-symbols/bar-chart-outline'
import IconCalendar from '~icons/material-symbols/calendar-month-outline'
import IconCircleX from '~icons/material-symbols/cancel-outline'
import IconClipboardList from '~icons/material-symbols/assignment-outline'
import IconConstruction from '~icons/material-symbols/construction-outline'
import IconLayoutDashboard from '~icons/material-symbols/dashboard-outline'
import IconLogIn from '~icons/material-symbols/login'
import IconMonitorCog from '~icons/material-symbols/desktop-windows-outline'
import IconPowerOff from '~icons/material-symbols/power-settings-new'
import IconTimer from '~icons/material-symbols/timer-outline'
import IconUserRound from '~icons/material-symbols/person-outline'
import IconUserRoundCheck from '~icons/material-symbols/how-to-reg-outline'
import IconWrench from '~icons/material-symbols/build-outline'
import IconZoomIn from '~icons/material-symbols/zoom-in'
import IconZoomOut from '~icons/material-symbols/zoom-out'
type PropsLucide = SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number | string; absoluteStrokeWidth?: boolean }
export type LucideIcon = ComponentType<PropsLucide>
// Aceita `size` (e ignora `strokeWidth`), como o Lucide, e repassa o resto ao ícone Material.
const adaptar = (Icone: ComponentType<SVGProps<SVGSVGElement>>): LucideIcon =>
  function IconeSmartlab({ size, strokeWidth: _tracado, absoluteStrokeWidth: _absoluto, ...resto }) {
    return createElement(Icone, size === undefined ? resto : { width: size, height: size, ...resto })
  }
export const ArrowLeft = adaptar(casca.ArrowLeft)
export const Bell = adaptar(casca.Bell)
export const BookOpen = adaptar(casca.BookOpen)
export const Check = adaptar(casca.Check)
export const ChevronDown = adaptar(casca.ChevronDown)
export const ChevronLeft = adaptar(casca.ChevronLeft)
export const ChevronRight = adaptar(casca.ChevronRight)
export const ChevronUp = adaptar(casca.ChevronUp)
export const CircleAlert = adaptar(casca.CircleAlert)
export const Info = adaptar(casca.Info)
export const Lock = adaptar(casca.Lock)
export const LogOut = adaptar(casca.LogOut)
export const Maximize2 = adaptar(casca.Maximize2)
export const Play = adaptar(casca.Play)
export const Plus = adaptar(casca.Plus)
export const Search = adaptar(casca.Search)
export const TriangleAlert = adaptar(casca.TriangleAlert)
export const Users = adaptar(casca.Users)
export const X = adaptar(casca.X)
export const BarChart3 = adaptar(IconBarChart)
export const Calendar = adaptar(IconCalendar)
export const CircleX = adaptar(IconCircleX)
export const ClipboardList = adaptar(IconClipboardList)
export const Construction = adaptar(IconConstruction)
export const LayoutDashboard = adaptar(IconLayoutDashboard)
export const LogIn = adaptar(IconLogIn)
export const MonitorCog = adaptar(IconMonitorCog)
export const PowerOff = adaptar(IconPowerOff)
export const Timer = adaptar(IconTimer)
export const UserRound = adaptar(IconUserRound)
export const UserRoundCheck = adaptar(IconUserRoundCheck)
export const Wrench = adaptar(IconWrench)
export const ZoomIn = adaptar(IconZoomIn)
export const ZoomOut = adaptar(IconZoomOut)
