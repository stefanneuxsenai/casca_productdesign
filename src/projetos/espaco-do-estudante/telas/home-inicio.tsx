import { useProfile } from '@/journey/profile'
import { HomeEstudante } from './home-estudante-mobile'
import HomeResponsavel from './home-responsavel'

// Início do app: o perfil Responsável tem Home própria (Figma ↳ Responsável › Início); os demais usam a do Estudante.
export default function HomeInicio() {
  return useProfile() === 'Responsável' ? <HomeResponsavel /> : <HomeEstudante />
}
