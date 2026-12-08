import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { formatarProgresso, praticas, rotuloStatus, tiposDeMaquina, type Pratica, type StatusPratica, type TipoMaquina } from './dados'
import { situacao, useSessao } from './sessao'
import { Moldura } from './layout'
import { ProgressoCircular, Seletor } from './ui'

// EST-001, lista de práticas. Fonte: docs/smartlab-hml/estudante/telas/EST-001.md.
export const praticasPath = '/praticas'

type Filtros = { finalizadas: boolean; status: StatusPratica[]; tipo: 'todas' | TipoMaquina }
const semFiltro: Filtros = { finalizadas: false, status: [], tipo: 'todas' }
const dois = (n: number) => String(n).padStart(2, '0')

// Regras dos filtros. Observado: Disponíveis x Finalizadas separa a lista; cada botão de status filtra;
// o tipo filtra por máquina; os filtros se combinam. Com OS DOIS botões de status ativos, o original mostra
// a lista vazia: o resultado é reproduzido, mas a regra de negócio por trás dele não foi confirmada (D-02).
export function filtrar<T extends { pratica: Pratica; status: StatusPratica }>(lista: T[], f: Filtros): T[] {
  return lista.filter(({ pratica, status }) => {
    if (f.finalizadas !== (status === 'finalizada')) return false
    if (f.status.length === 2) return false
    if (f.status.length === 1 && status !== f.status[0]) return false
    return f.tipo === 'todas' || pratica.tipoMaquina === f.tipo
  })
}

function Cartao({ pratica, status, progresso }: { pratica: Pratica; status: StatusPratica; progresso: number }) {
  // O original é um div clicável fora da ordem do Tab; aqui o cartão é um link operável por teclado (D-03).
  return (
    <Link to={`/praticas/${pratica.id}`} className={`smartlab-cartao is-${status}`} data-component="smartlab-cartao-pratica">
      <div className="smartlab-cartao__textos">
        <div className="smartlab-cartao__apoio"><span className="smartlab-cartao__selo">{pratica.unidade}</span><span className="smartlab-cartao__selo">{pratica.turma}</span></div>
        <h3 className="smartlab-cartao__titulo">{pratica.titulo}</h3>
        <p className="smartlab-cartao__status">{rotuloStatus[status]}</p>
      </div>
      <div className="smartlab-cartao__progresso"><ProgressoCircular valor={progresso} rotulo={formatarProgresso(progresso)} /></div>
    </Link>
  )
}

function Esqueleto() {
  return <div className="smartlab-esqueleto" data-component="smartlab-esqueleto" role="status" aria-label="Carregando práticas">{Array.from({ length: 6 }, (_, i) => <div key={i} className="smartlab-esqueleto__bloco" />)}</div>
}

export default function PraticasTecnicas() {
  const sessao = useSessao()
  const cenario = useScreenStatus() // estados escolhidos no seletor da Casca
  const [f, setF] = useState<Filtros>(() => ({ ...semFiltro, finalizadas: cenario === 'finalizadas' }))
  const [carregando, setCarregando] = useState(true)
  const primeira = useRef(true)
  // Observado: cerca de 0,5 s de esqueleto a cada troca de filtro.
  useEffect(() => {
    if (cenario === 'carregando') { setCarregando(true); return }
    setCarregando(true)
    const t = window.setTimeout(() => setCarregando(false), primeira.current ? 600 : 500)
    primeira.current = false
    return () => window.clearTimeout(t)
  }, [f, cenario])
  useEffect(() => { setF({ ...semFiltro, finalizadas: cenario === 'finalizadas' }) }, [cenario])

  const base = useMemo(() => (cenario === 'vazio' ? [] : praticas).map((pratica) => ({ pratica, ...situacao(pratica, sessao) })), [sessao, cenario])
  const lista = filtrar(base, f)
  const alternarStatus = (s: StatusPratica) => setF((x) => ({ ...x, status: x.status.includes(s) ? x.status.filter((y) => y !== s) : [...x.status, s] }))

  return (
    <Moldura>
      <div className="smartlab-pagina">
        <h1 className="smartlab-titulo">Prática Técnica</h1>
        <h2 className="smartlab-subtitulo">Realize as práticas para testar seus conhecimentos e desenvolver novas competências</h2>
        <div className="smartlab-filtros" data-component="smartlab-filtros">
          <div className={`smartlab-alternancia${f.finalizadas ? ' is-direita' : ''}`} role="radiogroup" aria-label="Situação das práticas">
            <span className="smartlab-alternancia__indicador" aria-hidden />
            <button type="button" role="radio" aria-checked={!f.finalizadas} className={!f.finalizadas ? 'is-ativa' : ''} onClick={() => setF((x) => ({ ...x, finalizadas: false }))}>Disponíveis</button>
            <button type="button" role="radio" aria-checked={f.finalizadas} className={f.finalizadas ? 'is-ativa' : ''} onClick={() => setF((x) => ({ ...x, finalizadas: true }))}>Finalizadas</button>
          </div>
          <div className="smartlab-filtros__linha">
          <div className="smartlab-filtros__grupo" role="group" aria-labelledby="smartlab-rotulo-status">
            <span id="smartlab-rotulo-status" className="smartlab-filtros__rotulo">Status</span>
            <div className="smartlab-filtros__chips">
              {(['em-andamento', 'nao-iniciado'] as const).map((s) => (
                <button key={s} type="button" className={`smartlab-chip${f.status.includes(s) ? ' is-ativo' : ''}`} aria-pressed={f.status.includes(s)} onClick={() => alternarStatus(s)}>{rotuloStatus[s]}</button>
              ))}
            </div>
          </div>
          <Seletor rotulo="Tipo de Máquina" className="smartlab-filtros__tipo"
            opcoes={tiposDeMaquina.map((t) => ({ valor: t.valor, rotulo: t.rotulo }))}
            valor={f.tipo === 'todas' ? null : f.tipo}
            onChange={(v) => setF((x) => ({ ...x, tipo: v as Filtros['tipo'] }))} />
          <button type="button" className="smartlab-limpar" onClick={() => setF(semFiltro)}>Limpar filtros</button>
          </div>
        </div>
        <div className="smartlab-resultados" aria-live="polite">
          {carregando ? <Esqueleto /> : lista.length === 0 ? (
            <div className="smartlab-cartoes"><p className="smartlab-vazio" data-component="smartlab-estado-vazio">Nenhuma prática encontrada.</p></div>
          ) : (
            <>
              <p className="smartlab-contador">Exibindo {dois(lista.length)} de {dois(lista.length)}</p>
              <div className="smartlab-cartoes">{lista.map(({ pratica, status, progresso }) => <Cartao key={pratica.id} pratica={pratica} status={status} progresso={progresso} />)}</div>
            </>
          )}
        </div>
      </div>
    </Moldura>
  )
}
