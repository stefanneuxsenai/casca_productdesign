import { useNavigate } from 'react-router-dom'
import { accessAsUser, endAccessAsUser, useImpersonatedUser, useProfile } from '@/journey/profile'
import type { TipoPerfil } from '../../design-system/componentes/administrador'
import { rotasEstudante } from '../rotas-estudante'
import { estudanteDoAdministrador, usuariosDisfarce, type DadosEstudante } from './dados'
// Acessos do perfil Administrador (Figma ↳ Administrador, Home). Usam o acesso como outro usuário da casca (src/journey/profile.ts):
//  - "Perfil: Estudante" (visão ADM/Aluno): o Administrador navega como o Estudante Thiago D., sem faixa;
//  - Login disfarce: navega como o usuário escolhido (outro curso, outro tema, outros dados) com a faixa "Login disfarce: login" e "Sair".
// Ao sair, o perfil volta a Administrador e a casca abre a Home (tela do perfil do Administrador).
export function useAcessosAdministrador() {
  const navigate = useNavigate()
  const perfil = useProfile()
  const acesso = useImpersonatedUser()
  const ehAdministrador = perfil === 'Administrador' || !!acesso
  const entrarComo = (u: DadosEstudante, disfarce: boolean) => {
    accessAsUser({ nome: u.nome, email: u.email, perfil: u.perfil, login: disfarce ? u.login : undefined, saida: rotasEstudante.inicio }, disfarce)
    navigate(rotasEstudante.inicio)
  }
  return {
    /** Só o Administrador (ou o acesso dele) vê o seletor "Perfil: …". */
    visivel: ehAdministrador,
    atual: (acesso ? 'Estudante' : 'Administrador') as TipoPerfil,
    escolher: (tipo: TipoPerfil) => {
      if (tipo === 'Estudante') return entrarComo(estudanteDoAdministrador, false)
      endAccessAsUser(); navigate(rotasEstudante.inicio)
    },
    disfarcar: (login: string) => { const u = usuariosDisfarce.find((x) => x.login === login); if (u) entrarComo(u, true) },
  }
}
