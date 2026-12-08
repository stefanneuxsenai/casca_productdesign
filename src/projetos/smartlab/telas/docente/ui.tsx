import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Maximize2, X } from '../../icones'
import type { Celula, ItemGabarito, Ocorrencia } from './dados'
import type { Pratica } from '../estudante/dados'
import { Desenho } from '../estudante/desenho'

// Componentes exclusivos do Docente (docs/smartlab-hml/docente/componentes.md).

// Paginação: botões de 40 px; atual com borda 2 px #164194; anterior/próxima com chevron.
export function Paginacao({ pagina, total, onChange }: { pagina: number; total: number; onChange: (p: number) => void }) {
  if (total <= 1) return null
  return (
    <nav className="sld-paginacao" aria-label="Paginação" data-component="smartlab-paginacao">
      <button type="button" aria-label="Página anterior" disabled={pagina === 1} onClick={() => onChange(pagina - 1)}><ChevronLeft aria-hidden size={18} /></button>
      {Array.from({ length: total }, (_, i) => i + 1).map((p) => <button key={p} type="button" aria-label={`Página ${p}`} aria-current={p === pagina ? 'page' : undefined} className={p === pagina ? 'is-atual' : ''} onClick={() => onChange(p)}>{p}</button>)}
      <button type="button" aria-label="Próxima página" disabled={pagina === total} onClick={() => onChange(pagina + 1)}><ChevronRight aria-hidden size={18} /></button>
    </nav>
  )
}
export const paginar = <T,>(lista: T[], pagina: number, tamanho: number) => lista.slice((pagina - 1) * tamanho, pagina * tamanho)

// Ocorrência: ícone por nível, título, tempo relativo, valor registrado (vermelho = erro, laranja = alerta),
// faixa esperada, aluno e peça.
export function CartaoOcorrencia({ o, comPasso = false }: { o: Ocorrencia; comPasso?: boolean }) {
  return (
    <article className="sld-ocorrencia" data-component="smartlab-ocorrencia">
      <div className="sld-ocorrencia__linha">
        <span className="sld-ocorrencia__titulo"><span className={`sld-ocorrencia__icone is-${o.nivel}`} aria-hidden />{o.titulo}</span>
        <span className="sld-ocorrencia__quando">{o.quando}</span>
      </div>
      <div className="sld-ocorrencia__linha">
        <span className={`sld-ocorrencia__valor is-${o.nivel}`}>{o.valor}</span>
        <span className="sld-ocorrencia__faixa">{o.faixa}</span>
      </div>
      <div className="sld-ocorrencia__linha sld-ocorrencia__rodape">
        {comPasso ? <span>{`Peça - ${o.peca}`}</span> : <span className="sld-ocorrencia__aluno"><svg aria-hidden viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 2v2" /><path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" /><path d="M8 2v2" /><circle cx="12" cy="11" r="3" /><rect x="3" y="4" width="18" height="18" rx="2" /></svg>{o.aluno}</span>}
        <span>{comPasso ? `Passo ${o.passo}` : `Peça - ${o.peca}`}</span>
      </div>
    </article>
  )
}

// Legenda e mapa de calor por etapa e passo. Os rótulos "Crítico", "Médio" e "Baixo Índice" foram lidos só
// pela forma (inicial e tamanho) na homologação: são inferência marcada em docs/smartlab-hml/docente.
const LEGENDA: [Celula['nivel'], string][] = [['critico', 'Crítico (>40%)'], ['medio', 'Médio (10–40%)'], ['baixo', 'Baixo Índice (<10%)'], ['nao-iniciado', 'Não Iniciado'], ['sem-passo', 'Sem passo']]
export function MapaCalor({ titulo, subtitulo, linhas, maxPassos }: { titulo: string; subtitulo: string; linhas: Celula[][]; maxPassos: number }) {
  return (
    <section className="sld-cartao sld-mapa-calor" data-component="smartlab-mapa-calor" aria-labelledby="sld-mapa-titulo">
      <h3 id="sld-mapa-titulo" className="sld-cartao__titulo">{titulo}</h3>
      <p className="sld-cartao__sub">{subtitulo}</p>
      <ul className="sld-legenda">{LEGENDA.map(([n, t]) => <li key={n}><span className={`sld-cor is-${n}`} aria-hidden />{t}</li>)}</ul>
      <div className="sld-mapa-calor__grade" role="table" aria-label={titulo} style={{ gridTemplateColumns: `100px repeat(${maxPassos}, 80px)` }}>
        {linhas.map((l, ei) => (
          <div key={ei} role="row" className="sld-mapa-calor__linha">
            <div role="rowheader" className="sld-mapa-calor__etapa">Etapa {ei + 1}</div>
            {l.map((c, pi) => <div key={pi} role="cell" className={`sld-celula is-${c.nivel}`} aria-label={`Etapa ${ei + 1}, passo ${'ABCDEFG'[pi]}: ${c.nivel === 'sem-passo' ? 'sem passo' : c.valor === null ? 'não iniciado' : c.valor.toFixed(2) + '%'}`}>{c.nivel === 'sem-passo' ? '' : `${(c.valor ?? 0).toFixed(2)}%`}</div>)}
          </div>
        ))}
        <div role="row" className="sld-mapa-calor__linha">
          <div role="rowheader" />
          {Array.from({ length: maxPassos }, (_, i) => <div key={i} role="columnheader" className="sld-mapa-calor__passo">{'ABCDEFG'[i]}</div>)}
        </div>
      </div>
    </section>
  )
}

// Visualizador em tela cheia ("Desenho Técnico Completo"). Observado: fundo escuro com desfoque; Esc não fecha.
// Correção de acessibilidade: foco no botão de fechar ao abrir.
export function Visor({ aberto, onFechar, pratica, peca }: { aberto: boolean; onFechar: () => void; pratica: Pratica; peca: number }) {
  const fechar = useRef<HTMLButtonElement>(null)
  useEffect(() => { if (aberto) fechar.current?.focus() }, [aberto])
  if (!aberto) return null
  const imagem = pratica.pecas[peca]?.passos[0]?.imagem
  return (
    <div className="sld-visor" role="dialog" aria-modal="true" aria-label="Desenho Técnico Completo" data-component="smartlab-visor">
      <div className="sld-visor__topo"><p>Desenho Técnico Completo</p><button ref={fechar} type="button" aria-label="Fechar" onClick={onFechar}><X aria-hidden size={24} /></button></div>
      <div className="sld-visor__imagem">{imagem ? <img src={imagem} alt="Desenho técnico" /> : <Desenho peca={pratica.pecas[peca]?.nome ?? ''} />}</div>
    </div>
  )
}

// Gabarito por etapa: abas "Etapa N" e seções sanfonadas por passo com a tabela "Referência (Esperado)".
export function GabaritoEtapas({ pratica, itens, onDesenho }: { pratica: Pratica; itens: ItemGabarito[]; onDesenho: (peca: number) => void }) {
  const [etapa, setEtapa] = useState(0)
  const [aberta, setAberta] = useState<string | null>(null)
  const peca = pratica.pecas[etapa]
  return (
    <div className="sld-gabarito" data-component="smartlab-gabarito">
      <div className="sld-abas-etapa" role="tablist" aria-label="Etapas">
        {pratica.pecas.map((_, i) => <button key={i} type="button" role="tab" aria-selected={i === etapa} className={i === etapa ? 'is-ativa' : ''} onClick={() => { setEtapa(i); setAberta(null) }}>Etapa {i + 1}</button>)}
      </div>
      <div role="tabpanel" className="sld-gabarito__painel">
        {peca.passos.map((p) => {
          const id = `${etapa}-${p.letra}`; const ab = aberta === id
          return (
            <section key={id} className="sld-secao">
              <h3><button type="button" aria-expanded={ab} onClick={() => setAberta(ab ? null : id)}>
                <span className="sld-secao__cabeca"><span className="sld-selo-passo">Passo {p.letra}</span><span className="sld-secao__texto">{p.titulo} {p.instrucao}</span></span>
                {ab ? <ChevronUp aria-hidden size={24} /> : <ChevronDown aria-hidden size={24} />}
              </button></h3>
              {ab && (
                <div role="region" className="sld-secao__corpo">
                  <table className="sld-tabela">
                    <thead><tr><th><button type="button" className="smartlab-botao-secundario" onClick={() => onDesenho(etapa)}><Maximize2 aria-hidden size={20} />Ver desenho técnico</button></th><th>Referência (Esperado)</th></tr></thead>
                    <tbody>{itens.map((it) => <tr key={it.item}><td>{it.item}</td><td><strong>{it.esperado}</strong>{it.unidade && <strong className="sld-tabela__unidade">{it.unidade}</strong>}</td></tr>)}</tbody>
                  </table>
                </div>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}

// Barra de progresso horizontal com percentual à direita.
export function Barra({ valor, cor }: { valor: number; cor?: string }) {
  return <div className="sld-barra"><div className="sld-barra__trilha" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(valor)}><div style={{ width: `${valor}%`, background: cor }} /></div><p>{Math.round(valor)}%</p></div>
}

export function Cartao({ children, className = '' }: { children: ReactNode; className?: string }) { return <section className={`sld-cartao ${className}`}>{children}</section> }
