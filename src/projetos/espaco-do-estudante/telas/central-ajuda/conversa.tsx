import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EtapaAjuda } from './etapa'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { BarraDuvidasTransmissao, BolhaMensagem, CabecalhoConversa, CampoLeitura, CampoMensagem, CartaoResolvido, FeedbackAtendimento, LinhaTempoAtendimento, MarcaConversa } from '../../design-system/componentes/central-ajuda-conversa'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { enviarFeedback, enviarMensagem, marcarLida, marcarNaoResolvido, useConversas, type Conversa as ConversaTipo } from './conversas'
// Conversa da Central de ajuda (Figma ↳ Central de Ajuda - Novo: aberta 49517, IA 49567, resolvida 49618, instituição 49721,
// transmissão 49749) e "Detalhes do atendimento" (49505, 49541, 49555, 49593, 49607, 49737). Abrir a conversa zera as
// mensagens novas; "Escrever mensagem" envia (azul, hora e ✓✓) e recebe uma resposta automática; a transmissão é só leitura.
// Resolvida: "Sim, resolvido" abre o Feedback (49772; nota 1 a 7 e comentário) e termina em "Atendimento Resolvido" (49685);`n// "Ainda não" mostra o aviso vermelho (49651) e escrever uma mensagem reabre o atendimento.
function useConversaDaRota() {
  const [params] = useSearchParams()
  const lista = useConversas()
  return lista.find((c) => c.id === params.get('id')) ?? lista[0]
}
const apoioCabecalho = (c: ConversaTipo) => (c.tipo === 'transmissao' ? c.setor : c.tipo === 'instituicao' ? `Atendimento #${c.numero}` : `#${c.numero} Atendimento`)
/** Iniciais do nome (primeira e ultima palavra): "Jorge Carvalho" vira "JC". */
const iniciaisDe = (nome: string) => { const p = nome.trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase() }
/** Atendente humano (Figma Top_Chat_Mobile): titulo "Atendente JC", setor logo abaixo e o avatar de atendente; transmissao mantem o cabecalho proprio. */
const cabecalhoDe = (c: ConversaTipo) => c.tipo !== 'transmissao' && c.atendente.avatar === 'pessoa'
  ? { avatar: 'atendimento' as const, titulo: `Atendente ${iniciaisDe(c.atendente.nome)}`, apoio: c.setor, atendente: true }
  : { avatar: c.avatarCabecalho, titulo: c.titulo, apoio: apoioCabecalho(c) }
export default function ConversaAjuda() {
  const navegar = useNavegarComTransicao()
  const c = useConversaDaRota()
  const fim = useRef<HTMLDivElement>(null)
  const [feedback, setFeedback] = useState(false)
  useEffect(() => { if (c) marcarLida(c.id) }, [c])
  const total = c?.itens.length ?? 0
  useEffect(() => {
    const rolavel = fim.current?.closest('[data-component="tela-mobile"]')?.firstElementChild as HTMLElement | null
    if (rolavel) rolavel.scrollTop = rolavel.scrollHeight
  }, [total, c?.resposta])
  if (!c) return null
  const transmissao = c.tipo === 'transmissao'
  const voltar = () => navegar(rotasEstudante.atendimento, 'sair')
  return <>
    <EtapaAjuda conteudoClassName="bg-[#F2F4F6]"
      rodape={transmissao ? <BarraDuvidasTransmissao onClick={() => navegar(rotasEstudante.ajudaContato, 'entrar')} /> : <CampoMensagem onEnviar={(t) => enviarMensagem(c.id, t)} />}>
      <CabecalhoConversa {...cabecalhoDe(c)} onVoltar={voltar} onDetalhes={transmissao ? undefined : () => navegar(`${rotasEstudante.atendimentoDetalhes}?id=${c.id}`, 'entrar')} />
      <div className="relative -mt-4 flex flex-col gap-4 rounded-t-2xl bg-[#F2F4F6] p-4">
        {c.itens.map((i) => i.tipo === 'marca'
          ? <MarcaConversa key={i.id} cor={i.cor}>{i.texto}</MarcaConversa>
          : <BolhaMensagem key={i.id} de={i.de} nome={i.nome} setor={i.setor} avatar={i.avatar} hora={i.hora}>
              {i.imagem ? <img src={i.imagem} alt="Reunião de pais" draggable={false} className="block w-[232px] rounded" /> : i.texto}
            </BolhaMensagem>)}
        {(c.status === 'resolvida' || c.resposta === 'sim') && <CartaoResolvido resposta={c.resposta} onSim={() => setFeedback(true)} onNao={() => marcarNaoResolvido(c.id)} />}
        <div ref={fim} />
      </div>
    <FeedbackAtendimento aberto={feedback} onFechar={() => setFeedback(false)} onEnviar={(n, t) => { enviarFeedback(c.id, n, t); setFeedback(false) }} />
    </EtapaAjuda>
  </>
}
/** Detalhes do atendimento (49505…): status da conversa em linha do tempo, assunto, setor e a mensagem inicial. */
export function DetalhesConversa() {
  const navegar = useNavegarComTransicao()
  const c = useConversaDaRota()
  if (!c) return null
  return <>
    <EtapaAjuda conteudoClassName="bg-white">
      <BarraTopoApp titulo="Detalhes do atendimento" cor="branca" onVoltar={() => navegar(`${rotasEstudante.atendimentoConversa}?id=${c.id}`, 'sair')} />
      <div className="flex flex-col gap-3 p-4">
        <LinhaTempoAtendimento etapas={c.etapas} />
        <CampoLeitura rotulo="Assunto" valor={c.assunto} />
        <CampoLeitura rotulo="Setor*" valor={c.setor} />
        <CampoLeitura rotulo="Mensagem" valor={c.mensagemInicial} alto />
      </div>
    </EtapaAjuda>
  </>
}
