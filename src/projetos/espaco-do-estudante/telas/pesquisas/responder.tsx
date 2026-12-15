import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { EtapaPesquisa } from './etapa'
import { DialogoCentral } from '../../design-system/componentes/assinaturas'
import { BotaoCheio, BotaoContorno } from '../../design-system/componentes/desempenho-conteudo'
import { BarraPesquisa, CabecalhoPesquisa, CampoTextoPesquisa, ConclusaoPesquisa, PerguntaEmojis, PerguntaOpcoes, PerguntaTexto, TituloSecaoPesquisa } from '../../design-system/componentes/pesquisas'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { enviarPesquisa, pesquisas, questionarios, respondida, responder, tituloTopo, useEstadoPesquisas } from './dados'

// Responder a pesquisa (Figma ↳ Estudante › Pesquisas de satisfação: SENAI passo 1 7340 / "Salvando..." 7361, passo 2
// 7383, Pesquisa de Entrada 7429), o diálogo "Enviar feedback" (7633) e a Conclusão (7457).
// Endereço: /pesquisas-satisfacao/responder?pesquisa=…&passo=1. Cada resposta fica no rascunho (a lista mostra
// "Em andamento") e o topo mostra "Salvando..." por um instante. Próximo/enviar só liberam com as perguntas do passo
// respondidas (o "Detalhe sua resposta" é opcional). Voltar do topo sai pela direita para a lista; Cancelar no diálogo
// volta à lista (Figma); Enviar abre a Conclusão (entra pela direita).
export default function ResponderPesquisa() {
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const estado = useEstadoPesquisas()
  const pesquisa = pesquisas.find((p) => p.id === params.get('pesquisa') && questionarios[p.id]) ?? pesquisas.find((p) => p.id === 'satisfacao-senai')!
  const passos = questionarios[pesquisa.id]
  const indice = Math.min(Math.max(Number(params.get('passo') ?? 1), 1), passos.length) - 1
  const passo = passos[indice]
  const respostas = estado[pesquisa.id]?.respostas ?? {}
  const completo = passo.perguntas.every((q) => respondida(q, respostas))
  const total = passos.flatMap((p) => p.perguntas).length
  const feitas = passos.flatMap((p) => p.perguntas).filter((q) => respondida(q, respostas)).length
  const [salvando, setSalvando] = useState(false)
  const [enviar, setEnviar] = useState(false)
  const tempo = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(tempo.current), [])
  const rolagem = useRef<HTMLDivElement>(null)
  const marcar = (id: string, valor: string) => {
    responder(pesquisa.id, id, valor)
    setSalvando(true)
    clearTimeout(tempo.current)
    tempo.current = setTimeout(() => setSalvando(false), 900)
  }
  const irPara = (n: number, tipo: 'entrar' | 'sair') => navegar(`${rotasEstudante.pesquisasResponder}?pesquisa=${pesquisa.id}&passo=${n}`, tipo, { replace: true })
  useEffect(() => { // passo novo começa do topo
    for (let e = rolagem.current?.parentElement; e; e = e.parentElement) if (e.scrollHeight > e.clientHeight && /(auto|scroll)/.test(getComputedStyle(e).overflowY)) { e.scrollTop = 0; break }
  }, [indice])
  const voltarLista = () => navegar(rotasEstudante.pesquisas, 'sair')
  return <>
    <EtapaPesquisa conteudoClassName="bg-white"
      rodape={<BarraPesquisa progresso={total ? (feitas / total) * 100 : 0} onAnterior={indice > 0 ? () => irPara(indice, 'sair') : undefined}
        proximoDesativado={!completo} onProximo={() => (indice < passos.length - 1 ? irPara(indice + 2, 'entrar') : setEnviar(true))} />}>
      <CabecalhoPesquisa titulo={tituloTopo(pesquisa)} situacao={salvando ? 'Salvando...' : 'Em rascunho'} onVoltar={voltarLista} />
      <div ref={rolagem} className="flex flex-col gap-6 px-4 py-3 pb-6">
        <TituloSecaoPesquisa titulo={passo.titulo} subtitulo={passo.subtitulo} guia={passo.guia} />
        <div className="flex flex-col gap-2">
          {passo.perguntas.map((q) => q.tipo === 'emojis'
            ? <PerguntaEmojis key={q.id} pergunta={q.texto} valor={respostas[q.id]} onChange={(v) => marcar(q.id, v)} />
            : q.tipo === 'opcoes'
              ? <PerguntaOpcoes key={q.id} pergunta={q.texto} opcoes={q.opcoes ?? []} valor={respostas[q.id]} onChange={(v) => marcar(q.id, v)}
                  detalhe={q.detalhe && <CampoTextoPesquisa rotulo={`${q.texto} Detalhe sua resposta`} placeholder="Detalhe sua resposta" valor={respostas[`${q.id}-detalhe`] ?? ''} onChange={(v) => marcar(`${q.id}-detalhe`, v)} />} />
              : <PerguntaTexto key={q.id} pergunta={q.texto} valor={respostas[q.id] ?? ''} onChange={(v) => marcar(q.id, v)} />)}
        </div>
      </div>
    <DialogoCentral aberto={enviar} onFechar={() => setEnviar(false)} titulo="Enviar feedback">
      <DialogPrimitive.Description className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Você confirma o envio das suas respostas para a pesquisa?</DialogPrimitive.Description>
      <div className="flex flex-col gap-2">
        <BotaoCheio className="w-full" onClick={() => { setEnviar(false); enviarPesquisa(pesquisa.id); navegar(`${rotasEstudante.pesquisasConcluida}?pesquisa=${pesquisa.id}`, 'entrar', { replace: true }) }}>Enviar</BotaoCheio>
        <BotaoContorno className="w-full !text-[#D41F1F]" onClick={() => { setEnviar(false); voltarLista() }}>Cancelar</BotaoContorno>
      </div>
    </DialogoCentral>
    </EtapaPesquisa>
  </>
}

/** Conclusão (7457): "Obrigado(a) pelo feedback!" com a data e a hora do envio; Sair volta à lista (sai pela direita). */
export function PesquisaConcluida() {
  const navegar = useNavegarComTransicao()
  const [agora] = useState(() => new Date())
  const z = (n: number) => String(n).padStart(2, '0')
  return <>
    <EtapaPesquisa conteudoClassName="bg-white">
      <ConclusaoPesquisa titulo="Obrigado(a) pelo feedback!" texto="Sua resposta foi enviada!" resumo="Pesquisas e Feedback"
        linhas={[['Data', `${z(agora.getDate())}/${z(agora.getMonth() + 1)}/${agora.getFullYear()}`], ['Hora', `${z(agora.getHours())}:${z(agora.getMinutes())} horas`]]}
        onSair={() => navegar(rotasEstudante.pesquisas, 'sair', { replace: true })} />
    </EtapaPesquisa>
  </>
}
