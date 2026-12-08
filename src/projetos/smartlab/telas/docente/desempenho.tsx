import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CircleAlert, Maximize2, Search, Users } from '../../icones'
import { Moldura } from '../estudante/layout'
import { Desenho } from '../estudante/desenho'
import { desempenho, desempenhoAluno, gabarito, iniciais, praticasDocente, turmas } from './dados'
import { Barra, GabaritoEtapas, MapaCalor, Visor } from './ui'

// DOC-003 e DOC-004. Fonte: docs/smartlab-hml/docente/telas/DOC-003.md e DOC-004.md.
export const desempenhoTurmaPath = '/situacao-aprendizagem/:pratica/turma/:turma/desempenho'
export const desempenhoAlunoPath = '/pratica-estudante/:id/desempenho'

function Voltar({ titulo }: { titulo: string }) {
  const navigate = useNavigate()
  return <div className="sld-des__topo"><button type="button" className="smartlab-voltar" aria-label="Voltar" onClick={() => navigate(-1)}><ArrowLeft aria-hidden size={16} /></button><h1 className="sld-des__titulo">{titulo}</h1></div>
}

function Imagem({ src, peca, onAmpliar }: { src?: string; peca: string; onAmpliar: () => void }) {
  return <div className="sld-des__img">{src ? <img src={src} alt="Desenho técnico da prática" /> : <Desenho peca={peca} />}<button type="button" className="smartlab-passo__ampliar" aria-label="Ampliar desenho técnico" onClick={onAmpliar}><Maximize2 aria-hidden size={16} /></button></div>
}

export function DesempenhoTurma() {
  const { pratica = '', turma = '' } = useParams()
  const [busca, setBusca] = useState('')
  const [visor, setVisor] = useState<number | null>(null)
  if (!praticasDocente.some((p) => p.id === pratica) || !turmas.some((t) => t.id === turma)) return <Navigate to="/inicio" replace />
  const d = desempenho(pratica, turma)
  const lista = d.alunos.filter((a) => a.nome.toLowerCase().includes(busca.trim().toLowerCase()))
  return (
    <Moldura perfil="docente">
      <div className="smartlab-pagina">
        <Voltar titulo={d.pratica.titulo} />
        <div className="sld-des">
          <div className="sld-des__esq">
            <div className="sld-des__resumo">
              <div className="sld-des__status"><p>Status geral da turma na SOTAP</p><Barra valor={d.progresso} cor="#f5631a" /></div>
              <div className="sld-des__turma"><p>{d.turma.curso} - {d.turma.codigo.split(' - ')[1]}</p><span className="sld-des__qtd"><Users aria-hidden size={16} />{d.alunos.length} alunos</span></div>
              <Imagem src={d.pratica.pecas[0].passos[0].imagem} peca={d.pratica.pecas[0].nome} onAmpliar={() => setVisor(0)} />
            </div>
          </div>
          <div className="sld-des__dir">
            <MapaCalor titulo="Desempenho da Turma por Etapa e Passo" subtitulo="Percentual da turma com erros nos passos de cada etapa" linhas={d.linhas} maxPassos={d.maxPassos} />
            <section className="sld-cartao" aria-labelledby="sld-erros"><h3 id="sld-erros" className="sld-cartao__titulo">Erros frequentes</h3>
              <div className="sld-erros">{d.erros.map((e) => <div key={e.texto} className="sld-erro"><span className="sld-erro__texto"><CircleAlert aria-hidden size={24} /><strong>{e.texto}</strong><span>{e.qtd}</span></span><span className="sld-erro__peca">Peça - {e.peca}</span></div>)}</div>
            </section>
            <section className="sld-cartao" aria-labelledby="sld-gab"><h3 id="sld-gab" className="sld-cartao__titulo">Gabarito</h3><GabaritoEtapas pratica={d.pratica} itens={gabarito[d.pratica.tipoMaquina]} onDesenho={(e) => setVisor(e)} /></section>
            <section className="sld-cartao" aria-labelledby="sld-alunos">
              <div className="sld-alunos__topo"><h3 id="sld-alunos" className="sld-cartao__titulo">Alunos no laboratório</h3><label className="sld-busca"><input type="text" placeholder="Buscar" aria-label="Buscar aluno" value={busca} onChange={(e) => setBusca(e.target.value)} /><Search aria-hidden size={20} /></label></div>
              <div className="sld-alunos">{lista.map((a) => (
                <Link key={a.id} to={`/pratica-estudante/${a.id}-${d.pratica.id}/desempenho`} className="sld-aluno" data-component="smartlab-cartao-aluno">
                  <span className="sld-aluno__avatar"><span className="sld-iniciais">{iniciais(a.nome)}</span><span className="sld-aluno__ponto" aria-hidden /></span><span className="sld-aluno__nome">{a.nome}</span>
                </Link>
              ))}</div>
            </section>
          </div>
        </div>
      </div>
      <Visor aberto={visor !== null} onFechar={() => setVisor(null)} pratica={d.pratica} peca={visor ?? 0} />
    </Moldura>
  )
}

export function DesempenhoAluno() {
  const { id = '' } = useParams()
  const [visor, setVisor] = useState<number | null>(null)
  const d = desempenhoAluno(id)
  if (!d) return <Navigate to="/inicio" replace />
  return (
    <Moldura perfil="docente">
      <div className="smartlab-pagina">
        <div className="sld-des">
          <div className="sld-des__esq">
            <div className="sld-des__resumo sld-des__resumo--aluno">
              <div className="sld-gav__pessoa"><span className="sld-iniciais">{iniciais(d.aluno.nome)}</span><span><span className="sld-gav__desc">{d.turma.codigo}</span><strong>{d.aluno.nome}</strong></span></div>
              <div className="sld-des__cartao"><p className="sld-forte">Progresso da SOTAP</p><Barra valor={d.progresso} /></div>
              <div className="sld-des__cartao"><p className="sld-forte">Etapas</p>
                {d.etapas.map((e) => <div key={e.nome} className="sld-etapa-aluno"><div className="sld-etapa-aluno__topo"><strong>{e.nome}</strong><span>Passos: {e.passos}</span></div><div className="sld-etapa-aluno__linha"><span>Passo atual</span><span className="sld-selo">{e.atual}</span><div className="sld-barra__trilha"><div style={{ width: `${e.concluido}%` }} /></div><small>{e.concluido.toFixed(2)}% concluídos</small></div></div>)}
              </div>
            </div>
          </div>
          <div className="sld-des__dir">
            <MapaCalor titulo="Desempenho do Estudante por Etapa e Passo" subtitulo="Percentual de erros do estudante nos passos de cada etapa" linhas={d.linhas} maxPassos={d.maxPassos} />
            <GabaritoEtapas pratica={d.pratica} itens={gabarito[d.pratica.tipoMaquina]} onDesenho={(e) => setVisor(e)} />
          </div>
        </div>
      </div>
      <Visor aberto={visor !== null} onFechar={() => setVisor(null)} pratica={d.pratica} peca={visor ?? 0} />
    </Moldura>
  )
}
