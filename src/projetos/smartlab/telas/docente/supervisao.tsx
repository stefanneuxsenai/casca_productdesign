import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Bell, Calendar, ChevronDown, ChevronLeft, ChevronRight, CircleX, Play, PowerOff, Timer, TriangleAlert, Wrench, ZoomIn, ZoomOut } from '../../icones'
import { useScreenStatus } from '@/hooks/use-screen-status'
import avatar from '../estudante/assets/avatar.svg'
import { Moldura } from '../estudante/layout'
import { Gaveta, Seletor } from '../estudante/ui'
import { blocosDaTurma, gabarito, historicoDoLab, iniciais, laboratorios, maquinasDoLab, praticasDaTurma, rotuloTurma, turmaPorId, alunosDaTurma, desempenho, type Bloco } from './dados'
import { Barra, CartaoOcorrencia, GabaritoEtapas, Paginacao, Visor, paginar } from './ui'

// DOC-002, supervisão do laboratório. Fonte: docs/smartlab-hml/docente/telas/DOC-002.md.
// Ícones dos contadores e das ocorrências: equivalentes Lucide (os SVG próprios do original não foram recuperados).
export const supervisaoPath = '/supervisao/:id'

function SeletorTurma({ turmas, valor, onChange }: { turmas: string[]; valor: string | null; onChange: (t: string) => void }) {
  const [aberto, setAberto] = useState(false)
  const raiz = useRef<HTMLDivElement>(null)
  useEffect(() => { if (!aberto) return; const f = (e: PointerEvent) => { if (!raiz.current?.contains(e.target as Node)) setAberto(false) }; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setAberto(false) }; document.addEventListener('pointerdown', f); document.addEventListener('keydown', k); return () => { document.removeEventListener('pointerdown', f); document.removeEventListener('keydown', k) } }, [aberto])
  return (
    <div ref={raiz} className="sld-turma" data-component="smartlab-seletor-turma">
      <button type="button" className="sld-turma__botao" aria-haspopup="listbox" aria-expanded={aberto} disabled={!turmas.length} onClick={() => setAberto((a) => !a)}>
        <span>{valor ? rotuloTurma(turmaPorId(valor)) : 'Selecione uma turma'}</span><ChevronDown aria-hidden size={16} />
      </button>
      {aberto && <ul className="sld-turma__lista" role="listbox" aria-label="Turma">{turmas.map((t) => <li key={t} role="option" aria-selected={t === valor} tabIndex={0} className={t === valor ? 'is-sel' : ''} onClick={() => { onChange(t); setAberto(false) }} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChange(t); setAberto(false) } }}>{`${turmaPorId(t).curso} - ${turmaPorId(t).codigo.split(' - ')[1]} ${turmaPorId(t).periodo}`}</li>)}</ul>}
    </div>
  )
}

function BlocoMaquina({ b, compacto, onAbrir }: { b: Bloco; compacto: boolean; onAbrir: () => void }) {
  const peca = b.pratica.pecas[b.etapa - 1]
  return (
    <button type="button" className={`sld-bloco${compacto ? ' is-compacto' : ''}`} onClick={onAbrir} data-component="smartlab-bloco-maquina" aria-label={`${b.tipo === 'torno' ? 'Torno Mecânico' : 'Fresa Mecânica'}, ${b.aluno.nome}, ${b.status}`}>
      <span className="sld-bloco__topo">
        <span><strong>{b.tipo === 'torno' ? 'Torno Mecânico' : 'Fresa Mecânica'}</strong><span>Nenhuma máquina alocada</span></span>
        {!compacto && <span className={`sld-selo${b.status === 'Pausado' ? ' is-vermelho' : ''}`}>{b.status}</span>}
      </span>
      <span className="sld-bloco__pessoa"><img src={avatar} alt="" width={32} height={32} /><span>{!compacto && <span>{b.pratica.titulo}</span>}<strong>{b.aluno.nome}</strong></span></span>
      {!compacto && <>
        <span className="sld-bloco__etapa"><span className="sld-bloco__num">{b.etapa}</span>{peca.nome}</span>
        <span className="sld-bloco__rodape"><span className="sld-cronometro"><Timer aria-hidden size={18} />{b.tempo ?? '-'}</span><span className="sld-bloco__passo">Passo <strong>{b.passo}</strong></span></span>
      </>}
    </button>
  )
}

function GavetaMaquina({ b, onFechar }: { b: Bloco | null; onFechar: () => void }) {
  const [visao, setVisao] = useState<'ocorrencias' | 'sensores'>('ocorrencias')
  const [aba, setAba] = useState<string>('todas')
  useEffect(() => { setVisao('ocorrencias'); setAba('todas') }, [b])
  const peca = b ? b.pratica.pecas[b.etapa - 1] : null
  const lista = b ? b.ocorrencias.filter((o) => aba === 'todas' || o.peca === aba) : []
  return (
    <Gaveta titulo="Máquina" aberto={!!b} onFechar={onFechar}>
      {b && peca && <div className="sld-gav">
        <div className="sld-gav__pessoa"><span className="sld-iniciais">{iniciais(b.aluno.nome)}</span><span><span className="sld-gav__desc">{b.pratica.titulo}</span><strong>{b.aluno.nome}</strong></span></div>
        <div className="sld-gav__peca">
          <div className="sld-gav__peca-topo"><span><Wrench aria-hidden size={20} /><strong>{peca.nome}</strong></span>{b.ocorrencias.length > 0 && <span className="sld-selo is-vermelho">Erro detectado</span>}</div>
          {b.tempos.length > 0 && <div className="sld-gav__tempos"><p>Tempo de atividade</p>
            {b.tempos.map((t, i) => { const atual = i === b.tempos.length - 1; return <div key={i} className="sld-gav__tempo"><span>Passo {'ABCDEFG'[i]}</span>{atual ? <span className="sld-cronometro"><Timer aria-hidden size={18} />{t}</span> : <span className="sld-gav__t">{t}</span>}</div> })}
          </div>}
        </div>
        <div className="sld-segmentado" role="group" aria-label="Visualização">
          <button type="button" aria-pressed={visao === 'ocorrencias'} className={visao === 'ocorrencias' ? 'is-ativo' : ''} onClick={() => setVisao('ocorrencias')}><TriangleAlert aria-hidden size={16} />Histórico de Ocorrências</button>
          <button type="button" aria-pressed={visao === 'sensores'} className={visao === 'sensores' ? 'is-ativo' : ''} onClick={() => setVisao('sensores')}><Play aria-hidden size={16} />Sensores da Máquina</button>
        </div>
        {visao === 'sensores' ? <p className="sld-vazio">Nenhuma máquina alocada para {b.aluno.nome}</p> : <>
          <div className="sld-abas-etapa" role="tablist" aria-label="Peças">
            {['todas', ...b.pratica.pecas.map((p) => p.nome)].map((k) => <button key={k} type="button" role="tab" aria-selected={aba === k} className={aba === k ? 'is-ativa' : ''} onClick={() => setAba(k)}>{k === 'todas' ? 'Todas' : `Peça - ${k}`}</button>)}
          </div>
          <div className="sld-lista">{lista.map((o) => <CartaoOcorrencia key={o.id} o={o} comPasso />)}</div>
        </>}
      </div>}
    </Gaveta>
  )
}

function GavetaHistorico({ aberto, onFechar, labId, turmasLab }: { aberto: boolean; onFechar: () => void; labId: string; turmasLab: string[] }) {
  const todos = useMemo(() => historicoDoLab(labId), [labId])
  const [maq, setMaq] = useState<string | null>(null)
  const [tur, setTur] = useState<string | null>(null)
  const [data, setData] = useState('')
  const [pag, setPag] = useState(1)
  const iso = (d: string) => d.split('/').reverse().join('-')
  const lista = todos.filter((h) => (!maq || maq === 'todas' || h.maquina === maq) && (!tur || tur === 'todas' || h.turma === tur) && (!data || iso(h.data) >= data))
  useEffect(() => setPag(1), [maq, tur, data])
  return (
    <Gaveta titulo="Histórico da Máquina" aberto={aberto} onFechar={onFechar}>
      <div className="sld-gav">
        <div className="sld-hist__filtros">
          <Seletor rotulo="Máquina" opcoes={[{ valor: 'todas', rotulo: 'Todas' }, ...maquinasDoLab.map((m) => ({ valor: m, rotulo: m }))]} valor={maq} onChange={setMaq} />
          <Seletor rotulo="Turma" opcoes={[{ valor: 'todas', rotulo: 'Todas' }, ...turmasLab.map((t) => ({ valor: t, rotulo: `${turmaPorId(t).curso} - ${turmaPorId(t).codigo.split(' - ')[1]}` }))]} valor={tur} onChange={setTur} />
          <label className="sld-data"><span>Data Inicial</span><span className="sld-data__campo"><input type="date" value={data} onChange={(e) => setData(e.target.value)} /></span></label>
        </div>
        <div className="sld-lista">{paginar(lista, pag, 100).map((h) => (
          <article key={h.id} className="sld-hist">
            <div className="sld-hist__topo"><strong>{h.tipo === 'torno' ? 'Torno Mecânico' : 'Fresa Mecânica'}</strong><span>#{h.maquina}</span></div>
            <div className="sld-hist__registro"><strong>{h.aluno.nome}</strong><span className="sld-selo"><Calendar aria-hidden size={16} />{h.data}</span></div>
          </article>
        ))}</div>
        <Paginacao pagina={pag} total={Math.ceil(lista.length / 100)} onChange={setPag} />
      </div>
    </Gaveta>
  )
}

function GavetaGabarito({ aberto, onFechar, turmasLab, turmaAtual }: { aberto: boolean; onFechar: () => void; turmasLab: string[]; turmaAtual: string }) {
  const [turma, setTurma] = useState(turmaAtual)
  useEffect(() => setTurma(turmaAtual), [turmaAtual])
  const praticas = praticasDaTurma(turma)
  const [pi, setPi] = useState(0)
  useEffect(() => setPi(0), [turma])
  const [visor, setVisor] = useState<number | null>(null)
  const p = praticas[Math.min(pi, praticas.length - 1)]
  const d = desempenho(p.id, turma)
  return (
    <>
      <Gaveta titulo="Gabarito da SOTAP" aberto={aberto} onFechar={onFechar}>
        <div className="sld-gav">
          <div className="sld-rolagem" role="tablist" aria-label="Práticas">{praticas.map((x, i) => <button key={x.id} type="button" role="tab" aria-selected={i === pi} className={i === pi ? 'is-ativa' : ''} onClick={() => setPi(i)}>{`SOTAP${String(i + 1).padStart(2, '0')} - ${x.titulo}`}</button>)}</div>
          <div className="sld-chips" role="group" aria-label="Turmas">{turmasLab.map((t) => <button key={t} type="button" aria-pressed={t === turma} className={t === turma ? 'is-ativo' : ''} onClick={() => setTurma(t)}>{`${turmaPorId(t).codigo} - ${turmaPorId(t).periodo}`}</button>)}</div>
          <div className="sld-gab__resumo">
            <div className="sld-gab__img">{p.pecas[0].passos[0].imagem ? <img src={p.pecas[0].passos[0].imagem} alt="" /> : <span className="sld-gab__semimg" />}<button type="button" className="smartlab-passo__ampliar" aria-label="Ampliar desenho técnico" onClick={() => setVisor(0)}><ZoomIn aria-hidden size={16} /></button></div>
            <div className="sld-gab__info"><strong>{p.titulo}</strong><Barra valor={d.progresso} /><span><Wrench aria-hidden size={16} />{p.tipoMaquina === 'torno' ? 'Torno Mecânico' : 'Fresa Mecânica'}</span><span className="sld-gab__curso">{turmaPorId(turma).curso}<small>{alunosDaTurma(turma).length} estudantes</small></span></div>
          </div>
          <GabaritoEtapas pratica={p} itens={gabarito[p.tipoMaquina]} onDesenho={(e) => setVisor(e)} />
        </div>
      </Gaveta>
      <Visor aberto={visor !== null} onFechar={() => setVisor(null)} pratica={p} peca={visor ?? 0} />
    </>
  )
}

export default function Supervisao() {
  const { id = '' } = useParams()
  const lab = laboratorios.find((l) => l.id === id)
  const cenario = useScreenStatus()
  const [turma, setTurma] = useState<string | null>(lab?.turmas[0] ?? null)
  const [compacto, setCompacto] = useState(false)
  const [central, setCentral] = useState(false)
  const [pagCentral, setPagCentral] = useState(1)
  const [gaveta, setGaveta] = useState<'historico' | 'gabarito' | null>(null)
  const [bloco, setBloco] = useState<Bloco | null>(null)
  useEffect(() => { setTurma(lab?.turmas[0] ?? null); setBloco(null); setGaveta(null) }, [lab])
  useEffect(() => { setCentral(cenario === 'central'); setCompacto(cenario === 'compacto'); setGaveta(cenario === 'historico' ? 'historico' : cenario === 'gabarito' ? 'gabarito' : null) }, [cenario])
  const blocos = useMemo(() => (lab && turma ? blocosDaTurma(lab.id, turma) : []), [lab, turma])
  useEffect(() => { if (cenario === 'maquina' && blocos.length) setBloco(blocos.find((b) => b.status === 'Pausado') ?? blocos[0]) }, [cenario, blocos])
  if (!lab) return <Navigate to="/inicio" replace />
  const ocorrencias = blocos.flatMap((b) => b.ocorrencias)
  // Contadores: como observado, sem máquina alocada todos os blocos contam como "Inativas" e os demais ficam em 0.
  const contadores = [{ r: 'Em andamento', v: 0, Ic: Play, c: 'azul' }, { r: 'Em alerta', v: 0, Ic: TriangleAlert, c: 'laranja' }, { r: 'Erros', v: 0, Ic: CircleX, c: 'vermelho' }, { r: 'Inativas', v: blocos.length, Ic: PowerOff, c: 'marinho' }]

  return (
    <Moldura perfil="docente">
      <div className="smartlab-pagina sld-sup">
        <div className="sld-sup__topo">
          <div className="sld-sup__titulo"><Link to="/inicio" className="smartlab-voltar" aria-label="Voltar para o Painel do Docente"><ArrowLeft aria-hidden size={16} /></Link><h1 className="smartlab-titulo">{lab.nome}</h1></div>
          <div className="sld-acoes" data-component="smartlab-barra-acoes-supervisao">
            <SeletorTurma turmas={lab.turmas} valor={turma} onChange={setTurma} />
            <button type="button" className="smartlab-botao-secundario" onClick={() => setGaveta('historico')}>Histórico de Máquina</button>
            <button type="button" className="smartlab-botao-secundario" onClick={() => setGaveta('gabarito')}>Gabarito</button>
          </div>
        </div>
        {!turma ? <p className="sld-vazio sld-sup__vazio">Nenhuma turma vinculada</p> : <>
          <div className="sld-contadores">{contadores.map(({ r, v, Ic, c }) => <div key={r} className="sld-contador" data-component="smartlab-contador"><span className={`sld-contador__icone is-${c}`}><Ic aria-hidden size={18} /></span><span><span className="sld-contador__rotulo">{r}</span><strong>{v}</strong></span></div>)}</div>
          <div className="sld-sup__corpo">
            <div className="sld-mapa" data-component="smartlab-mapa-maquinas">
              <div className="sld-zoom" role="group" aria-label="Zoom do mapa">
                <button type="button" aria-label="Aumentar zoom" disabled={!compacto} onClick={() => setCompacto(false)}><ZoomIn aria-hidden size={24} /></button>
                <button type="button" aria-label="Diminuir zoom" disabled={compacto} onClick={() => setCompacto(true)}><ZoomOut aria-hidden size={24} /></button>
              </div>
              <div className={`sld-mapa__blocos${compacto ? ' is-compacto' : ''}`}>{blocos.map((b) => <BlocoMaquina key={b.id} b={b} compacto={compacto} onAbrir={() => setBloco(b)} />)}</div>
            </div>
            <aside className={`sld-central${central ? ' is-aberta' : ''}`} data-component="smartlab-central-ocorrencias">
              {central ? <>
                <button type="button" className="sld-central__recolher" aria-label="Recolher Central de ocorrências" aria-expanded="true" onClick={() => setCentral(false)}><ChevronRight aria-hidden size={20} /></button>
                <div className="sld-central__painel">
                  <h2><Bell aria-hidden size={24} />Central de ocorrências</h2>
                  <div className="sld-central__lista">{paginar(ocorrencias, pagCentral, 10).map((o) => <CartaoOcorrencia key={o.id} o={o} />)}{!ocorrencias.length && <p className="sld-vazio">Nenhuma ocorrência registrada.</p>}</div>
                  <Paginacao pagina={pagCentral} total={Math.ceil(ocorrencias.length / 10)} onChange={setPagCentral} />
                </div>
              </> : <button type="button" className="sld-central__faixa" aria-expanded="false" onClick={() => setCentral(true)}><ChevronLeft aria-hidden size={24} /><span>Central de ocorrências</span></button>}
            </aside>
          </div>
        </>}
      </div>
      <GavetaMaquina b={bloco} onFechar={() => setBloco(null)} />
      <GavetaHistorico aberto={gaveta === 'historico'} onFechar={() => setGaveta(null)} labId={lab.id} turmasLab={lab.turmas} />
      {turma && <GavetaGabarito aberto={gaveta === 'gabarito'} onFechar={() => setGaveta(null)} turmasLab={lab.turmas} turmaAtual={turma} />}
    </Moldura>
  )
}
