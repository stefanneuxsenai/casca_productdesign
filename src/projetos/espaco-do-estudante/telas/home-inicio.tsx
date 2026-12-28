import { useProfile } from '@/journey/profile'
import { modoMobile } from '@/hooks/use-mobile'
import { HomeEstudante } from './home-estudante-mobile'
import { HomeEstudanteDesktop } from './home-estudante-desktop'
import HomeResponsavel from './home-responsavel'
import PerfilAdministrador from './administrador/perfil-administrador'
import HomeMonitor from './monitor/home-monitor'
// Início do app: o perfil Responsável tem Home própria (Figma ↳ Responsável › Início); os demais usam a do Estudante, em versão
// mobile (modo mobile do protótipo) ou desktop (Figma ↳ Estudante › Home, "Home Padrão - Main").
/** `fundo`: a Home atrás de uma gaveta (ex.: Central de ajuda aberta pela rota), sem o pop-up de Notícias. */
export default function HomeInicio({ fundo }: { fundo?: boolean } = {}) {
  // Responsável: Home de celular própria no modo mobile; no desktop, a Home do Estudante com o cartão Meus dependentes (homolog)
  const perfil = useProfile()
  // Administrador: tela do perfil com o Login disfarce (Figma ↳ Administrador); durante um acesso o perfil ativo passa a ser o do Estudante acessado
  if (perfil === 'Administrador') return <PerfilAdministrador />
  // Monitor: Home própria (Figma ↳ Monitor), mobile e desktop
  if (perfil === 'Monitor') return <HomeMonitor />
  if (perfil === 'Responsável') return modoMobile ? <HomeResponsavel /> : <HomeEstudanteDesktop responsavel semPopup={fundo} />
  return modoMobile ? <HomeEstudante /> : <HomeEstudanteDesktop semPopup={fundo} />
}