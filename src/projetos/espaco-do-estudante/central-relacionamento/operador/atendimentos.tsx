import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IconTransmissao from '~icons/material-symbols/info-outline-rounded'
import { rotasCentral } from '../rotas'
import { useDR } from '../dr'
import { avisarCentral } from '../componentes/feedback-central'
import IconNova from '~icons/material-symbols/add-rounded'
import { AbasM3 } from '../../design-system/componentes/abas-m3'
import { DialogoSucesso } from '../../design-system/componentes/assinaturas'
import { BarraBusca } from '../../design-system/componentes/busca-educaui'
import { BotaoCheio, BotaoContorno, IconFiltro } from '../../design-system/componentes/desempenho-conteudo'
import { AreaMensagensVazia, CampoMensagemDesktop, ModalConfirmarDesktop, TituloListaConversas } from '../../design-system/componentes/mensagens-desktop'
import { ItemMensagemCentral } from '../../design-system/componentes/mensagens-lista'
import { CabecalhoChatOperador, ListaMensagens } from '../componentes/chat'
import { filtroAtivo, filtroPadrao, ModalFiltroConversas, type FiltroConversas } from '../componentes/filtro-conversas'
import { GavetaDetalhes, GavetaHistorico } from '../componentes/gavetas'
import { GavetaIniciarConversa, type EnvioConversa } from '../componentes/iniciar-conversa'
import { GavetaTransferir } from '../componentes/transferir-conversa'
import { TelaCentral } from '../componentes/tela-central'
import { conversasOperador, identificacaoDe, secaoDe, secoesConversa, situacaoDe, type ConversaOperador, type SecaoConversa, type SetorAtendimento } from '../dados/conversas'
import { unidadeDe } from '../dados/unidades'
import { assumiu, mensagensIniciais, novoId, operadorAtual, type MensagemAtendimento, type NovaMensagem } from '../dados/mensagens'

// Atendimentos do Operador (app real: operador/operador_atendimento_screen.dart, widgets/barra_lateral_widget.dart e chat/operador_chat_screen.dart;
// homolog /operador/atendimentos).
// Barra lateral branca com a largura do app (542px numa tela de 1440, proporcional, entre 432 e 542): busca "Buscar conversa" (com Cancelar),
// abas Em atendimento, Em fila (contagem) e Resolvidas, título CONVERSAS (RESULTADOS ao buscar) com o botão Filtrar, a lista e "Iniciar conversa".
// À direita, a área do chat (fundo cinza, 32/24 de margem): sem conversa aberta, "Nenhuma conversa selecionada"; com conversa, cartão branco com
// o cabeçalho (ações pelo status), as mensagens e o campo (imagem, PDF, texto e enviar; desativado fora de "em atendimento").
// Ações simuladas: Assumir (modal "Atendimento assumido!", a conversa vai para Em atendimento já aberta), Finalizar (confirmação; vira
// "Encerramento solicitado", o campo trava e entra o evento "Formulário de Finalização enviado"), enviar mensagem, Filtrar, Histórico e Detalhes.
// Iniciar conversa (gaveta em 2 etapas; ao enviar, "Mensagens enviadas!" e uma conversa nova por destinatário, a primeira aberta) e
// Transferência (gaveta; ao salvar, aviso "Conversa transferida" e a conversa sai da lista do operador).

const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const hoje = '2026-12-15'
/** Chave de ordenação do "quando" (só hora = hoje; senão dd/mm/aaaa hh:mm). */
const chaveQuando = (q: string) => { if (!q.includes('/')) return `${hoje} ${q}`; const [d, h] = q.split(' '); const [dd, mm, aa] = d.split('/'); return `${aa}-${mm}-${dd} ${h ?? ''}` }
const agora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

function CampoBusca({ valor, onChange }: { valor: string; onChange: (v: string) => void }) {
  const [foco, setFoco] = useState(false)
  const cancelar = () => { onChange(''); setFoco(false); (document.activeElement as HTMLElement | null)?.blur() }
  return <div className="flex items-center gap-4" onFocus={() => setFoco(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFoco(false) }}>
    <BarraBusca valor={valor} onChange={onChange} placeholder="Buscar conversa" className="h-10 flex-1" />
    {(foco || valor) && <button type="button" onClick={cancelar} className="shrink-0 rounded-full px-4 py-1.5 text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none hover:bg-[var(--edu-p-100)] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">Cancelar</button>}
  </div>
}

export default function AtendimentosOperador() {
  const navigate = useNavigate()
  const dr = useDR()
  const [conversas, setConversas] = useState<ConversaOperador[]>(conversasOperador)
  const [mensagens, setMensagens] = useState<Record<number, MensagemAtendimento[]>>(() => Object.fromEntries(conversasOperador.map((c) => [c.id, mensagensIniciais(c)])))
  const [secao, setSecao] = useState<SecaoConversa>('em-atendimento')
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState<FiltroConversas>(filtroPadrao)
  const [aberta, setAberta] = useState<number | null>(null)
  const [texto, setTexto] = useState('')
  const [modal, setModal] = useState<'filtro' | 'finalizar' | 'assumido' | 'enviadas' | null>(null)
  const [gaveta, setGaveta] = useState<'detalhes' | 'historico' | 'transferir' | 'iniciar' | null>(null)
  const buscando = busca.trim() !== ''
  const conversa = conversas.find((c) => c.id === aberta) ?? null
  const totalEmFila = conversas.filter((c) => secaoDe(c.status) === 'em-fila').length
  const lista = useMemo(() => {
    const l = conversas.filter((c) => secaoDe(c.status) === secao
      && (!buscando || normalizar(c.solicitante).includes(normalizar(busca.trim())))
      && (filtro.setor === 'todos' || c.setor === filtro.setor)
      && (filtro.entidade === 'todas' || c.entidade === filtro.entidade)
      && (filtro.unidade === 'todas' || unidadeDe(c.id) === filtro.unidade))
    if (filtro.ordenar === 'padrao') return l
    return [...l].sort((a, b) => filtro.ordenar === 'recentes' ? chaveQuando(b.quando).localeCompare(chaveQuando(a.quando)) : chaveQuando(a.quando).localeCompare(chaveQuando(b.quando)))
  }, [conversas, secao, busca, buscando, filtro])
  const abas = secoesConversa.map((s) => ({ ...s, contador: s.id === 'em-fila' ? totalEmFila : undefined }))

  const atualizar = (id: number, mudanca: Partial<ConversaOperador>, nova?: NovaMensagem) => {
    setConversas((cs) => cs.map((c) => c.id === id ? { ...c, ...mudanca } : c))
    if (nova) setMensagens((ms) => ({ ...ms, [id]: [...(ms[id] ?? []), { ...nova, id: novoId(), dia: 'Hoje' } as MensagemAtendimento] }))
  }
  const abrir = (id: number | null) => { setAberta(id); setTexto(''); setGaveta(null) }
  const assumir = () => {
    if (!conversa) return
    atualizar(conversa.id, { status: 'em_atendimento', quando: agora(), naoLidas: undefined }, { tipo: 'evento', evento: 'atendimentoAssumido', texto: assumiu(operadorAtual.nome, conversa.setor) })
    setSecao('em-atendimento')
    setModal('assumido')
  }
  const finalizar = () => {
    if (conversa) atualizar(conversa.id, { status: 'encerramento_solicitado', quando: agora() }, { tipo: 'evento', evento: 'atendimentoFinalizado' })
    setModal(null)
  }
  const enviar = () => {
    if (!conversa || !texto.trim()) return
    atualizar(conversa.id, { quando: agora(), mensagem: texto.trim() }, { tipo: 'texto', de: 'operador', nome: operadorAtual.nome, setor: conversa.setor, eu: true, texto: texto.trim(), hora: agora() })
    setTexto('')
  }
  const iniciarConversa = (e: EnvioConversa) => {
    const base = Math.max(...conversas.map((c) => c.id)) + 1
    const hora = agora()
    const novas: ConversaOperador[] = e.destinatarios.map(({ destinatario }, i) => ({ id: base + i, solicitante: destinatario.nome, setor: e.setor, entidade: 'SENAI', mensagem: e.mensagem, status: 'em_atendimento', quando: hora }))
    setConversas((cs) => [...novas, ...cs])
    setMensagens((ms) => ({ ...ms, ...Object.fromEntries(novas.map((c) => [c.id, [
      { id: novoId(), dia: 'Hoje', tipo: 'evento', evento: 'atendimentoIniciado' },
      { id: novoId(), dia: 'Hoje', tipo: 'texto', de: 'operador', nome: operadorAtual.nome, setor: e.setor, eu: true, texto: e.mensagem, hora },
    ] satisfies MensagemAtendimento[]])) }))
    setGaveta(null)
    setSecao('em-atendimento')
    setAberta(novas[0].id)
    setModal('enviadas')
  }
  const transferir = (setor: SetorAtendimento) => {
    if (!conversa) return
    setConversas((cs) => cs.filter((c) => c.id !== conversa.id))
    abrir(null)
    avisarCentral({ tipo: 'positivo', titulo: 'Conversa transferida!', texto: `O chamado foi enviado para a fila do setor ${setor}.` })
  }
  const podeEscrever = conversa?.status === 'em_atendimento' || conversa?.status === 'aguardando_retorno'

  return <TelaCentral ativo="atendimentos" subperfil="operador">
    <aside aria-label="Conversas" className="flex w-[clamp(432px,37.6vw,542px)] shrink-0 flex-col bg-white">
      <div className="px-4 pt-6 pb-2"><CampoBusca valor={busca} onChange={setBusca} /></div>
      <AbasM3 abas={abas} valor={secao} onChange={(id) => { setSecao(id as SecaoConversa); abrir(null) }} rolavel rotulo="Seções de conversas" className="bg-white" />
      <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
        <div className="flex items-center justify-between gap-4 px-4 pt-4 pb-1">
          <TituloListaConversas titulo={buscando ? 'Resultados' : 'Conversas'} numero={lista.length} semRecuo />
          <BotaoContorno icone={<IconFiltro aria-hidden />} onClick={() => setModal('filtro')} className={filtroAtivo(filtro) ? 'border-[var(--edu-p-600)]' : undefined}>Filtrar</BotaoContorno>
        </div>
        {lista.length === 0
          ? <p className="px-4 py-6 text-center text-sm leading-5 text-[#444655]">{buscando || filtroAtivo(filtro) ? 'Nenhuma conversa encontrada' : 'Nenhuma conversa nesta seção'}</p>
          : lista.map((c) => <ItemMensagemCentral key={c.id} desktop nome={c.solicitante} protocolo={dr ? `${identificacaoDe(c)} • ${unidadeDe(c.id)}` : identificacaoDe(c)} assunto={c.mensagem} situacao={situacaoDe(c)} hora={c.quando} naoLidas={c.naoLidas} selecionada={aberta === c.id}
            onClick={() => { abrir(c.id); if (c.naoLidas) atualizar(c.id, { naoLidas: undefined }) }} />)}
      </div>
      <div className="flex gap-3 border-t border-[#E1E7F8] px-4 pt-6 pb-5">
        <BotaoCheio onClick={() => setGaveta('iniciar')} className="min-w-0 flex-1 gap-1 whitespace-nowrap [&_svg]:size-[18px]"><IconNova aria-hidden />Iniciar conversa</BotaoCheio>
        <BotaoContorno icone={<IconTransmissao aria-hidden />} onClick={() => navigate(rotasCentral.operadorTransmissoes)} className="min-w-0 flex-1 whitespace-nowrap">Lista de transmissão</BotaoContorno>
      </div>
    </aside>
    <main className="flex min-w-0 flex-1 flex-col px-8 py-6">
      {conversa
        ? <section aria-label={`Atendimento #${conversa.id}`} className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl bg-white">
          <CabecalhoChatOperador conversa={conversa} onVoltar={() => abrir(null)} onAssumir={assumir} onFinalizar={() => setModal('finalizar')}
            onTransferir={() => setGaveta('transferir')} onHistorico={() => setGaveta('historico')} onDetalhes={() => setGaveta('detalhes')} />
          <ListaMensagens key={conversa.id} mensagens={mensagens[conversa.id] ?? []} className="mx-2" />
          <CampoMensagemDesktop valor={texto} onChange={setTexto} onEnviar={enviar} anexos={['imagem', 'pdf']} desativado={!podeEscrever} envioDesativado={!texto.trim()} />
        </section>
        : <AreaMensagensVazia ilustracao="vazio-conversa" />}
    </main>
    <ModalFiltroConversas dr={dr} aberto={modal === 'filtro'} valor={filtro} onFechar={() => setModal(null)} onAplicar={(f) => { setFiltro(f); setModal(null) }} />
    <ModalConfirmarDesktop estreito aberto={modal === 'finalizar'} titulo="Deseja solicitar a finalização do atendimento?" texto="Você tem certeza que quer finalizar o atendimento?" rotuloConfirmar="Finalizar" onFechar={() => setModal(null)} onConfirmar={finalizar} />
    <DialogoSucesso aberto={modal === 'assumido'} onFechar={() => setModal(null)} titulo="Atendimento assumido!" botaoOk />
    <DialogoSucesso aberto={modal === 'enviadas'} onFechar={() => setModal(null)} titulo="Mensagens enviadas!" botaoOk />
    <GavetaIniciarConversa aberto={gaveta === 'iniciar'} onFechar={() => setGaveta(null)} onEnviar={iniciarConversa} />
    <GavetaTransferir dr={dr} conversa={gaveta === 'transferir' ? conversa : null} onFechar={() => setGaveta(null)} onTransferir={transferir} />
    <GavetaDetalhes conversa={gaveta === 'detalhes' ? conversa : null} onFechar={() => setGaveta(null)} />
    <GavetaHistorico aberto={gaveta === 'historico'} mensagens={conversa ? mensagens[conversa.id] ?? [] : []} onFechar={() => setGaveta(null)} />
  </TelaCentral>
}
