import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logoSenai from '../estudante/assets/logo-senai.svg'
import { praticasPath } from '../estudante/praticas'
import { painelPath } from '../docente/painel'

// CMP-002, seleção de perfil depois do login (/auth/selecionar-perfil). Fonte: docs/smartlab-hml/compartilhado/login.md.
// Observado em 17/11/2026: textos, medidas, ícones, cores e "Continuar" desabilitado sem escolha.
// Documentado (código do próprio produto, lido sem executar): estado escolhido (fundo, borda, sombra, ícone e
// selo de check), cores de hover por perfil e o indicador de carregamento do "Continuar".
// Simulado: a entrada leva direto ao destino de cada perfil (Professor -> /inicio, Aluno -> /praticas), depois de
// um carregamento curto. Escolha só em memória: nada é gravado.
export const selecaoPerfilPath = '/auth/selecionar-perfil'
const ESPERA_MS = 600

// Ícones do original (SVG próprios, recuperados como recurso visual).
const IconeProfessor = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="40" height="40" aria-hidden focusable="false">
    <path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z" />
    <path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.71 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286.921.304 1.83.634 2.726.99v1.27a1.5 1.5 0 0 0-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.66a6.727 6.727 0 0 0 .551-1.607 1.5 1.5 0 0 0 .14-2.67v-.645a48.549 48.549 0 0 1 3.44 1.667 2.25 2.25 0 0 0 2.12 0Z" />
  </svg>
)
const IconeAluno = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="40" height="40" aria-hidden focusable="false">
    <path fillRule="evenodd" clipRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" />
  </svg>
)
const Check = () => (
  <svg viewBox="0 0 20 20" fill="#fff" width="16" height="16" aria-hidden focusable="false">
    <path fillRule="evenodd" clipRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" />
  </svg>
)
const Carregando = () => (
  <svg className="sle-girando" viewBox="0 0 24 24" fill="none" width="20" height="20" aria-hidden focusable="false">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25" />
    <path fill="currentColor" opacity="0.75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
  </svg>
)

const perfis = [
  { id: 'professor', titulo: 'Professor', texto: 'Gerencie turmas, acompanhe o desempenho dos alunos e crie experiências de aprendizado.', Icone: IconeProfessor, destino: painelPath },
  { id: 'aluno', titulo: 'Aluno', texto: 'Acesse seus cursos, acompanhe seu progresso e explore novos conteúdos de aprendizado.', Icone: IconeAluno, destino: praticasPath },
] as const
type Perfil = (typeof perfis)[number]

export default function SelecaoPerfil() {
  const [escolha, setEscolha] = useState<Perfil | null>(null)
  const [entrando, setEntrando] = useState(false)
  const navigate = useNavigate()
  const espera = useRef<number>(0)
  useEffect(() => { document.documentElement.lang = 'pt-BR'; return () => window.clearTimeout(espera.current) }, [])
  const continuar = () => {
    if (!escolha) return
    setEntrando(true)
    espera.current = window.setTimeout(() => navigate(escolha.destino), ESPERA_MS)
  }
  return (
    <div className="smartlab-app sle-selecao">
      <div className="sle-selecao__topo"><img src={logoSenai} width={124} height={32} alt="SENAI" /></div>
      <main className="sle-selecao__corpo">
        <div className="sle-selecao__caixa" data-component="smartlab-selecao-perfil">
          <div className="sle-selecao__cabeca">
            <h1 className="sle-selecao__titulo">Como você quer <span>entrar?</span></h1>
            <p className="sle-selecao__texto">Selecione o perfil que melhor representa você nesta sessão.</p>
          </div>
          <div className="sle-selecao__perfis" role="radiogroup" aria-label="Perfil">
            {perfis.map((p) => {
              const ativo = escolha?.id === p.id
              return (
                <button key={p.id} type="button" role="radio" aria-checked={ativo} className={`sle-perfil sle-perfil--${p.id}${ativo ? ' is-escolhido' : ''}`} onClick={() => setEscolha(p)}>
                  <span className="sle-perfil__icone"><p.Icone /></span>
                  <span className="sle-perfil__textos">
                    <span className="sle-perfil__titulo">{p.titulo}</span>
                    <span className="sle-perfil__texto">{p.texto}</span>
                  </span>
                  {ativo && <span className="sle-perfil__check"><Check /></span>}
                </button>
              )
            })}
          </div>
          <button type="button" className="sle-continuar" disabled={!escolha || entrando} aria-busy={entrando || undefined} onClick={continuar}>
            {entrando ? <><Carregando /><span className="smartlab-sr">Entrando...</span></> : 'Continuar'}
          </button>
          <p className="sle-selecao__nota">Você pode trocar de perfil a qualquer momento nas configurações.</p>
        </div>
      </main>
    </div>
  )
}
