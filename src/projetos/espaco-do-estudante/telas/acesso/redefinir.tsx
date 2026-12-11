import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { BotaoAcesso, CartaoAcesso, FeedbackAcesso, TelaAcessoDesktop } from '../../design-system/componentes/acesso-desktop'
import { CampoSenha, RegrasSenha, regrasSenha } from '../../design-system/componentes/perfil'
import { rotasEstudante } from '../rotas-estudante'
import { soDesktop } from './comum'
// Alterar senha de acesso no desktop (Figma ↳ Recuperar conta: "Alterar senha - Primeiro acesso" 8779, "[Error] …" 9034 e o "Alterar senha" do link
// do e-mail 8526): senha atual, nova e repetir, "Sua senha deve conter" com as 4 regras (verdes ao cumprir, vermelhas após uma tentativa com erro) e
// "Salvar". Com `?origem=email` (link do e-mail de redefinição) o texto "É necessário definir uma nova senha." some e o botão vira "Atualizar senha".
// Fim: "Senha atualizada com sucesso" + "Ir para o login". Estados de preview: primeiro-acesso, erro (a senha atual não corresponde) e link-email.
function Redefinir() {
  const navigate = useNavigate()
  const status = useScreenStatus()
  const [params] = useSearchParams()
  const doEmail = params.get('origem') === 'email' || status === 'link-email'
  const [atual, setAtual] = useState('')
  const [nova, setNova] = useState('')
  const [repetir, setRepetir] = useState('')
  const [tentou, setTentou] = useState(false)
  const [salvo, setSalvo] = useState(false)
  const regrasOk = regrasSenha.every((r) => r.ok(nova))
  const erroAtual = tentou ? (!atual ? 'Este campo é obrigatório.' : status === 'erro' ? 'Senha atual não corresponde' : undefined) : undefined
  const erroRepetir = tentou && (!repetir || repetir !== nova) ? 'Senha não corresponde' : undefined
  const salvar = () => {
    setTentou(true)
    if (!atual || status === 'erro' || !regrasOk || !repetir || repetir !== nova) return
    setSalvo(true)
  }
  if (salvo) return <TelaAcessoDesktop><FeedbackAcesso tipo="sucesso" titulo="Senha atualizada com sucesso" acao={<BotaoAcesso onClick={() => navigate(rotasEstudante.entrar)}>Ir para o login</BotaoAcesso>} /></TelaAcessoDesktop>
  return <TelaAcessoDesktop>
    <CartaoAcesso titulo="Alterar senha" className="gap-4">
      {!doEmail && <p className="-mt-2 text-sm leading-5">É necessário definir uma nova senha.</p>}
      <form noValidate onSubmit={(e) => { e.preventDefault(); salvar() }} className="flex flex-col gap-4">
        <CampoSenha rotulo="Senha atual" valor={atual} onChange={setAtual} erro={erroAtual} autoComplete="current-password" />
        <CampoSenha rotulo="Nova senha" valor={nova} onChange={setNova} />
        <CampoSenha rotulo="Repetir senha" valor={repetir} onChange={setRepetir} erro={erroRepetir} />
        <RegrasSenha senha={nova} comErro={tentou} />
        <BotaoAcesso type="submit">{doEmail ? 'Atualizar senha' : 'Salvar'}</BotaoAcesso>
      </form>
    </CartaoAcesso>
  </TelaAcessoDesktop>
}
export default soDesktop(Redefinir, 'Alterar senha')
