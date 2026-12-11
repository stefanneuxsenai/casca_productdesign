import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IconConta from '~icons/material-symbols/account-circle-outline-rounded'
import IconSenha from '~icons/material-symbols/lock-outline-rounded'
import IconVer from '~icons/material-symbols/visibility-outline-rounded'
import IconOcultar from '~icons/material-symbols/visibility-off-outline-rounded'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { BotaoAcesso, CartaoAcesso, TelaAcessoDesktop } from '../../design-system/componentes/acesso-desktop'
import { CampoLogin } from '../../design-system/componentes/campo-login'
import { DialogoAviso } from '../../design-system/componentes/financeiro'
import { FolhaTexto } from '../../design-system/componentes/perfil'
import { rotasEstudante } from '../rotas-estudante'
import { aceitarTermos, senhaTemporariaValeu, soDesktop, termosJaAceitos } from './comum'
// Login do Espaço do Estudante no desktop. O Figma (Recuperar conta) não traz o quadro do login: usa o mesmo layout de duas colunas e os campos
// e textos do app real (auth_screen_web.dart, login_form.dart). Campos "Login ou CPF" e "Senha" (olho para mostrar), "Esqueci minha senha",
// "Entrar" com carregamento, "Termos de uso" e "Política de privacidade" no rodapé e o endereço da FIESC. Erros do app: "Este campo é obrigatório"
// / "A senha é obrigatória" nos campos, diálogo "Erro de validação" e "Login ou senha incorretos". No primeiro login da sessão aparece o aceite dos termos.
// Estados de preview (seletor da casca): erro-credencial, primeiro-acesso (Entrar leva ao Alterar senha) e termos (aceite dos termos).
// Teste: a senha "errada" também falha; a senha temporária gerada em Recuperar conta leva ao primeiro acesso.
const textos = {
  termos: { titulo: 'Termos de uso', paragrafos: ['Ao usar o Espaço do Estudante você concorda em manter seus dados de acesso em sigilo e em usar o aplicativo apenas para fins educacionais.', 'A instituição pode atualizar estes termos; o aviso aparece na próxima vez que você entrar.'] },
  privacidade: { titulo: 'Política de privacidade', paragrafos: ['Usamos seus dados cadastrais para identificar você, enviar avisos e disponibilizar documentos, notas e serviços financeiros.', 'Você pode pedir a correção dos seus dados em qualquer unidade do SESI SENAI.'] },
}
function Login() {
  const navigate = useNavigate()
  const status = useScreenStatus()
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const [ver, setVer] = useState(false)
  const [tentou, setTentou] = useState(false)
  const [carregando, setCarregando] = useState(false)
  const [falhou, setFalhou] = useState(false)
  const [aviso, setAviso] = useState(false)
  const [etapaTermos, setEtapaTermos] = useState(status === 'termos')
  const [aceito, setAceito] = useState(false)
  const [texto, setTexto] = useState<'termos' | 'privacidade' | null>(null)
  const erroLogin = tentou && !login.trim() ? 'Este campo é obrigatório.' : undefined
  const erroSenha = tentou && !senha ? 'A senha é obrigatória' : undefined
  const entrar = () => {
    setTentou(true); setFalhou(false)
    if (!login.trim() || !senha) { setAviso(true); return }
    setCarregando(true)
    window.setTimeout(() => {
      setCarregando(false)
      if (status === 'erro-credencial' || senha === 'errada') { setFalhou(true); return }
      if (status === 'primeiro-acesso' || senhaTemporariaValeu(senha)) { navigate(rotasEstudante.entrarRedefinir); return }
      if (!termosJaAceitos()) { setEtapaTermos(true); return }
      navigate(rotasEstudante.inicio)
    }, 800)
  }
  const continuar = () => { aceitarTermos(); navigate(rotasEstudante.inicio) }
  return <TelaAcessoDesktop>
    {etapaTermos
      ? <CartaoAcesso titulo="Termos de uso e Política de privacidade" onVoltar={() => setEtapaTermos(false)}>
        <p className="text-base leading-6">Para continuar, leia e aceite os termos abaixo.</p>
        <div className="flex flex-col items-start gap-1 text-sm leading-5 font-medium text-[var(--edu-p-600)]"><button type="button" onClick={() => setTexto('termos')} className="underline-offset-2 hover:underline">Termos de uso</button><button type="button" onClick={() => setTexto('privacidade')} className="underline-offset-2 hover:underline">Política de privacidade</button></div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-5"><input type="checkbox" checked={aceito} onChange={(e) => setAceito(e.target.checked)} className="mt-0.5 size-4 accent-[var(--edu-p-600)]" />Li e aceito os Termos de uso e a Política de privacidade.</label>
        <BotaoAcesso desativado={!aceito} onClick={continuar}>Continuar</BotaoAcesso>
      </CartaoAcesso>
      : <CartaoAcesso titulo="Entrar">
        <form noValidate onSubmit={(e) => { e.preventDefault(); entrar() }} className="flex flex-col gap-4">
          <CampoLogin className="!w-full" valor={login} onChange={setLogin} placeholder="Login ou CPF" autoComplete="username" iconeInicio={<IconConta aria-hidden />} erro={erroLogin} />
          <CampoLogin className="!w-full" valor={senha} onChange={setSenha} placeholder="Senha" tipo={ver ? 'text' : 'password'} autoComplete="current-password" iconeInicio={<IconSenha aria-hidden />} erro={erroSenha}
            iconeFim={<button type="button" onClick={() => setVer((v) => !v)} aria-label={ver ? 'Ocultar senha' : 'Mostrar senha'} className="grid place-items-center">{ver ? <IconOcultar aria-hidden /> : <IconVer aria-hidden />}</button>} />
          {falhou && <p role="alert" className="text-sm leading-5 text-[#D41F1F]">Login ou senha incorretos</p>}
          <button type="button" onClick={() => navigate(rotasEstudante.entrarRecuperar)} className="w-fit rounded text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">Esqueci minha senha</button>
          <BotaoAcesso type="submit" carregando={carregando}>Entrar</BotaoAcesso>
        </form>
        <div className="flex flex-col items-center gap-2 text-center text-xs leading-4 text-[#444655]">
          <p className="flex gap-3 font-medium text-[var(--edu-p-600)]"><button type="button" onClick={() => setTexto('termos')} className="hover:underline">Termos de uso</button><button type="button" onClick={() => setTexto('privacidade')} className="hover:underline">Política de privacidade</button></p>
          <p>Federação das Indústrias do Estado de Santa Catarina<br />Departamento Regional - Fone: 48 3231 4100<br />Rod. Admar Gonzaga, 2765 - Florianópolis/SC - 88034-001</p>
        </div>
      </CartaoAcesso>}
    <DialogoAviso aberto={aviso} onFechar={() => setAviso(false)} titulo="Erro de validação" texto="Usuário e senha precisam ser informados nos campos abaixo." />
    <FolhaTexto aberto={!!texto} onFechar={() => setTexto(null)} titulo={texto ? textos[texto].titulo : ''} paragrafos={texto ? textos[texto].paragrafos : []} />
  </TelaAcessoDesktop>
}
export default soDesktop(Login, 'Entrar')
