import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import IconEmail from '~icons/material-symbols/mail-rounded'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { BotaoAcesso, CampoCodigo, CartaoAcesso, FeedbackAcesso, MetodoRecuperacao, OpcaoTelefone, TelaAcessoDesktop } from '../../design-system/componentes/acesso-desktop'
import { CampoLogin } from '../../design-system/componentes/campo-login'
import { IconeWhatsapp } from '../../design-system/componentes/perfil'
import { rotasEstudante } from '../rotas-estudante'
import { SENHA_TEMPORARIA, contatosRecuperacao, gerarSenhaTemporaria, loginValido, soDesktop } from './comum'
// Recuperar conta no desktop (Figma ↳ Recuperar conta, 96799:3627, quadros 3633 a 6469): e-mail ou CPF → forma de recuperação (E-mail ou Whatsapp)
//   Whatsapp: escolher o telefone → código de 6 dígitos (reenvio em 53 s) → senha temporária (Copiar senha / Fazer login)
//   E-mail: "Um e-mail de redefinição de senha foi enviado…" → Voltar para o login
//   "Caso você não tenha mais acesso ao seu e-mail, clique aqui" leva à Verificação de identidade.
// Onde o Figma e o app divergem vale o Figma (campo "e-mail ou CPF", sem o aviso do e-commerce). Textos de erro do app: "Este campo é obrigatório.",
// "Nenhum e-mail encontrado.", "Nenhum telefone encontrado.", "Código inválido"; senha copiada: "Senha copiada com sucesso".
// Estados de preview: cpf, metodo, whatsapp, codigo, email-enviado, senha-temporaria e sem-contatos. Teste: o código 000000 é inválido.
type Etapa = 'cpf' | 'metodo' | 'whatsapp' | 'codigo' | 'email' | 'senha'
const inicial: Record<string, Etapa> = { metodo: 'metodo', 'sem-contatos': 'metodo', whatsapp: 'whatsapp', codigo: 'codigo', 'email-enviado': 'email', 'senha-temporaria': 'senha' }
const ESPERA = 53
function Recuperar() {
  const navigate = useNavigate()
  const status = useScreenStatus()
  const semContatos = status === 'sem-contatos'
  const [etapa, setEtapa] = useState<Etapa>(inicial[status] ?? 'cpf')
  const [login, setLogin] = useState('')
  const [erroLogin, setErroLogin] = useState<string>()
  const [telefone, setTelefone] = useState<string | null>(null)
  const [codigo, setCodigo] = useState('')
  const [erroCodigo, setErroCodigo] = useState<string>()
  const [espera, setEspera] = useState(ESPERA)
  const [carregando, setCarregando] = useState(false)
  useEffect(() => { setEtapa(inicial[status] ?? 'cpf') }, [status])
  useEffect(() => {
    if (etapa !== 'codigo' || espera <= 0) return
    const id = window.setTimeout(() => setEspera((e) => e - 1), 1000)
    return () => window.clearTimeout(id)
  }, [etapa, espera])
  const irLogin = () => navigate(rotasEstudante.entrar)
  const enviarLogin = () => {
    if (!login.trim()) return setErroLogin('Este campo é obrigatório.')
    if (!loginValido(login)) return setErroLogin('Informe um e-mail ou um CPF com 11 dígitos.')
    setErroLogin(undefined); setCarregando(true)
    window.setTimeout(() => { setCarregando(false); setEtapa('metodo') }, 600)
  }
  const escolher = (metodo: 'email' | 'whatsapp') => {
    if (semContatos) return toast.error('Erro', { description: metodo === 'email' ? 'Nenhum e-mail encontrado.' : 'Nenhum telefone encontrado.' })
    setEtapa(metodo)
  }
  const enviarCodigo = () => { setCodigo(''); setErroCodigo(undefined); setEspera(ESPERA); setEtapa('codigo') }
  const reenviar = () => { setEspera(ESPERA); setCodigo(''); setErroCodigo(undefined); toast.success('Código reenviado') }
  const mudarCodigo = (v: string) => {
    setCodigo(v); setErroCodigo(undefined)
    if (v.length === 6) {
      if (v === '000000') return setErroCodigo('Código inválido')
      gerarSenhaTemporaria(); setEtapa('senha')
    }
  }
  const copiar = async () => {
    try { await navigator.clipboard.writeText(SENHA_TEMPORARIA) } catch { /* sem permissão: o aviso aparece igual no protótipo */ }
    toast.success('Senha copiada com sucesso', { description: 'A senha temporária foi copiada para a área de transferência.' })
  }
  return <TelaAcessoDesktop>
    {etapa === 'cpf' && <CartaoAcesso titulo="Recuperar conta" onVoltar={irLogin}>
      <p className="text-base leading-6">Digite seu e-mail ou CPF usado para login para enviarmos um link de recuperação de conta.</p>
      <form noValidate onSubmit={(e) => { e.preventDefault(); enviarLogin() }} className="flex flex-col gap-4">
        <CampoLogin className="!w-full" valor={login} onChange={(v) => { setLogin(v); setErroLogin(undefined) }} placeholder="Digite seu e-mail ou CPF" autoComplete="username" erro={erroLogin} />
        <BotaoAcesso type="submit" carregando={carregando}>Enviar</BotaoAcesso>
      </form>
      <p className="text-base leading-6 font-bold">Caso você não tenha mais acesso ao seu e-mail, <button type="button" onClick={() => navigate(rotasEstudante.entrarIdentidade)} className="text-[var(--edu-p-600)] hover:underline">clique aqui</button></p>
    </CartaoAcesso>}
    {etapa === 'metodo' && <CartaoAcesso titulo="Recuperar conta" onVoltar={irLogin}>
      <p className="text-sm leading-5">Selecione a forma de recuperação</p>
      <div className="flex justify-center gap-6"><MetodoRecuperacao rotulo="E-mail" cor="#1932D4" icone={<IconEmail aria-hidden />} onClick={() => escolher('email')} /><MetodoRecuperacao rotulo="Whatsapp" cor="#27862C" icone={<IconeWhatsapp className="size-6" />} onClick={() => escolher('whatsapp')} /></div>
    </CartaoAcesso>}
    {etapa === 'whatsapp' && <CartaoAcesso titulo="Recuperar conta" onVoltar={irLogin}>
      <p className="text-sm leading-5">Recupere o acesso à sua conta pelo WhatsApp. Selecione um telefone para envio do código.</p>
      <div className="flex flex-col gap-3">{contatosRecuperacao.telefones.map((t) => <OpcaoTelefone key={t} numero={t} selecionado={telefone === t} onSelecionar={() => setTelefone(t)} />)}</div>
      <div className="flex gap-2"><BotaoAcesso variante="contorno" onClick={() => setEtapa('metodo')}>Voltar</BotaoAcesso><BotaoAcesso desativado={!telefone} onClick={enviarCodigo}>Enviar código</BotaoAcesso></div>
    </CartaoAcesso>}
    {etapa === 'codigo' && <CartaoAcesso titulo="Recuperar conta" onVoltar={irLogin}>
      <p className="text-sm leading-5">Informe o código que você recebeu</p>
      <CampoCodigo valor={codigo} onChange={mudarCodigo} erro={erroCodigo} />
      <p className="text-sm leading-5 text-[#8B8B97]" aria-live="polite">{espera > 0 ? `Você pode reenviar em ${espera}s` : 'Você já pode reenviar o código'}</p>
      <div className="flex gap-2"><BotaoAcesso variante="contorno" onClick={() => setEtapa('whatsapp')}>Voltar</BotaoAcesso><BotaoAcesso desativado={espera > 0} onClick={reenviar}>Reenviar código</BotaoAcesso></div>
    </CartaoAcesso>}
    {etapa === 'email' && <FeedbackAcesso tipo="enviado" acao={<BotaoAcesso onClick={irLogin}>Voltar para o login</BotaoAcesso>}>Um e-mail de redefinição de senha foi enviado para o e-mail “{contatosRecuperacao.email}”.</FeedbackAcesso>}
    {etapa === 'senha' && <CartaoAcesso titulo="Recuperar conta">
      <p className="text-sm leading-5">Sua nova senha temporária. Copie e faça login para redefini-la!</p>
      <p className="text-base leading-6 font-bold select-all">{SENHA_TEMPORARIA}</p>
      <div className="flex gap-2"><BotaoAcesso variante="contorno" onClick={copiar}>Copiar senha</BotaoAcesso><BotaoAcesso onClick={irLogin}>Fazer login</BotaoAcesso></div>
    </CartaoAcesso>}
  </TelaAcessoDesktop>
}
export default soDesktop(Recuperar, 'Recuperar conta')
