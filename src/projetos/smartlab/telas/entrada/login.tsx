import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logoSenai from '../estudante/assets/logo-senai.svg'
import nai from './assets/nai.png'
import { selecaoPerfilPath } from './selecao-perfil'

// CMP-003, tela de entrada do produto (observada em /login em 17/11/2026, sem autenticar).
// Observado: topo com voltar e logotipo, painel holográfico com a Nai (só a partir de 1280 px), título,
// texto e os dois botões de acesso. Simulado: os botões levam direto à seleção de perfil. No original eles
// abrem o login institucional (de terceiro, não reproduzido) e só depois chegam a /auth/selecionar-perfil.
export const loginPath = '/login'

// Seta de voltar do original (SVG próprio, recuperado como recurso visual).
function SetaVoltar() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden focusable="false">
      <path fill="currentColor" d="m7.371 12.748 5.17 5.17a.7.7 0 0 1 .22.521.74.74 0 0 1-.236.532.78.78 0 0 1-.527.225.7.7 0 0 1-.527-.225l-6.34-6.34a.83.83 0 0 1-.256-.633q0-.18.058-.336a.8.8 0 0 1 .198-.297l6.34-6.34a.72.72 0 0 1 .515-.212.75.75 0 0 1 .539.212.74.74 0 0 1 .232.535q0 .302-.232.534l-5.154 5.154h11.377q.32 0 .534.216a.73.73 0 0 1 .216.534.73.73 0 0 1-.216.535.73.73 0 0 1-.534.215z" />
    </svg>
  )
}

export default function Login() {
  const navigate = useNavigate()
  useEffect(() => { document.documentElement.lang = 'pt-BR' }, [])
  const entrar = () => navigate(selecaoPerfilPath)
  return (
    <div className="smartlab-app sle-login" data-component="smartlab-login">
      <div className="sle-login__topo">
        {/* No original o voltar aponta para "/", que sem sessão volta a /login. */}
        <Link to={loginPath} className="sle-login__voltar" aria-label="Voltar"><SetaVoltar /></Link>
        <img src={logoSenai} width={124} height={32} alt="SENAI" />
      </div>
      <div className="sle-login__corpo">
        <div className="sle-login__arte">
          <div className="sle-login__vitrine">
            <h2 className="sle-login__chamada">Smart Lab: onde prática e aprendizado se conectam</h2>
            <p>Explore, experimente e evolua no seu ritmo.</p>
            <div className="sle-login__base">
              <div className="sle-nai">
                <div className="sle-nai__moldura"><div className="sle-nai__figura"><img src={nai} width={208} height={332} alt="Nai" /></div></div>
                <div className="sle-nai__textos">
                  <p className="sle-nai__fala">Tornando o dia a dia mais simples e leve! Estou pronta para organizar, esclarecer e oferecer suporte, para que você possa focar no que realmente importa.</p>
                  <div><p className="sle-nai__nome">Nai</p><p className="sle-nai__cargo">Inteligência Artificial do SENAI</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <main className="sle-login__acesso">
          <div className="sle-login__coluna">
            <div>
              <h1 className="sle-login__titulo">Seu próximo passo <strong>começa aqui</strong></h1>
              <p className="sle-login__texto">Acesse sua conta do Espaço do Estudante e continue sua jornada de aprendizado e descobertas.</p>
            </div>
            <div className="sle-login__botoes">
              <button type="button" className="sle-botao sle-botao--contorno" onClick={entrar}>Acesse via SENAI/SC (Estudante / AVA)</button>
              <button type="button" className="sle-botao sle-botao--cheio" onClick={entrar}>Acesse via Meu SENAI (Conta Nacional)</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
