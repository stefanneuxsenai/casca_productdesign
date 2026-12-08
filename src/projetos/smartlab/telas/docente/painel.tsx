import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { formatarProgresso, tiposDeMaquina, type TipoMaquina } from '../estudante/dados'
import { Moldura } from '../estudante/layout'
import { ProgressoCircular, Seletor } from '../estudante/ui'
import { laboratorios, paresDesempenho } from './dados'

// DOC-001, Painel do Docente. Fonte: docs/smartlab-hml/docente/telas/DOC-001.md.
export const painelPath = '/inicio'

type Status = 'em-andamento' | 'nao-iniciado'
type Filtros = { desempenho: boolean; status: Status[]; tipo: 'todas' | TipoMaquina }
const semFiltro: Filtros = { desempenho: false, status: [], tipo: 'todas' }
const dois = (n: number) => String(n).padStart(2, '0')

// Regra observada no Docente (diferente do Estudante): "Em andamento" filtra; "Não iniciado" sozinho não filtra;
// os dois juntos dão o mesmo que "Em andamento". Reproduzida como observada; a regra de negócio não foi confirmada.
export const aplicaStatus = (emAndamento: boolean, status: Status[]) => !status.includes('em-andamento') || emAndamento

export default function PainelDocente() {
  const cenario = useScreenStatus()
  const [f, setF] = useState<Filtros>(() => ({ ...semFiltro, desempenho: cenario === 'desempenho' }))
  useEffect(() => { setF({ ...semFiltro, desempenho: cenario === 'desempenho' }) }, [cenario])
  const alternar = (s: Status) => setF((x) => ({ ...x, status: x.status.includes(s) ? x.status.filter((y) => y !== s) : [...x.status, s] }))

  // Visão Supervisão: o tipo de máquina não muda a lista de laboratórios (efeito não observado na homologação).
  const labs = laboratorios.filter((l) => aplicaStatus(l.status === 'Em andamento', f.status))
  const pares = paresDesempenho.filter((p) => aplicaStatus(!!p.ultima, f.status) && (f.tipo === 'todas' || p.pratica.tipoMaquina === f.tipo))
  const total = f.desempenho ? pares.length : labs.length

  return (
    <Moldura perfil="docente">
      <div className="smartlab-pagina">
        <h1 className="smartlab-titulo">Painel do Docente</h1>
        <h2 className="smartlab-subtitulo">Realize a supervisão da pratica laboral e visualize o desempenho em cada SOTAP</h2>
        <div className="smartlab-filtros" data-component="smartlab-filtros">
          <div className={`smartlab-alternancia sld-alternancia${f.desempenho ? ' is-direita' : ''}`} role="radiogroup" aria-label="Visão do painel">
            <span className="smartlab-alternancia__indicador" aria-hidden />
            <button type="button" role="radio" aria-checked={!f.desempenho} onClick={() => setF((x) => ({ ...x, desempenho: false }))}>Supervisão de Prática</button>
            <button type="button" role="radio" aria-checked={f.desempenho} onClick={() => setF((x) => ({ ...x, desempenho: true }))}>Desempenho</button>
          </div>
          <div className="smartlab-filtros__linha">
            <div className="smartlab-filtros__grupo" role="group" aria-labelledby="sld-rotulo-status">
              <span id="sld-rotulo-status" className="smartlab-filtros__rotulo">Status</span>
              <div className="smartlab-filtros__chips">
                {([['em-andamento', 'Em andamento'], ['nao-iniciado', 'Não iniciado']] as const).map(([s, r]) => (
                  <button key={s} type="button" className={`smartlab-chip${f.status.includes(s) ? ' is-ativo' : ''}`} aria-pressed={f.status.includes(s)} onClick={() => alternar(s)}>{r}</button>
                ))}
              </div>
            </div>
            <Seletor rotulo="Máquina" className="smartlab-filtros__tipo" opcoes={tiposDeMaquina.map((t) => ({ valor: t.valor, rotulo: t.rotulo }))}
              valor={f.tipo === 'todas' ? null : f.tipo} onChange={(v) => setF((x) => ({ ...x, tipo: v as Filtros['tipo'] }))} />
            <button type="button" className="smartlab-limpar" onClick={() => setF((x) => ({ ...semFiltro, desempenho: x.desempenho }))}>Limpar filtros</button>
          </div>
        </div>
        <div className="smartlab-resultados" aria-live="polite">
          {total === 0 ? <div className="smartlab-cartoes"><p className="smartlab-vazio">Nenhuma prática encontrada.</p></div> : (
            <>
              <p className="smartlab-contador">Exibindo {dois(total)} de {dois(total)}</p>
              <div className="smartlab-cartoes">
                {f.desempenho ? pares.map(({ pratica, turma, progresso, ultima }) => (
                  <Link key={`${pratica.id}-${turma.id}`} to={`/situacao-aprendizagem/${pratica.id}/turma/${turma.id}/desempenho`} className="smartlab-cartao" data-component="smartlab-cartao-pratica">
                    <div className="smartlab-cartao__textos">
                      <div className="smartlab-cartao__apoio"><span className="smartlab-cartao__selo">{turma.unidade}</span><span className="smartlab-cartao__selo">{turma.codigo}</span></div>
                      <h3 className="smartlab-cartao__titulo">{pratica.titulo}</h3>
                      <p className="smartlab-cartao__status">{ultima ? `Última sessão em: ${ultima}` : 'Não iniciado'}</p>
                    </div>
                    <div className="smartlab-cartao__progresso"><ProgressoCircular valor={progresso} rotulo={formatarProgresso(progresso)} /></div>
                  </Link>
                )) : labs.map((l) => (
                  <Link key={l.id} to={`/supervisao/${l.id}`} className="sld-cartao-lab" data-component="smartlab-cartao-laboratorio">
                    <div className="sld-cartao-lab__textos"><h3>{l.nome}</h3><p>{l.status}</p></div>
                    <div className="smartlab-cartao__progresso"><ProgressoCircular valor={l.progresso} rotulo={formatarProgresso(l.progresso)} /></div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </Moldura>
  )
}
