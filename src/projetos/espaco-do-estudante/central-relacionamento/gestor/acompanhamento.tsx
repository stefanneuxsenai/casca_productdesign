import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import IconSetores from '~icons/material-symbols/list-alt-add-outline-rounded'
import IconGrupos from '~icons/material-symbols/info-outline-rounded'
import IconGerenciar from '~icons/material-symbols/settings-outline-rounded'
import IconAbaAtendimentos from '~icons/material-symbols/forum-rounded'
import IconAbaOperadores from '~icons/material-symbols/badge-rounded'
import { AbasM3 } from '../../design-system/componentes/abas-m3'
import { BarraBusca } from '../../design-system/componentes/busca-educaui'
import { BotaoCheio, BotaoContorno, Etiqueta, IconFiltro, Paginacao } from '../../design-system/componentes/desempenho-conteudo'
import { TituloListaConversas } from '../../design-system/componentes/mensagens-desktop'
import { algumFiltro, filtroOperadoresPadrao, filtroTicketsPadrao, ModalFiltroOperadores, ModalFiltroTickets, type FiltroOperadores, type FiltroTickets } from '../componentes/filtro-gestor'
import { GavetaGerenciarOperadores, GavetaGerenciarSetores } from '../componentes/gerenciar-gestor'
import { GavetaGruposTransmissao } from '../componentes/grupos-transmissao'
import { CabecalhoPainel, CartaoIndicador, CartaoOperador, iconeSetor, IconeFila, proximaOrdem, TabelaTickets, type OrdemTabela } from '../componentes/painel-gestor'
import { TelaCentral } from '../componentes/tela-central'
import { setoresAtendimento } from '../dados/destinatarios'
import { useEstadoGestor } from '../dados/estado-gestor'
import { rotuloStatusTicket, ticketAtivo, type TicketGestor } from '../dados/gestor'
import { unidadeDe } from '../dados/unidades'
import { useDR } from '../dr'
import { rotasCentral } from '../rotas'

// Acompanhamento do Gestor (app real: coordenador/coordenador_acompanhamento_geral_screen.dart e components/; homolog /coordenador/painel).
// Coluna de até 1164px com 32 de margem: cartão "Acompanhamento" com "Gerenciar Setores" (só na aba de atendimentos) e "Grupos de Transmissão",
// os indicadores (Em fila = tickets gerais aguardando; um cartão por setor com os tickets ativos) e as abas "Todos atendimentos (n)" e
// "Operadores". Atendimentos: busca por ticket, ID, nome ou assunto, Filtrar, "TICKETS n" e a tabela com 10 por página. Operadores: busca,
// Filtrar, "OPERADORES n", "Gerenciar operadores" e um cartão por operador.
// Escopo do Gestor ("Gerenciar Setores"): indicadores, tickets, operadores e o Setor dos filtros mostram só os setores habilitados e, em cada um,
// a entidade escolhida (SENAI, SESI ou Ambos). Um setor desabilitado some do painel até ser habilitado de novo.
// O olho abre o ticket e o cartão do operador abre as mensagens dele (?aba=operadores volta direto para a aba Operadores); "Gerenciar Setores"
// e "Gerenciar operadores" abrem as gavetas de gestão e "Grupos de Transmissão" abre a gaveta dos grupos.

const porPagina = 10
const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const chaveData = (d: string) => d.split('/').reverse().join('')

export default function AcompanhamentoGestor() {
  const navigate = useNavigate()
  const dr = useDR()
  const [params] = useSearchParams()
  const { tickets: todosTickets, operadores: todosOperadores, setores: setoresCentral } = useEstadoGestor()
  const habilitados = useMemo(() => setoresCentral.filter((s) => s.habilitado), [setoresCentral])
  const ticketsGestor = useMemo(() => todosTickets.filter((t) => habilitados.some((h) => h.setor === t.setor && (h.entidade === 'Ambos' || h.entidade === t.entidade))), [todosTickets, habilitados])
  // Operador sem setor continua visível (o Gestor precisa vincular um setor a ele)
  const operadoresGestor = useMemo(() => todosOperadores.filter((o) => o.setores.length === 0 || o.setores.some((s) => habilitados.some((h) => h.setor === s.setor && (h.entidade === 'Ambos' || s.entidade === 'Ambos' || h.entidade === s.entidade)))), [todosOperadores, habilitados])
  const setoresVisiveis = setoresAtendimento.filter((s) => habilitados.some((h) => h.setor === s))
  const [gaveta, setGaveta] = useState<'setores' | 'operadores' | 'grupos' | null>(null)
  const [aba, setAba] = useState<'tickets' | 'operadores'>(params.get('aba') === 'operadores' ? 'operadores' : 'tickets')
  const [buscaTicket, setBuscaTicket] = useState('')
  const [buscaOperador, setBuscaOperador] = useState('')
  const [filtroT, setFiltroT] = useState<FiltroTickets>(filtroTicketsPadrao)
  const [filtroO, setFiltroO] = useState<FiltroOperadores>(filtroOperadoresPadrao)
  const [modal, setModal] = useState<'tickets' | 'operadores' | null>(null)
  const [pagina, setPagina] = useState(1)
  const [ordem, setOrdem] = useState<OrdemTabela | null>(null)

  // Um setor escolhido no Filtrar que foi desabilitado depois deixa de filtrar
  const setorT = setoresVisiveis.includes(filtroT.setor as never) ? filtroT.setor : 'todos'
  const setorO = setoresVisiveis.includes(filtroO.setor as never) ? filtroO.setor : 'todos'
  const tickets = useMemo(() => {
    const termo = normalizar(buscaTicket.trim().replace(/^#/, ''))
    const l = ticketsGestor.filter((t) => (!termo || [String(t.id), t.requisitante, t.operador ?? '', t.assunto].some((c) => normalizar(c).includes(termo)))
      && (setorT === 'todos' || t.setor === setorT)
      && (filtroT.entidade === 'todas' || t.entidade === filtroT.entidade)
      && (filtroT.unidade === 'todas' || unidadeDe(t.id) === filtroT.unidade)
      && (filtroT.exibir === 'todos' || t.status === filtroT.exibir))
    // Título da coluna (Setor, Status, Data, Operador) manda na ordem; sem ele vale o "Ordenar" do filtro
    if (ordem) {
      const valor = (t: TicketGestor) => ordem.coluna === 'data' ? chaveData(t.data) : ordem.coluna === 'status' ? rotuloStatusTicket[t.status] : ordem.coluna === 'setor' ? t.setor : t.operador ?? ''
      const sinal = ordem.direcao === 'asc' ? 1 : -1
      return [...l].sort((a, b) => sinal * valor(a).localeCompare(valor(b), 'pt-BR') || a.id - b.id)
    }
    return [...l].sort((a, b) => (filtroT.ordenar === 'recentes' ? -1 : 1) * (chaveData(a.data).localeCompare(chaveData(b.data)) || a.id - b.id))
  }, [ticketsGestor, buscaTicket, filtroT, setorT, ordem])
  const operadores = useMemo(() => operadoresGestor.filter((o) => (!buscaOperador.trim() || normalizar(o.nome).includes(normalizar(buscaOperador.trim())))
    && (setorO === 'todos' || o.setores.some((s) => s.setor === setorO))
    && (filtroO.entidade === 'todas' || o.setores.some((s) => s.entidade === filtroO.entidade || s.entidade === 'Ambos'))
    && (filtroO.unidade === 'todas' || unidadeDe(o.id) === filtroO.unidade)
    && (filtroO.exibir === 'todos' || o.status === filtroO.exibir)), [operadoresGestor, buscaOperador, filtroO, setorO])
  // Tags dos filtros salvos (Figma: Tag_Basic com X ao lado do título); o X volta só aquele filtro ao padrão
  const chipsTickets: { id: string; rotulo: string; limpar: Partial<FiltroTickets> }[] = [
    ...(filtroT.exibir !== 'todos' ? [{ id: 'exibir', rotulo: rotuloStatusTicket[filtroT.exibir], limpar: { exibir: filtroTicketsPadrao.exibir } }] : []),
    ...(filtroT.ordenar !== filtroTicketsPadrao.ordenar ? [{ id: 'ordenar', rotulo: 'Mais antigos', limpar: { ordenar: filtroTicketsPadrao.ordenar } }] : []),
    ...(filtroT.entidade !== filtroTicketsPadrao.entidade ? [{ id: 'entidade', rotulo: filtroT.entidade, limpar: { entidade: filtroTicketsPadrao.entidade } }] : []),
    ...(filtroT.unidade !== filtroTicketsPadrao.unidade ? [{ id: 'unidade', rotulo: filtroT.unidade, limpar: { unidade: filtroTicketsPadrao.unidade } }] : []),
    ...(setorT !== filtroTicketsPadrao.setor ? [{ id: 'setor', rotulo: setorT, limpar: { setor: filtroTicketsPadrao.setor } }] : []),
  ]
  const paginas = Math.max(1, Math.ceil(tickets.length / porPagina))
  const paginaAtual = Math.min(pagina, paginas)
  const emFila = ticketsGestor.filter((t) => t.status === 'aberto').length
  const abas = [{ id: 'tickets', rotulo: `Todos atendimentos (${ticketsGestor.length})`, icone: <IconAbaAtendimentos aria-hidden /> }, { id: 'operadores', rotulo: 'Operadores', icone: <IconAbaOperadores aria-hidden /> }]

  return <TelaCentral ativo="acompanhamento" subperfil="gestor" className="overflow-y-auto [scrollbar-width:none]">
    <div className="mx-auto flex w-full max-w-[1164px] flex-col gap-8 p-8">
      <CabecalhoPainel titulo="Acompanhamento" acoes={<>
        {aba === 'tickets' && <BotaoContorno icone={<IconSetores aria-hidden />} onClick={() => setGaveta('setores')} pequeno>Gerenciar Setores</BotaoContorno>}
        <BotaoCheio onClick={() => setGaveta('grupos')} pequeno className="gap-1 [&_svg]:size-[18px]"><IconGrupos aria-hidden />Grupos de Transmissão</BotaoCheio>
      </>}>
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${setoresVisiveis.length + 1}, minmax(0, 1fr))` }}>
          <CartaoIndicador icone={IconeFila} titulo="Geral" emAtendimento={ticketsGestor.filter(ticketAtivo).length} emFila={emFila} />
          {setoresVisiveis.map((s) => <CartaoIndicador key={s} icone={iconeSetor[s]} titulo={s} emAtendimento={ticketsGestor.filter((t) => t.setor === s && ticketAtivo(t)).length} emFila={ticketsGestor.filter((t) => t.setor === s && t.status === 'aberto').length} />)}
        </div>
        <AbasM3 abas={abas} valor={aba} onChange={(v) => setAba(v as typeof aba)} rolavel iconeAoLado rotulo="Acompanhamento" className="border-b-0 bg-white" />
      </CabecalhoPainel>

      {aba === 'tickets' ? <section aria-label="Todos atendimentos" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <BarraBusca valor={buscaTicket} onChange={(v) => { setBuscaTicket(v); setPagina(1) }} placeholder="Buscar atendimento, ID, nome, assunto" grande className="h-12 max-w-[590px] border border-[#757687]" />
          <BotaoContorno icone={<IconFiltro aria-hidden />} onClick={() => setModal('tickets')} className={algumFiltro(filtroT, filtroTicketsPadrao) ? 'w-[196px] border-[var(--edu-p-600)] bg-white' : 'w-[196px] bg-white'}>Filtrar</BotaoContorno>
        </div>
        <div className="flex items-center justify-between gap-4">
          <TituloListaConversas titulo="Atendimentos" numero={tickets.length} semRecuo />
          <div className="flex flex-wrap items-center justify-end gap-2">
            {chipsTickets.map((c) => <Etiqueta key={c.id} esquema="marca" tamanho="md" className="!font-normal" onRemover={() => { setFiltroT({ ...filtroT, ...c.limpar }); setPagina(1) }}>{c.rotulo}</Etiqueta>)}
          </div>
        </div>
        <TabelaTickets ordem={ordem} onOrdenar={(c) => { setOrdem(proximaOrdem(ordem, c)); setPagina(1) }} tickets={tickets.slice((paginaAtual - 1) * porPagina, paginaAtual * porPagina)} onVisualizar={(id) => navigate(`${rotasCentral.gestorTicket}?id=${id}`)} />
        {paginas > 1 && <Paginacao total={paginas} atual={paginaAtual} onChange={setPagina} />}
      </section>
        : <section aria-label="Operadores" className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <BarraBusca valor={buscaOperador} onChange={setBuscaOperador} placeholder="Buscar operador" grande className="h-12 max-w-[590px] border border-[#757687]" />
            <BotaoContorno icone={<IconFiltro aria-hidden />} onClick={() => setModal('operadores')} className={algumFiltro(filtroO, filtroOperadoresPadrao) ? 'w-[196px] border-[var(--edu-p-600)] bg-white' : 'w-[196px] bg-white'}>Filtrar</BotaoContorno>
          </div>
          <div className="flex items-center justify-between gap-4">
            <TituloListaConversas titulo="Operadores" numero={operadores.length} semRecuo />
            <BotaoContorno icone={<IconGerenciar aria-hidden />} onClick={() => setGaveta('operadores')} className="bg-white">Gerenciar operadores</BotaoContorno>
          </div>
          {operadores.length === 0
            ? <p className="py-10 text-center text-sm leading-5 text-[#444655]">Nenhum operador disponível</p>
            : operadores.map((o) => <CartaoOperador key={o.id} operador={o} unidade={dr ? unidadeDe(o.id) : undefined} onClick={() => navigate(`${rotasCentral.gestorMensagensOperador}?id=${o.id}`)} />)}
        </section>}
    </div>
    <ModalFiltroTickets dr={dr} aberto={modal === 'tickets'} setores={setoresVisiveis} valor={filtroT} onFechar={() => setModal(null)} onAplicar={(f) => { setFiltroT(f); setPagina(1); setModal(null) }} />
    <GavetaGerenciarSetores aberto={gaveta === 'setores'} onFechar={() => setGaveta(null)} />
    <GavetaGerenciarOperadores dr={dr} aberto={gaveta === 'operadores'} onFechar={() => setGaveta(null)} />
    <GavetaGruposTransmissao aberto={gaveta === 'grupos'} onFechar={() => setGaveta(null)} />
    <ModalFiltroOperadores dr={dr} aberto={modal === 'operadores'} setores={setoresVisiveis} valor={filtroO} onFechar={() => setModal(null)} onAplicar={(f) => { setFiltroO(f); setModal(null) }} />
  </TelaCentral>
}
