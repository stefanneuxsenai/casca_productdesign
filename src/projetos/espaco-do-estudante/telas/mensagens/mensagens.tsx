import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IconVoltar from '~icons/material-symbols/arrow-back-rounded'
import IconNova from '~icons/material-symbols/add-rounded'
import { modoMobile } from '@/hooks/use-mobile'
import { toast } from 'sonner'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { NavTopoEE } from '../../design-system/componentes/nav-desktop'
import { BarraBusca } from '../../design-system/componentes/busca-educaui'
import { ItemMensagemPerfil } from '../../design-system/componentes/mensagens-lista'
import { MarcaConversa } from '../../design-system/componentes/central-ajuda-conversa'
import { AreaMensagensVazia, BalaoMensagem, CabecalhoChatDesktop, CampoMensagemDesktop, ChipPilulaFiltro, ErroCarregar, EsqueletoListaConversas, FiltroDependente, ItemContatoConversa, ModalConfirmarDesktop, ModalPerfilDocente, TituloListaConversas } from '../../design-system/componentes/mensagens-desktop'
import avatarThays from '../../design-system/ilustracoes/img/responsavel/avatar-thays.png'
import { dependentes } from '../dependentes/dados'
import { criarTelaEmConstrucao } from '../em-construcao'
import { MenuMaisOpcoes } from '../home-extras'
import { itensTopoResponsavel } from '../itens-topo-desktop'
import { rotasEstudante } from '../rotas-estudante'
import { TelaCheiaDesktop } from '../tela-cheia-desktop'
import { definirDocenteAberto, docentePorId, docentes, editarMensagem, enviarMensagem, filhosDe, marcarLida, ocultarMensagem, reagirMensagem, useConversas, useMensagens } from './dados'
// Mensagens do Responsável (Figma ↳ Responsável › Mensagens, seção 96950:108500, quadros Desktop 1440x960; app real: messages_screen_web.dart).
// Desktop: painel de 396px com a busca, o filtro "Todos dependentes", os chips Todas / Não lidas, a lista de conversas e o botão "Nova conversa";
// ao lado, o chat (ou "Nenhuma conversa selecionada"). "Nova conversa" troca o painel pela busca de docentes e abre o chat vazio do docente.
// Ao buscar, o filtro some e aparece "Cancelar". Filtro Não lidas sem resultado: "Você ja leu todas as mensagens".
// Estados de preview (seletor da casca): vazio, carregando, erro (lista e contatos: Ooops Algo deu errado… / Tente novamente) e erro-acoes (toasts do app:
// Erro ao enviar mensagem. Tente novamente., Erro ao editar mensagem., Erro ao ocultar mensagem., Erro ao reagir à mensagem.).
// No modo mobile do protótipo continua a tela "em construção" (o mobile desta área ainda não foi feito).
const MensagensMobile = criarTelaEmConstrucao({ titulo: 'Mensagens', figma: '↳ Responsável › Mensagens', aba: 'mensagens' })
const opcoesDependente = [{ id: 'todos', rotulo: 'Todos dependentes' }, ...dependentes.map((d) => ({ id: d.id, rotulo: d.nome }))]
const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
function CampoBusca({ valor, onChange, placeholder }: { valor: string; onChange: (v: string) => void; placeholder: string }) {
  const [foco, setFoco] = useState(false)
  const cancelar = () => { onChange(''); setFoco(false); (document.activeElement as HTMLElement | null)?.blur() }
  return <div className="flex items-center gap-6" onFocus={() => setFoco(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFoco(false) }}>
    <BarraBusca valor={valor} onChange={onChange} placeholder={placeholder} className="flex-1" />
    {(foco || valor) && <button type="button" onClick={cancelar} className="shrink-0 rounded-full px-4 py-1.5 text-sm leading-5 font-medium text-[var(--edu-p-600)] outline-none hover:bg-[var(--edu-p-100)] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]">Cancelar</button>}
  </div>
}
function MensagensDesktop() {
  const navigate = useNavigate()
  const status = useScreenStatus()
  const carregando = status === 'carregando'
  const comErro = status === 'erro'
  const erroAcoes = status === 'erro-acoes'
  const conversas = useConversas()
  const [menu, setMenu] = useState(false)
  const [nova, setNova] = useState(false)
  const [busca, setBusca] = useState('')
  const [filtroDep, setFiltroDep] = useState('todos')
  const [soNaoLidas, setSoNaoLidas] = useState(false)
  const [aberto, setAberto] = useState<string | null>(null) // id do docente da conversa aberta
  const [texto, setTexto] = useState('')
  const [editando, setEditando] = useState<string | null>(null) // id da mensagem em edição
  const [ocultando, setOcultando] = useState<string | null>(null) // id da mensagem a ocultar (confirmação)
  const [perfil, setPerfil] = useState(false)
  const fimChat = useRef<HTMLDivElement>(null)
  const buscando = busca.trim() !== ''
  const docenteAberto = aberto && !carregando && !comErro ? docentePorId(aberto) : undefined
  const mensagens = useMensagens(aberto ?? undefined)
  useEffect(() => { definirDocenteAberto(aberto); return () => definirDocenteAberto(null) }, [aberto])
  // Mantém o fim da conversa à vista ao abrir e a cada mensagem nova
  useEffect(() => { fimChat.current?.scrollIntoView({ block: 'end' }) }, [aberto, mensagens.length])
  const lista = useMemo(() => (status === 'vazio' || carregando || comErro ? [] : conversas).flatMap((c) => {
    const d = docentePorId(c.docenteId)
    if (!d) return []
    if (buscando) return normalizar(d.nome).includes(normalizar(busca.trim())) ? [{ c, d }] : []
    if (filtroDep !== 'todos' && !d.dependentes.includes(filtroDep)) return []
    if (soNaoLidas && !c.naoLidas) return []
    return [{ c, d }]
  }), [conversas, busca, buscando, filtroDep, soNaoLidas, status, carregando, comErro])
  const contatos = useMemo(() => docentes.filter((d) => !buscando || normalizar(d.nome).includes(normalizar(busca.trim()))), [busca, buscando])
  const ir = (id: string) => {
    if (id === 'mais') return setMenu(true)
    const rota = (rotasEstudante as Record<string, string>)[id]
    if (rota) navigate(rota)
  }
  const trocarConversa = (id: string | null) => { setPerfil(false); setAberto(id); setTexto(''); setEditando(null); setOcultando(null) }
  const abrirNova = () => { setNova(true); setBusca(''); trocarConversa(null) }
  const voltarDaNova = () => { setNova(false); setBusca('') }
  const abrirConversa = (docenteId: string, conversaId: string) => { marcarLida(conversaId); trocarConversa(docenteId) }
  const comecarEdicao = (id: string, atual: string) => { setEditando(id); setTexto(atual) }
  const cancelarEdicao = () => { setEditando(null); setTexto('') }
  // Falha simulada (preview "erro-acoes"): avisa como o app e mantém o que estava escrito
  const falhou = (descricao: string) => { if (!erroAcoes) return false; toast.error('Erro', { description: descricao }); return true }
  const enviar = () => {
    if (!aberto || !texto.trim()) return
    if (falhou(editando ? 'Erro ao editar mensagem.' : 'Erro ao enviar mensagem. Tente novamente.')) return
    if (editando) editarMensagem(aberto, editando, texto)
    else enviarMensagem(aberto, texto)
    setEditando(null); setTexto('')
  }
  return <TelaCheiaDesktop className="flex flex-col overflow-hidden">
    <NavTopoEE itens={itensTopoResponsavel} ativo="mensagens" onSelect={ir} onLogo={() => navigate(rotasEstudante.inicio)} usuario={{ src: avatarThays, onClick: () => navigate(rotasEstudante.perfil) }} />
    <div className="flex min-h-0 flex-1">
      <aside aria-label="Conversas" className="flex w-[396px] shrink-0 flex-col bg-white px-4 pt-6 pb-6">
        {nova ? <>
          <div className="flex items-center gap-4"><button type="button" aria-label="Voltar para as conversas" onClick={voltarDaNova} className="grid size-8 place-items-center rounded-full border border-[#E1E7F8] text-[var(--edu-p-600)] outline-none hover:bg-[var(--edu-p-100)] focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)]"><IconVoltar className="size-[18px]" aria-hidden /></button><h1 className="text-[22px] leading-7 font-bold text-[#15161F]">Nova conversa</h1></div>
          <div className="mt-6"><CampoBusca valor={busca} onChange={setBusca} placeholder="Buscar docente" /></div>
          <div className="mt-6 min-h-0 flex-1 overflow-y-auto">
            <TituloListaConversas titulo="Resultados" />
            {comErro ? <ErroCarregar className="py-10" onTentar={() => navigate(rotasEstudante.mensagens)} />
              : contatos.length === 0 ? <p className="px-4 py-4 text-sm leading-5 text-[#444655]">Nenhum docente encontrado</p>
              : contatos.map((d) => <ItemContatoConversa key={d.id} nome={d.nome} filhos={filhosDe(d)} selecionado={aberto === d.id} onClick={() => trocarConversa(d.id)} />)}
          </div>
        </> : <>
          <CampoBusca valor={busca} onChange={setBusca} placeholder="Buscar docente" />
          <div className="mt-6 min-h-0 flex-1 overflow-y-auto">
            {!buscando && !carregando && !comErro && <div className="flex items-center justify-between px-4 py-2">
              <FiltroDependente valor={filtroDep} opcoes={opcoesDependente} onChange={setFiltroDep} />
              <div className="flex items-center gap-2"><ChipPilulaFiltro rotulo="Todas" selecionado={!soNaoLidas} onClick={() => setSoNaoLidas(false)} /><ChipPilulaFiltro rotulo="Não lidas" selecionado={soNaoLidas} onClick={() => setSoNaoLidas(true)} /></div>
            </div>}
            {carregando ? <EsqueletoListaConversas />
              : comErro ? <ErroCarregar className="py-10" onTentar={() => navigate(rotasEstudante.mensagens)} />
              : lista.length === 0
              ? <p className="px-4 py-4 text-center text-sm leading-5 text-[#444655]">{buscando ? 'Nenhuma conversa encontrada' : soNaoLidas ? 'Você ja leu todas as mensagens' : 'Nenhuma conversa ainda'}</p>
              : <><TituloListaConversas titulo="Conversas" numero={lista.length} />
                {lista.map(({ c, d }) => <ItemMensagemPerfil key={c.id} desktop nome={d.nome} filhos={filhosDe(d)} hora={c.hora} naoLidas={c.naoLidas} selecionada={aberto === d.id} onClick={() => abrirConversa(d.id, c.id)} />)}</>}
          </div>
        </>}
        {!nova && <div className="mt-4 border-t border-[#E1E7F8] pt-6"><button type="button" onClick={abrirNova} className="flex h-10 w-full items-center justify-center gap-1 rounded-full bg-[var(--edu-p-600)] px-4 text-sm leading-5 font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] focus-visible:ring-offset-2"><IconNova className="size-[18px]" aria-hidden />Nova conversa</button></div>}
      </aside>
      <main className="flex min-w-0 flex-1 flex-col px-8 py-6">
        {docenteAberto
          ? <section aria-label={`Conversa com ${docenteAberto.nome}`} className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl bg-white">
            <CabecalhoChatDesktop nome={docenteAberto.nome} cargo={docenteAberto.cargo} foraExpediente={docenteAberto.foraExpediente} onVerPerfil={() => setPerfil(true)} />
            <div className="mx-2 flex min-h-0 flex-1 flex-col overflow-y-auto rounded-2xl bg-[#F2F4F6] px-4 py-3">
              <div className="mt-auto flex flex-col gap-3">
                {mensagens.length === 0 && <p className="px-4 pt-2 text-center text-sm leading-5 text-[#444655]">Inicie uma conversa com {docenteAberto.nome}</p>}
                {mensagens.map((m, i) => <Fragment key={m.id}>
                  {m.dia !== mensagens[i - 1]?.dia && <MarcaConversa cor="dia">{m.dia}</MarcaConversa>}
                  <BalaoMensagem lado={m.de === 'eu' ? 'direita' : 'esquerda'} texto={m.texto} hora={m.hora} visto={m.visto} editada={m.editada} oculta={m.oculta} reacao={m.reacao} anexo={m.anexo}
                    onReagir={(e) => { if (!falhou('Erro ao reagir à mensagem.')) reagirMensagem(docenteAberto.id, m.id, e) }} onEditar={() => comecarEdicao(m.id, m.texto)} onOcultar={() => setOcultando(m.id)} />
                </Fragment>)}
                <div ref={fimChat} />
              </div>
            </div>
            <CampoMensagemDesktop valor={texto} onChange={setTexto} onEnviar={enviar} editando={!!editando} onCancelarEdicao={cancelarEdicao} />
          </section>
          : <AreaMensagensVazia tipo={soNaoLidas && lista.length === 0 && !nova ? 'sem-nao-lidas' : 'sem-selecao'} />}
      </main>
    </div>
    {docenteAberto && <ModalPerfilDocente aberto={perfil} onFechar={() => setPerfil(false)} nome={docenteAberto.nome} cargo={docenteAberto.cargo} estudantes={filhosDe(docenteAberto)} />}
    <ModalConfirmarDesktop aberto={!!ocultando} titulo="Ocultar" texto="Você deseja realmente ocultar esta mensagem?" rotuloConfirmar="Ocultar" onFechar={() => setOcultando(null)}
      onConfirmar={() => { if (aberto && ocultando && !falhou('Erro ao ocultar mensagem.')) ocultarMensagem(aberto, ocultando); setOcultando(null) }} />
    <MenuMaisOpcoes key={menu ? 'aberto' : 'fechado'} aberto={menu} onFechar={() => setMenu(false)} responsavel />
  </TelaCheiaDesktop>
}
export default function Mensagens() {
  return modoMobile ? <MensagensMobile /> : <MensagensDesktop />
}
