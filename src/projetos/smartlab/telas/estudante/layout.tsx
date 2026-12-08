import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, ClipboardList, LogOut, Plus } from '../../icones'
import avatar from './assets/avatar.svg'
import logoSenai from './assets/logo-senai.svg'
import rodape1 from './assets/rodape-icone-1.svg'
import rodape2 from './assets/rodape-icone-2.svg'
import rodape3 from './assets/rodape-icone-3.svg'
import rodape4 from './assets/rodape-icone-4.svg'
import rodape5 from './assets/rodape-icone-5.svg'

// Recursos visuais originais (logotipo, ícones do rodapé e avatar genérico) recuperados da homologação por
// decisão do responsável em 17/11/2026. Ícones de interface: os mesmos ícones Lucide usados pelo original.

// Personas fictícias. O nome real exibido na homologação nunca é usado.
export const persona = { nome: 'Ana Beatriz Lima', email: 'ana.lima@aluno.exemplo.br', perfil: 'Estudante' }
export const personaDocente = { nome: 'Paulo Henrique Ramos', email: 'paulo.ramos@docente.exemplo.br', perfil: 'Docente' }
// Perfil da moldura: muda só a pessoa e o destino do logotipo e de "Práticas Técnicas" (observado: no Docente,
// os dois levam a /inicio). O Estudante continua com o comportamento de antes.
export type PerfilMoldura = 'estudante' | 'docente'
const PERFIS = { estudante: { pessoa: persona, inicio: '/praticas' }, docente: { pessoa: personaDocente, inicio: '/inicio' } }

// O original usa a imagem genérica /avatar.svg com o texto alternativo "User avatar"; aqui, o nome da persona.
function Avatar({ tamanho = 48, nome }: { tamanho?: number; nome: string }) {
  return <img className="smartlab-avatar" src={avatar} width={tamanho} height={tamanho} alt={`Foto de ${nome}`} />
}

// Painel do usuário, com a estrutura observada: pessoa, MENUS ("Práticas Técnicas"), OUTRAS CONTAS (só o botão
// "Adicionar outra conta") e "Sair". Observado: fecha com Esc; "Práticas Técnicas" na própria lista não muda a
// rota nem fecha o painel. "Adicionar outra conta" e "Sair" não têm efeito no protótipo (sem autenticação real).
function MenuUsuario({ perfil }: { perfil: PerfilMoldura }) {
  const { pessoa: persona, inicio } = PERFIS[perfil]
  const [aberto, setAberto] = useState(false)
  const raiz = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  useEffect(() => {
    if (!aberto) return
    const fora = (e: PointerEvent) => { if (!raiz.current?.contains(e.target as Node)) setAberto(false) }
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') { setAberto(false); raiz.current?.querySelector<HTMLButtonElement>('button')?.focus() } }
    document.addEventListener('pointerdown', fora); document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('pointerdown', fora); document.removeEventListener('keydown', tecla) }
  }, [aberto])
  return (
    <div ref={raiz} className="smartlab-usuario" data-component="smartlab-menu-usuario">
      <button type="button" className="smartlab-usuario__botao" aria-haspopup="true" aria-expanded={aberto} aria-controls="smartlab-painel-usuario" onClick={() => setAberto((a) => !a)}>
        <Avatar nome={persona.nome} />
        <span className="smartlab-usuario__textos"><span className="smartlab-usuario__nome">{persona.nome}</span><span className="smartlab-usuario__perfil">{persona.perfil}</span></span>
        <ChevronDown aria-hidden size={16} />
      </button>
      {aberto && (
        <div id="smartlab-painel-usuario" className="smartlab-usuario__painel">
          <header className="smartlab-usuario__pessoa">
            <Avatar nome={persona.nome} />
            <div>
              <h2>{persona.nome}</h2>
              <span className="smartlab-usuario__email">{persona.email}</span>
              <span className="smartlab-selo">{persona.perfil}</span>
            </div>
          </header>
          <section aria-labelledby="smartlab-menus">
            <h3 id="smartlab-menus" className="smartlab-usuario__secao">Menus</h3>
            <ul className="smartlab-usuario__menus">
              <li><button type="button" className="smartlab-usuario__item" onClick={() => navigate(inicio)}><ClipboardList aria-hidden size={24} /><span>Práticas Técnicas</span></button></li>
            </ul>
          </section>
          <section aria-labelledby="smartlab-outras">
            <h3 id="smartlab-outras" className="smartlab-usuario__secao">Outras contas</h3>
            <button type="button" className="smartlab-usuario__adicionar"><Plus aria-hidden size={16} /><span>Adicionar outra conta</span></button>
          </section>
          <section>
            <button type="button" className="smartlab-usuario__sair"><LogOut aria-hidden size={24} /><span>Sair</span></button>
          </section>
        </div>
      )}
    </div>
  )
}

export function Cabecalho({ perfil = 'estudante' }: { perfil?: PerfilMoldura }) {
  return (
    <header className="smartlab-cabecalho" data-component="smartlab-cabecalho">
      <Link to={PERFIS[perfil].inicio} className="smartlab-logo" aria-label={perfil === 'docente' ? 'Smart lab, ir para o Painel do Docente' : 'Smart lab, ir para Práticas Técnicas'}>Smart lab</Link>
      <MenuUsuario perfil={perfil} />
    </header>
  )
}

// Rodapé: logotipo SENAI e cinco ícones (originais), linha em gradiente, copyright e três itens sem link
// (como no original: não têm destino nem recebem foco).
const icones = [rodape1, rodape2, rodape3, rodape4, rodape5]
export function Rodape() {
  return (
    <footer className="smartlab-rodape" data-component="smartlab-rodape">
      <div className="smartlab-rodape__linha">
        <img src={logoSenai} width={124} height={32} alt="SENAI" />
        <div className="smartlab-rodape__icones">{icones.map((src, i) => <img key={i} src={src} width={35} height={34} alt="" />)}</div>
      </div>
      <div className="smartlab-rodape__divisor" aria-hidden />
      <div className="smartlab-rodape__linha">
        <p>Copyright © 2020 SENAI - Todos os direitos reservados</p>
        <ol className="smartlab-rodape__links"><li>Central de ajuda</li><li>Contato</li><li>Termos de uso e Política de privacidade</li></ol>
      </div>
    </footer>
  )
}

// Moldura das telas autenticadas: fundo em gradiente (observado: #fef1ee, #eef0f6, #fef1ee), cabeçalho e rodapé.
export function Moldura({ children, perfil = 'estudante' }: { children: ReactNode; perfil?: PerfilMoldura }) {
  useEffect(() => { document.documentElement.lang = 'pt-BR' }, [])
  return (
    <div className="smartlab-app">
      <Cabecalho perfil={perfil} />
      <main className="smartlab-main">{children}</main>
      <Rodape />
    </div>
  )
}
