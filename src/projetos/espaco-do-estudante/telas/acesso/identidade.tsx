import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { BotaoAcesso, CartaoAcesso, FeedbackAcesso, IconeVerificacao, PassosVerificacao, TelaAcessoDesktop } from '../../design-system/componentes/acesso-desktop'
import { CampoLogin } from '../../design-system/componentes/campo-login'
import { CampoSenha, regrasSenha } from '../../design-system/componentes/perfil'
import { rotasEstudante } from '../rotas-estudante'
import { emailValido, mascararCpf, mascararData, soDesktop, soDigitos } from './comum'
// Verificação de identidade (Figma ↳ Recuperar conta, "Caso você não tenha mais acesso ao seu e-mail", quadros 5421 a 6735 e 8779):
// 5 passos: CPF → nome da mãe ou pai → data de nascimento → e-mail → "Para finalizar crie uma nova senha" (senha atual, nova e repetir).
// Fim: "Senha atualizada com sucesso" ou "Impossível confirmar sua identidade" (contato: faleconosco@fiesc.com.br).
// Estados de preview: passo-2 a passo-5, falha (o passo 4 termina em "Impossível confirmar sua identidade") e sucesso.
type Resultado = 'sucesso' | 'falha' | null
const passoDe = (s: string) => { const m = /^passo-(\d)$/.exec(s); return m ? Number(m[1]) : 1 }
function Identidade() {
  const navigate = useNavigate()
  const status = useScreenStatus()
  const [passo, setPasso] = useState(passoDe(status))
  const [resultado, setResultado] = useState<Resultado>(status === 'sucesso' ? 'sucesso' : null)
  const [cpf, setCpf] = useState('')
  const [pai, setPai] = useState('')
  const [nascimento, setNascimento] = useState('')
  const [email, setEmail] = useState('')
  const [atual, setAtual] = useState('')
  const [nova, setNova] = useState('')
  const [repetir, setRepetir] = useState('')
  const [erro, setErro] = useState<Record<string, string>>({})
  const [tentou, setTentou] = useState(false)
  useEffect(() => { setPasso(passoDe(status)); setResultado(status === 'sucesso' ? 'sucesso' : null) }, [status])
  const irLogin = () => navigate(rotasEstudante.entrar)
  const avancar = () => {
    const e: Record<string, string> = {}
    if (passo === 1) { if (!cpf) e.cpf = 'Este campo é obrigatório.'; else if (soDigitos(cpf).length !== 11) e.cpf = 'Por favor, insira um CPF com 11 dígitos.' }
    if (passo === 2 && pai.trim().length < 3) e.pai = pai.trim() ? 'Informe o nome completo.' : 'Este campo é obrigatório.'
    if (passo === 3) { if (!nascimento) e.nascimento = 'Este campo é obrigatório.'; else if (soDigitos(nascimento).length !== 8) e.nascimento = 'Informe a data no formato dd/mm/aaaa.' }
    if (passo === 4) { if (!email) e.email = 'Este campo é obrigatório.'; else if (!emailValido(email)) e.email = 'Informe um e-mail válido.' }
    if (passo === 5) {
      setTentou(true)
      if (!atual) e.atual = 'Este campo é obrigatório.'
      if (!regrasSenha.every((r) => r.ok(nova))) e.nova = 'A nova senha não atende aos requisitos.'
      if (repetir !== nova || !repetir) e.repetir = 'Senha não corresponde'
    }
    setErro(e)
    if (Object.keys(e).length) return
    if (passo === 4 && status === 'falha') return setResultado('falha')
    if (passo === 5) return setResultado('sucesso')
    setPasso((p) => p + 1)
  }
  if (resultado === 'sucesso') return <TelaAcessoDesktop><FeedbackAcesso tipo="sucesso" titulo="Senha atualizada com sucesso" acao={<BotaoAcesso onClick={irLogin}>Ir para o login</BotaoAcesso>} /></TelaAcessoDesktop>
  if (resultado === 'falha') return <TelaAcessoDesktop><FeedbackAcesso tipo="erro" titulo="Impossível confirmar sua identidade" acao={<BotaoAcesso onClick={irLogin}>Voltar para o login</BotaoAcesso>}>
    Não foi possível confirmar sua identidade! Entre em contato conosco por uma unidade do SESI SENAI mais próximo ou pelo e-mail <strong>faleconosco@fiesc.com.br</strong>
  </FeedbackAcesso></TelaAcessoDesktop>
  return <TelaAcessoDesktop>
    <CartaoAcesso titulo="Verificação de identidade" icone={<IconeVerificacao aria-hidden />} onVoltar={irLogin}>
      <p className="text-center text-xs leading-4">Siga os passos abaixo para completar o processo de recuperação do seu acesso.</p>
      <PassosVerificacao atual={passo} />
      <form noValidate onSubmit={(e) => { e.preventDefault(); avancar() }} className="flex flex-col gap-4">
        {passo === 1 && <CampoLogin className="!w-full" valor={cpf} onChange={(v) => setCpf(mascararCpf(v))} placeholder="CPF" autoComplete="off" erro={erro.cpf} />}
        {passo === 2 && <CampoLogin className="!w-full" valor={pai} onChange={setPai} placeholder="Informe o nome da sua mãe ou pai" autoComplete="off" erro={erro.pai} />}
        {passo === 3 && <CampoLogin className="!w-full" valor={nascimento} onChange={(v) => setNascimento(mascararData(v))} placeholder="Data de nascimento" autoComplete="bday" erro={erro.nascimento} />}
        {passo === 4 && <CampoLogin className="!w-full" valor={email} onChange={setEmail} placeholder="Email" tipo="email" autoComplete="email" erro={erro.email} />}
        {passo === 5 && <>
          <p className="text-sm leading-5 font-bold">Para finalizar crie uma nova senha</p>
          <CampoSenha rotulo="Senha atual" valor={atual} onChange={setAtual} erro={tentou ? erro.atual : undefined} autoComplete="current-password" />
          <CampoSenha rotulo="Nova senha" valor={nova} onChange={setNova} erro={tentou ? erro.nova : undefined} />
          <CampoSenha rotulo="Repetir senha" valor={repetir} onChange={setRepetir} erro={tentou ? erro.repetir : undefined} />
        </>}
        <BotaoAcesso type="submit">{passo === 5 ? 'Atualizar senha' : 'Enviar'}</BotaoAcesso>
      </form>
    </CartaoAcesso>
  </TelaAcessoDesktop>
}
export default soDesktop(Identidade, 'Verificação de identidade')
