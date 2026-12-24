import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import logoEE from '../../design-system/ilustracoes/img/acesso/logo-ee.svg'
import { rotasEstudante } from '../rotas-estudante'
// Splash do app (Figma ↳ Geral mobile, "Spash screen" 96800:103925, quadro "Splash" 360x800): logo de 76px com "Espaço do Estudante" 16 Bold, centralizados
// sobre branco. Depois de ~1,8 s segue sozinha para o Login; tocar na tela também segue. Estado de preview "fixa" mantém a tela parada.
function Splash() {
  const navigate = useNavigate()
  const fixa = useScreenStatus() === 'fixa'
  const seguir = () => navigate(rotasEstudante.entrar)
  useEffect(() => {
    if (fixa) return
    const id = window.setTimeout(seguir, 1800)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fixa])
  return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" classeTopo="bg-white text-foreground">
    <button type="button" onClick={seguir} aria-label="Continuar para o login"
      className={`flex w-full flex-col items-center justify-center gap-4 text-[#15161F] outline-none ${modoMobile ? 'h-[calc(100dvh-var(--safe-top,0px))]' : 'h-[676px]'}`}>
      <img src={logoEE} alt="" className="size-[76px]" />
      <span className="text-base leading-6 font-bold">Espaço do Estudante</span>
    </button>
  </TelaMobile>
}
export default Splash
