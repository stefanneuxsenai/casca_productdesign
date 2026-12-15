import { useProfile } from '@/journey/profile'
import { modoMobile } from '@/hooks/use-mobile'
import { HomeEstudante } from './home-estudante-mobile'
import { HomeEstudanteDesktop } from './home-estudante-desktop'
import HomeResponsavel from './home-responsavel'
// Início do app: o perfil Responsável tem Home própria (Figma ↳ Responsável › Início); os demais usam a do Estudante, em versão
// mobile (modo mobile do protótipo) ou desktop (Figma ↳ Estudante › Home, "Home Padrão - Main").
/** `fundo`: a Home atrás de uma gaveta (ex.: Central de ajuda aberta pela rota), sem o pop-up de Notícias. */
export default function HomeInicio({ fundo }: { fundo?: boolean } = {}) {
  if (useProfile() === 'Responsável') return <HomeResponsavel />
  return modoMobile ? <HomeEstudante /> : <HomeEstudanteDesktop semPopup={fundo} />
}