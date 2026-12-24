import { useNavigate } from 'react-router-dom'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { AcaoSairAdm, CartaoIdentidadeAdm, CartaoLoginDisfarce, SeletorTipoPerfil } from '../../design-system/componentes/administrador'
import { NavTopoEE } from '../../design-system/componentes/nav-desktop'
import { rotasEstudante } from '../rotas-estudante'
import { TelaCheiaDesktop } from '../tela-cheia-desktop'
import { useAcessosAdministrador } from './acesso'
import { administrador, usuariosDisfarce } from './dados'
// Início do perfil Administrador (Figma ↳ Administrador, seção Home, quadro "Início" no mobile 360x800 e no desktop): cartão azul com o administrador,
// cartão "Login disfarce" com a busca de usuários, "Sair" e a versão do app. "Perfil: Administrador ▾" troca para a visão de Estudante (ADM/Aluno).
// Escolher um login abre a Home desse usuário com a faixa "Login disfarce: …" (acesso como outro usuário, src/journey/profile.ts). Dados fictícios.
function Cartoes() {
  const navigate = useNavigate()
  const { disfarcar } = useAcessosAdministrador()
  return <div className="flex flex-col gap-4">
    <CartaoLoginDisfarce logins={usuariosDisfarce.map((u) => u.login)} onSelecionar={disfarcar} />
    <AcaoSairAdm onClick={() => navigate(rotasEstudante.entrar)} />
    <p className="pt-6 text-center text-xs leading-4 text-[#8B8B97]">Versão 2.1.6</p>
  </div>
}
export default function PerfilAdministrador() {
  const { escolher } = useAcessosAdministrador()
  const seletor = <SeletorTipoPerfil atual="Administrador" onEscolher={escolher} />
  const identidade = <CartaoIdentidadeAdm nome={administrador.nome} email={administrador.email} foto={administrador.foto} />
  if (modoMobile) return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" classeTopo="bg-[var(--edu-p-600)] text-white" conteudoClassName="bg-[#F2F4F6]">
    <header data-barra-topo className="bg-[var(--edu-p-600)] px-4 pt-1 pb-4"><div className="flex justify-end">{seletor}</div>{identidade}</header>
    <div className="p-4"><Cartoes /></div>
  </TelaMobile>
  return <TelaCheiaDesktop>
    <NavTopoEE itens={[]} ativo="" onSelect={() => undefined} usuario={{ nome: administrador.nome, src: administrador.foto, seletorPerfil: seletor }} />
    <main className="mx-auto flex w-full max-w-[720px] flex-col gap-4 px-6 py-8">{identidade}<Cartoes /></main>
  </TelaCheiaDesktop>
}
