import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, ChevronDown, ChevronLeft, Info, Lock, Maximize2 } from '../../icones'
import iconeProgresso from './assets/icone-progresso.svg'
import iconeDesenho from './assets/icone-desenho-tecnico.svg'
import iconeIniciar from './assets/icone-iniciar-passos.svg'
import iconeConquistas from './assets/icone-conquistas.svg'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { maquinasPorTipo, praticas, resumirDescricao, type Pratica } from './dados'
import { associarMaquina, definirConexao, finalizarPasso, iniciarPassos, posicao, situacao, useSessao } from './sessao'
import { Moldura } from './layout'
import { Gaveta, Modal, Seletor } from './ui'
import { Desenho } from './desenho'

// EST-002, detalhe e execução da prática. Fonte: docs/smartlab-hml/estudante/telas/EST-002.md.
// Observado: modal de máquina, seletor, barra de ações, abas (com bloqueio), etapa, passo, marcadores, botões
// laterais e o conteúdo da gaveta "Seu progresso". SIMULADO (não observado): associar a máquina, conexão,
// iniciar e finalizar passos, troca de aba concluída, conteúdo de "Desenho técnico" e da "Calculadora".
export const praticaPath = '/praticas/:id'

// Calculadora simples (SIMULADA: o botão existe no original, o conteúdo não foi observado).
function Calculadora() {
  const [expr, setExpr] = useState('')
  const [res, setRes] = useState('')
  const calcular = () => {
    if (!/^[\d+\-*/., ()]+$/.test(expr)) { setRes('Expressão inválida'); return }
    try { const v = Function(`"use strict"; return (${expr.replace(/,/g, '.')})`)() as number; setRes(Number.isFinite(v) ? String(Math.round(v * 1e6) / 1e6).replace('.', ',') : 'Expressão inválida') } catch { setRes('Expressão inválida') }
  }
  const teclas = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', ',', '(', ')', '+']
  return (
    <div className="smartlab-calc">
      <output className="smartlab-calc__visor" aria-live="polite"><span>{expr || '0'}</span><strong>{res}</strong></output>
      <div className="smartlab-calc__teclas">
        {teclas.map((t) => <button key={t} type="button" onClick={() => setExpr((e) => e + t)}>{t}</button>)}
        <button type="button" onClick={() => { setExpr(''); setRes('') }}>C</button>
        <button type="button" className="is-igual" onClick={calcular}>=</button>
      </div>
    </div>
  )
}

function Marcadores({ pratica, peca, passoAtual, concluidosPeca }: { pratica: Pratica; peca: number; passoAtual: number; concluidosPeca: number }) {
  const lista = pratica.pecas[peca].passos
  return (
    <ol className="smartlab-marcadores" aria-label="Passos da etapa">
      {lista.map((p, i) => {
        const feito = i < concluidosPeca, atual = i === passoAtual && !feito
        return (
          <li key={p.letra} className="smartlab-marcadores__item">
            {i > 0 && <span className="smartlab-marcadores__pontos" aria-hidden><i /><i /><i /></span>}
            <span className={`smartlab-marcador${atual ? ' is-atual' : ''}${feito ? ' is-feito' : ''}`} aria-current={atual ? 'step' : undefined}>
              {atual ? <span className="smartlab-marcador__miolo" /> : feito ? <Check aria-hidden size={18} /> : p.letra}
              <span className="smartlab-sr">{`Passo ${p.letra}${feito ? ', concluído' : atual ? ', atual' : ''}`}</span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export default function PraticaDetalhe() {
  const { id } = useParams()
  const pratica = praticas.find((p) => p.id === id)
  const sessao = useSessao()
  const cenario = useScreenStatus()
  const [modalMaquina, setModalMaquina] = useState(false)
  const [escolha, setEscolha] = useState<string | null>(null)
  const [gaveta, setGaveta] = useState<'progresso' | 'desenho' | 'calculadora' | null>(null)
  const [descricaoAberta, setDescricaoAberta] = useState(false)
  const [abaVista, setAbaVista] = useState<number | null>(null)

  // Estados escolhidos no seletor da Casca (só em memória).
  useEffect(() => {
    if (!pratica) return
    setGaveta(cenario === 'progresso' ? 'progresso' : null)
    setModalMaquina(cenario === 'selecao')
    if (cenario === 'associada' || cenario === 'conectada' || cenario === 'execucao') associarMaquina(maquinasPorTipo[pratica.tipoMaquina][0])
    if (cenario === 'conectada' || cenario === 'execucao') definirConexao(true)
    if (cenario === 'execucao') iniciarPassos(pratica.id)
    if (cenario === 'sem-maquina') { associarMaquina(''); definirConexao(false) }
  }, [cenario, pratica])
  useEffect(() => { setAbaVista(null); setDescricaoAberta(false) }, [id])

  const s = useMemo(() => (pratica ? situacao(pratica, sessao) : null), [pratica, sessao])
  if (!pratica || !s) return <Navigate to="/praticas" replace />
  const maquinaOk = !!sessao.maquina && maquinasPorTipo[pratica.tipoMaquina].includes(sessao.maquina)
  const pos = posicao(pratica, s.concluidos)
  const finalizada = s.status === 'finalizada'
  const abaAtual = abaVista ?? pos.peca
  const peca = pratica.pecas[abaAtual]
  const inicioPeca = pratica.pecas.slice(0, abaAtual).reduce((n, x) => n + x.passos.length, 0)
  const concluidosPeca = Math.max(0, Math.min(peca.passos.length, s.concluidos - inicioPeca))
  const passoIndice = abaAtual === pos.peca && !finalizada ? pos.passo : Math.min(concluidosPeca, peca.passos.length - 1)
  const passo = peca.passos[passoIndice]
  const naPecaAtual = abaAtual === pos.peca && !finalizada
  const resumo = resumirDescricao(pratica.descricao)
  const podeFinalizar = naPecaAtual && s.emExecucao && maquinaOk
  // Simulação em memória: a associação não é gravada em lugar nenhum.
  const confirmarMaquina = () => { if (escolha) associarMaquina(escolha); setModalMaquina(false) }

  return (
    <Moldura>
      <div className="smartlab-pagina smartlab-pratica">
        <div className="smartlab-pratica__topo">
          <Link to="/praticas" className="smartlab-voltar" aria-label="Voltar para Práticas Técnicas"><ArrowLeft aria-hidden size={16} /></Link>
          <div className="smartlab-pratica__cabeca">
            <h1 className="smartlab-titulo">{pratica.titulo}</h1>
            <p className="smartlab-descricao">
              {descricaoAberta || !resumo ? pratica.descricao : <>{resumo} <span aria-hidden>...</span></>}
              {resumo && <button type="button" className="smartlab-descricao__mais" aria-expanded={descricaoAberta} onClick={() => setDescricaoAberta((a) => !a)}>{descricaoAberta ? 'menos' : '...mais'}</button>}
            </p>
          </div>
          <div className="smartlab-acoes" data-component="smartlab-barra-acoes">
            <button type="button" className="smartlab-acoes__maquina" onClick={() => { setEscolha(maquinaOk ? sessao.maquina : null); setModalMaquina(true) }}>
              <span className={`smartlab-ponto${maquinaOk && sessao.conectada ? ' is-ligado' : ''}`} aria-hidden />
              <span>{maquinaOk ? sessao.maquina : 'Selecione uma máquina'}</span>
              <ChevronDown aria-hidden size={24} />
            </button>
            <button type="button" className="smartlab-botao-secundario" onClick={() => setGaveta('progresso')}><img src={iconeProgresso} width={24} height={24} alt="" />Progresso</button>
            <button type="button" className="smartlab-botao-secundario" onClick={() => setGaveta('desenho')}><img src={iconeDesenho} width={24} height={24} alt="" />Desenho técnico</button>
          </div>
        </div>

        <div className="smartlab-pratica__corpo">
            <nav className="smartlab-abas" role="tablist" aria-label="Peças da prática" data-component="smartlab-abas-pecas">
              {pratica.pecas.map((p, i) => {
                const fim = pratica.pecas.slice(0, i + 1).reduce((n, x) => n + x.passos.length, 0)
                const feita = s.concluidos >= fim
                const atual = i === pos.peca && !finalizada
                const liberada = feita || atual
                return (
                  <span key={p.nome} className="smartlab-abas__grupo">
                    {i > 0 && <span className="smartlab-abas__linha" aria-hidden />}
                    <button type="button" role="tab" aria-selected={i === abaAtual} aria-disabled={!liberada} tabIndex={i === abaAtual ? 0 : -1}
                      className={`smartlab-aba${i === abaAtual ? ' is-selecionada' : ''}${liberada ? '' : ' is-bloqueada'}${feita ? ' is-feita' : ''}`}
                      onClick={() => { if (liberada) setAbaVista(i === pos.peca ? null : i) }}>
                      {liberada ? <span className="smartlab-aba__numero" aria-hidden>{feita && i !== abaAtual ? <Check size={12} /> : i + 1}</span> : <Lock aria-hidden size={14} />}
                      <span>{p.nome}</span>
                    </button>
                  </span>
                )
              })}
            </nav>

          <div className="smartlab-pratica__conteudo">
            <section className="smartlab-etapa" role="tabpanel" aria-label={peca.nome} data-component="smartlab-etapa">
              <div className="smartlab-etapa__topo">
                <div>
                  <h2 className="smartlab-etapa__titulo">Etapa {abaAtual + 1} - Passo a Passo</h2>
                  <p className="smartlab-etapa__atividade">{peca.atividade}</p>
                </div>
                <span className={`smartlab-conexao${maquinaOk && sessao.conectada ? ' is-conectada' : ''}`}><span className="smartlab-conexao__ponto" aria-hidden />{maquinaOk && sessao.conectada ? 'Máquina conectada' : 'Máquina desconectada'}</span>
                <button type="button" className="smartlab-botao-secundario smartlab-iniciar" disabled={!naPecaAtual || s.emExecucao || !maquinaOk} onClick={() => iniciarPassos(pratica.id)}><img src={iconeIniciar} width={24} height={24} alt="" />Iniciar passos</button>
              </div>
              <div className="smartlab-passo" data-component="smartlab-passo">
                <div className="smartlab-passo__imagem">
                  {passo.imagem ? <img className="smartlab-passo__foto" src={passo.imagem} alt={`Desenho técnico do passo ${passo.letra}: ${passo.titulo}`} /> : <Desenho peca={peca.nome} />}
                  <button type="button" className="smartlab-passo__ampliar" aria-label="Ampliar desenho técnico" onClick={() => setGaveta('desenho')}><Maximize2 aria-hidden size={16} /></button>
                </div>
                <div className="smartlab-passo__texto">
                  <h3>Passo {passo.letra}</h3>
                  <p>{passo.titulo}</p>
                  <p>{passo.instrucao}</p>
                </div>
              </div>
              <div className="smartlab-etapa__rodape">
                <Marcadores pratica={pratica} peca={abaAtual} passoAtual={passoIndice} concluidosPeca={concluidosPeca} />
                <button type="button" className="smartlab-botao-primario" disabled={!podeFinalizar} onClick={() => finalizarPasso(pratica)}>Finalizar passo</button>
              </div>
              {finalizada && <p className="smartlab-etapa__fim" role="status">Prática finalizada: todos os passos foram concluídos.</p>}
            </section>
          <div className="smartlab-laterais">
            <button type="button" className="smartlab-lateral is-longo" onClick={() => setGaveta('desenho')}><ChevronLeft aria-hidden size={24} /><span>Desenho Técnico e Central de Dúvidas</span></button>
            <button type="button" className="smartlab-lateral" onClick={() => setGaveta('calculadora')}><ChevronLeft aria-hidden size={24} /><span>Calculadora</span></button>
          </div>
          </div>
        </div>
      </div>

      {/* Gaveta "Seu progresso": textos e estrutura observados no documento do original. */}
      <Gaveta titulo="Seu progresso" aberto={gaveta === 'progresso'} onFechar={() => setGaveta(null)}>
        <p className="smartlab-gaveta__texto">Última sessão: {s.ultimaSessao ?? 'Não informado'}</p>
        <div className="smartlab-gaveta__bloco">
          <div className="smartlab-gaveta__cartao smartlab-barra">
            <div className="smartlab-barra__trilha" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s.progresso)} aria-label="Progresso da prática"><div style={{ width: `${s.progresso}%` }} /></div>
            <p>{Math.round(s.progresso)}%</p>
          </div>
          <div className="smartlab-gaveta__linha"><p>Pontos de Atenção</p><p>00</p></div>
          <div className="smartlab-gaveta__cartao"><p>Nenhum ponto de atenção encontrado!</p></div>
        </div>
        <div className="smartlab-conquistas">
          <span className="smartlab-conquistas__titulo"><img src={iconeConquistas} width={42} height={42} alt="" />Suas conquistas</span>
          <p>Você ainda não possui conquistas.</p>
        </div>
      </Gaveta>
      <Gaveta titulo="Desenho técnico" aberto={gaveta === 'desenho'} onFechar={() => setGaveta(null)}>
        <div className="smartlab-gaveta__desenho">{passo.imagem ? <img className="smartlab-passo__foto" src={passo.imagem} alt={`Desenho técnico do passo ${passo.letra}`} /> : <Desenho peca={peca.nome} />}</div>
        <ol className="smartlab-gaveta__passos">{peca.passos.map((p) => <li key={p.letra}><strong>Passo {p.letra}</strong> {p.titulo}</li>)}</ol>
      </Gaveta>
      <Gaveta titulo="Calculadora" aberto={gaveta === 'calculadora'} onFechar={() => setGaveta(null)}><Calculadora /></Gaveta>

      {/* Modal bloqueante (observado): sem fechar e sem Esc enquanto não houver máquina. */}
      <Modal titulo="Nenhuma máquina associada" aberto={!maquinaOk && !modalMaquina} bloqueante className="smartlab-modal--aviso"
        icone={<Info aria-hidden className="smartlab-modal__icone" size={32} />}>
        <p className="smartlab-modal__texto">Você precisa selecionar uma máquina antes de iniciar a prática. Utilize o seletor de máquina no cabeçalho para associar uma máquina a este dispositivo.</p>
        <div className="smartlab-modal__acoes"><button type="button" className="smartlab-botao-primario" onClick={() => { setEscolha(null); setModalMaquina(true) }}>Selecionar máquina</button></div>
      </Modal>
      <Modal titulo="Selecione qual maquina você está!" aberto={modalMaquina} bloqueante={!maquinaOk} onFechar={() => setModalMaquina(false)} className="smartlab-modal--maquina">
        <Seletor rotulo="Máquina" className="smartlab-modal__seletor" opcoes={maquinasPorTipo[pratica.tipoMaquina].map((m) => ({ valor: m, rotulo: m }))} valor={escolha} onChange={setEscolha} />
        <button type="button" className="smartlab-botao-primario smartlab-modal__salvar" disabled={!escolha} onClick={confirmarMaquina}>Salvar</button>
      </Modal>
    </Moldura>
  )
}
