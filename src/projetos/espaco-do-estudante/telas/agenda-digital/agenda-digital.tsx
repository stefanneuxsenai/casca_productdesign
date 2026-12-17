import { Fragment, useState, type ComponentProps } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import IconBusca from '~icons/material-symbols/search-rounded'
import { TelaMobile } from '@/components/wf'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { modoMobile } from '@/hooks/use-mobile'
import { AbasAgenda } from '../../design-system/componentes/abas-m3'
import { DialogoBaixar, DialogoSucesso } from '../../design-system/componentes/assinaturas'
import { AvatarEdu } from '../../design-system/componentes/avatar'
import { CabecalhoAgenda, CabecalhoAgendaDesktop } from '../../design-system/componentes/cabecalho-agenda'
import { SideSheetModal } from '../../design-system/componentes/sheets'
import { EstadoAtualizado } from '../../design-system/componentes/cards-gerais'
import { MenuSuspenso } from '../../design-system/componentes/menu-suspenso'
import { iconesDetalheAgenda, PublicacaoAgenda, SeparadorData, SnackbarAgenda } from '../../design-system/componentes/agenda-feed'
import { CampoFiltro, CampoFiltroMultiplo, CampoFiltroSelecao, CampoFiltroTexto, CarregandoBusca, CartaoFiltros, PilulaBuscando } from '../../design-system/componentes/agenda-busca'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { SeletorDataModal } from '../../design-system/componentes/seletor-data-modal'
import { DialogoExcluir } from '../../design-system/componentes/dependentes'
import { FolhaPainel } from '../../design-system/componentes/folha-modal'
import { BotaoTituloAgenda, IconMemorias } from '../../design-system/componentes/memorias'
import { VisualizadorMemorias } from '../../design-system/componentes/modais-extras'
import { FolhaComentarios, FolhaCompartilhar, FolhaOpcoesComentario, FolhaReportar, type Comentario } from '../../design-system/componentes/folhas-produto'
import { categoriasAgenda, type CategoriaAgenda } from '../../design-system/icones/agenda-categorias'
import type { CategoriaPublicacao } from '../../design-system/componentes/publicacao-card'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { dependentes, useDependenteAtual } from '../dependentes/dados'
import { RodapeEstudante } from '../navegacao-estudante'
import { PaginaDesktop } from '../pagina-desktop'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { abasDaSessao, adicionarComentario, buscarPublicacoes, dataBrasileira, filtrosVazio, filtrosVazios, type FiltrosBusca, alterarPublicacao, autorAgenda, chaveAgenda, comentariosDe, editarComentario, excluirComentario, memoriasDe, nasMemorias, publicacoesDe, totalComentarios, useEstadosAgenda, type PublicacaoAgendaDado } from './dados'
// Agenda digital do Responsável (Figma ↳ Responsável › Agenda digital, 96910:71023), só leitura. Cabeçalho na cor da sessão com o
// dependente, as 8 sessões e as abas; feed com publicações novas, o aviso "Você já está atualizado" e as anteriores separadas por dia.
// A sessão vem de ?sessao= (a Home abre pelas categorias). Curtir, "útil" e "Marcar como feito" ficam em memória.
const mensagemVazio: Record<CategoriaAgenda, string> = { avisos: 'Nenhum registro de aviso', alimentacao: 'Nenhum registro de alimentação', cardapio: 'Nenhum registro de cardápio', banheiro: 'Nenhum registro de banheiro', sono: 'Nenhum registro de sono',
  'atividade-e-avaliacoes': 'Nenhum registro de tarefa', medicamento: 'Nenhum registro de medicamento', 'entradas-e-saidas': 'Nenhum registro de entrada e saída', ocorrencias: 'Nenhum registro de ocorrência' }
const categoriaPublicacao = (p: PublicacaoAgendaDado): CategoriaPublicacao => p.sessao === 'avisos' ? 'geral' : p.sessao === 'alimentacao' ? (p.aba === 'cardapio' ? 'cardapio' : 'alimentacao') : p.sessao === 'atividade-e-avaliacoes' ? 'tarefas'
  : p.sessao === 'medicamento' ? 'medicamentos' : p.sessao === 'entradas-e-saidas' ? 'acesso' : p.sessao === 'ocorrencias' ? 'ocorrencia' : p.sessao
const opcoesCategoria = [{ id: 'todas', rotulo: 'Todas' }, { id: 'avisos', rotulo: 'Avisos' }, { id: 'alimentacao', rotulo: 'Alimentação' }, { id: 'atividade-e-avaliacoes', rotulo: 'Atividades e Avaliações' }, { id: 'banheiro', rotulo: 'Banheiro' },
  { id: 'sono', rotulo: 'Sono' }, { id: 'medicamento', rotulo: 'Medicamentos' }, { id: 'entradas-e-saidas', rotulo: 'Entradas e Saídas' }, { id: 'ocorrencias', rotulo: 'Ocorrências' }]
const opcoesPrivacidade = [{ id: 'todas', rotulo: 'Todas' }, { id: 'privada', rotulo: 'Privada' }, { id: 'turma', rotulo: 'Todos da turma' }]
const opcoesPor = [{ id: 'todos', rotulo: 'Todos' }, { id: 'rosangela', rotulo: 'Rosangela K.' }]
const opcoesAnexo = [{ id: 'todos', rotulo: 'Todos' }, { id: 'imagem', rotulo: 'Imagem' }, { id: 'video', rotulo: 'Vídeo' }, { id: 'documento', rotulo: 'Documento' }]
const opcoesOcorrencia = [{ id: 'todas', rotulo: 'Todas' }, { id: 'atraso', rotulo: 'Atraso' }, { id: 'acidente', rotulo: 'Acidente' }, { id: 'material', rotulo: 'Material' }, { id: 'comportamento', rotulo: 'Comportamento' }]
const dataCurta = (v: string) => { if (!v) return ''; const [a, m, d] = v.split('-'); return `${d}/${m}/${a.slice(2)}` }
const sessaoDe = (valor: string | null): CategoriaAgenda => (valor && valor in categoriasAgenda ? valor as CategoriaAgenda : 'avisos')
type Alvo = PublicacaoAgendaDado & { depId?: string }
export default function AgendaDigital() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params, setParams] = useSearchParams()
  const sessao = sessaoDe(params.get('sessao'))
  const abas = abasDaSessao[sessao]
  const [abaEscolhida, setAba] = useState<Record<string, string>>({})
  const aba = abas ? (abaEscolhida[sessao] ?? abas[0].id) : undefined
  const [dependente, trocarDependente] = useDependenteAtual()
  const [menuAberto, setMenuAberto] = useState(false)
  const estados = useEstadosAgenda()
  const vazio = useScreenStatus() === 'vazio'
  const [baixando, setBaixando] = useState(false)
  // Foto de uma publicação aberta no visualizador (app: attachment_agenda_component), com Adicionar/Remover das memórias
  const [imagemAberta, setImagemAberta] = useState<Alvo | null>(null)
  // Folhas e diálogos de uma publicação: comentários (com as opções e a exclusão de um comentário), compartilhar e reportar
  const [comentando, setComentando] = useState<Alvo | null>(null)
  const [opcoesDe, setOpcoesDe] = useState<Comentario | null>(null)
  const [editandoId, setEditandoId] = useState<string>()
  const [excluindo, setExcluindo] = useState<Comentario | null>(null)
  const [compartilhando, setCompartilhando] = useState<Alvo | null>(null)
  const [reportando, setReportando] = useState<Alvo | null>(null)
  const [motivo, setMotivo] = useState<string>()
  const [reportado, setReportado] = useState(false)
  const [aviso, setAviso] = useState<string | null>(null)
  const avisar = (texto: string) => { setAviso(texto); setTimeout(() => setAviso(null), 2500) }
  const cor = categoriasAgenda[sessao].cor
  // Busca de publicações (?busca=1): o cartão de filtros, a pílula "Buscando..." e os resultados; Buscar aplica os filtros depois de um instante
  const busca = params.get('busca') === '1'
  const [filtros, setFiltros] = useState<FiltrosBusca>(filtrosVazios)
  const [aplicados, setAplicados] = useState<FiltrosBusca>(filtrosVazios)
  const [buscando, setBuscando] = useState(false)
  const [dataAberta, setDataAberta] = useState<'de' | 'ate' | null>(null)
  const mudar = (parte: Partial<FiltrosBusca>) => setFiltros((f) => ({ ...f, ...parte }))
  const buscar = () => { setBuscando(true); setTimeout(() => { setAplicados(filtros); setBuscando(false) }, 1200) }
  const limpar = () => { setFiltros(filtrosVazios); setAplicados(filtrosVazios) }
  const resultados = busca ? buscarPublicacoes(dependente.id, aplicados) : []
  const abrirBusca = () => setParams({ sessao, busca: '1' })
  const abrirMemorias = () => navegar(rotasEstudante.agendaMemorias, 'entrar')
  const memoriasNovas = !vazio && memoriasDe(dependente.id, estados).some((m) => m.nova)
  const fecharBusca = () => setParams({ sessao })
  const publicacoes = vazio ? [] : publicacoesDe(dependente.id, sessao, aba)
  const ultimaNova = publicacoes.reduce((n, p, i) => (p.nova ? i : n), -1)
  const temNova = (id: string) => !vazio && publicacoesDe(dependente.id, sessao, id).some((p) => p.nova && !estados[chaveAgenda(dependente.id, p.id)]?.feita)
  const sair = () => navigate(rotasEstudante.inicio)
  const chave = (p: Alvo) => chaveAgenda(p.depId ?? dependente.id, p.id)
  const corDestaque = busca ? 'var(--edu-pal-aqua-800)' : sessao === 'avisos' ? 'var(--edu-pal-aqua-700)' : cor
  const publicacao = (p: Alvo, extra?: Partial<ComponentProps<typeof PublicacaoAgenda>>) => {
    const e = estados[chave(p)] ?? {}
    return <PublicacaoAgenda {...autorAgenda} {...(modoMobile ? {} : { cargo: 'Docente', desktop: true })} privacidade={p.privacidade} hora={p.hora} fixada={p.fixada} texto={p.texto} recuado={busca || sessao !== 'avisos' || !modoMobile} corDestaque={categoriasAgenda[p.sessao].cor}
      midia={p.imagem} onMidia={p.imagem && !p.video ? () => setImagemAberta(p) : undefined} video={p.video} anexo={p.anexo} onBaixarAnexo={() => setBaixando(true)} detalhes={p.detalhes?.map((d) => ({ identificador: d.rotulo, texto: d.valor, icone: iconesDetalheAgenda[d.tipo] }))}
      acao={p.tarefa ? { rotulo: 'Marcar como feito', onClick: () => alterarPublicacao(chave(p), (a) => ({ ...a, feita: true })) } : undefined}
      feita={p.tarefa && (e.feita || p.dia !== '' && !p.nova)}
      curtidas={p.curtidas === undefined ? undefined : p.curtidas + (e.curtido ? 1 : 0)} curtido={e.curtido} util={e.util} comentarios={totalComentarios(comentariosDe(e, p.id))}
      onCurtir={() => alterarPublicacao(chave(p), (a) => ({ ...a, curtido: !a.curtido }))}
      onUtil={() => alterarPublicacao(chave(p), (a) => ({ ...a, util: !a.util }))}
      onComentar={() => setComentando(p)} onCompartilhar={p.compartilhar ? () => setCompartilhando(p) : undefined}
      opcoesMais={[{ id: 'reportar', rotulo: 'Reportar postagem' }]} onOpcaoMais={() => { setMotivo(undefined); setReportando(p) }} {...extra} />
  }
  const comentariosAbertos = comentando ? comentariosDe(estados[chave(comentando)], comentando.id) : []
  const fecharComentarios = () => { setComentando(null); setEditandoId(undefined) }
  const marcadosOpcoes = dependentes.map((d) => ({ id: d.id, rotulo: d.nome }))
  const campoData = (qual: 'de' | 'ate', rotulo: string) => <CampoFiltro rotulo={rotulo} valor={dataCurta(filtros[qual]) || '00/00/00'} onClick={() => setDataAberta(qual)} />
  const cartaoFiltros = <CartaoFiltros onBuscar={buscar} onLimpar={limpar} limparDesativado={filtrosVazio(filtros) && filtrosVazio(aplicados)}>
        <div className="grid grid-cols-2 gap-2"><CampoFiltroSelecao rotulo="Categoria" valor={filtros.categoria} opcoes={opcoesCategoria} onChange={(categoria) => mudar({ categoria })} />
          <CampoFiltroSelecao rotulo="Privacidade" valor={filtros.privacidade} opcoes={opcoesPrivacidade} onChange={(privacidade) => mudar({ privacidade })} /></div>
        {filtros.categoria === 'ocorrencias' && <CampoFiltroSelecao rotulo="Ocorrências" valor={filtros.ocorrencia} opcoes={opcoesOcorrencia} onChange={(ocorrencia) => mudar({ ocorrencia })} />}
        <div className="grid grid-cols-2 gap-2">{campoData('de', 'De')}{campoData('ate', 'Até')}</div>
        <CampoFiltroSelecao rotulo="Publicado por" valor={filtros.por} opcoes={opcoesPor} onChange={(por) => mudar({ por })} />
        <div className="grid grid-cols-2 gap-2"><CampoFiltroMultiplo rotulo="Marcados" valor={filtros.marcados} opcoes={marcadosOpcoes} onChange={(marcados) => mudar({ marcados })} />
          <CampoFiltroSelecao rotulo="Tipo de anexo" valor={filtros.anexo} opcoes={opcoesAnexo} onChange={(anexo) => mudar({ anexo })} /></div>
        <CampoFiltroTexto valor={filtros.texto} onChange={(texto) => mudar({ texto })} />
      </CartaoFiltros>
  const seletorData = <SeletorDataModal aberto={dataAberta !== null} onFechar={() => setDataAberta(null)} valor={dataAberta ? filtros[dataAberta] || undefined : undefined} comLimpar
      onConfirmar={(v) => { if (dataAberta) mudar({ [dataAberta]: v.inicio ?? '' }); setDataAberta(null) }} />
  const menuDependentes = menuAberto && <>
        <button type="button" aria-label="Fechar" className="fixed inset-0 z-10 cursor-default" onClick={() => setMenuAberto(false)} />
        <MenuSuspenso rotulo="Dependentes" className="absolute top-16 left-3 z-20 w-[280px] bg-[#EDEFF1]" onEscolher={(id) => { trocarDependente(id); setMenuAberto(false) }}
          opcoes={dependentes.map((d) => ({ id: d.id, rotulo: d.nome, icone: <AvatarEdu tamanho="md" tipo="imagem" src={d.foto} alt="" /> }))} />
      </>
  const feed = publicacoes.length === 0
        ? <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 p-4"><Ilustracao nome="vazio-registro" tamanho={106} /><p className="text-sm leading-5 text-[#8B8B97]">{mensagemVazio[sessao]}</p></div>
        : publicacoes.map((p, i) => <Fragment key={p.id}>
          {p.dia && p.dia !== publicacoes[i - 1]?.dia && <SeparadorData rotulo={p.dia} />}
          {publicacao(p)}
          {i === ultimaNova && <EstadoAtualizado />}
        </Fragment>)
  const visaoBusca = <>
    <BarraTopoApp titulo="Buscar publicações" cor="branca" onVoltar={fecharBusca} />
    <div className="bg-white px-4 pt-3 pb-2">
      {buscando ? <PilulaBuscando /> : cartaoFiltros}
    </div>
    {buscando ? <CarregandoBusca /> : <div className="min-h-[300px] bg-white">
      {resultados.length === 0
        ? <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 p-4"><Ilustracao nome="vazio-busca" tamanho={106} /><p className="text-sm leading-5 text-[#8B8B97]">Nenhuma publicação encontrada</p></div>
        : resultados.map((p) => <Fragment key={`${p.depId}:${p.id}`}>{publicacao(p, { categoria: categoriaPublicacao(p), dataHora: `${p.dia || 'Hoje'} • ${p.hora}`, onCompartilhar: undefined })}</Fragment>)}
    </div>}
    {seletorData}
  </>
  const sobreposicoes = <>
    <DialogoBaixar aberto={baixando} onFechar={() => setBaixando(false)} />
    <VisualizadorMemorias aberto={!!imagemAberta} onFechar={() => setImagemAberta(null)} titulo={imagemAberta ? dataBrasileira(imagemAberta.dia) : ''} imagem={imagemAberta?.imagem}
      naMemoria={imagemAberta ? nasMemorias(estados[chave(imagemAberta)], imagemAberta.id) : false} dispositivo={modoMobile ? 'mobile' : 'desktop'}
      onAlternarMemoria={() => { if (!imagemAberta) return; const ja = nasMemorias(estados[chave(imagemAberta)], imagemAberta.id); alterarPublicacao(chave(imagemAberta), (a) => ({ ...a, memoria: !ja })); avisar(ja ? 'Memória removida com sucesso!' : 'Memória adicionada com sucesso!') }}
      onEnviarEmail={() => avisar('Imagem enviada por e-mail')} onBaixar={() => setBaixando(true)} />
    {/* Desktop (app: comment_button com isLg): comentários numa gaveta de 692 à direita */}
    {modoMobile
      ? <FolhaPainel aberto={!!comentando} onFechar={fecharComentarios} rotulo="Comentários">
      <FolhaComentarios cor={corDestaque} comentarios={comentariosAbertos} onFechar={fecharComentarios} editandoId={editandoId} onMenu={setOpcoesDe} onCancelar={() => setEditandoId(undefined)}
        onSalvar={(c, texto) => { if (comentando && texto.trim()) { editarComentario(chave(comentando), comentando.id, c.id, texto.trim()); setEditandoId(undefined) } }}
        onEnviar={(texto, respondendoA) => comentando && texto && adicionarComentario(chave(comentando), comentando.id, texto, respondendoA)} />
      </FolhaPainel>
      : <SideSheetModal aberto={!!comentando} onFechar={fecharComentarios} titulo="Comentários" largura={692} semCabecalho>
  <FolhaComentarios cor={corDestaque} comentarios={comentariosAbertos} onFechar={fecharComentarios} editandoId={editandoId} onMenu={setOpcoesDe} onCancelar={() => setEditandoId(undefined)}
        onSalvar={(c, texto) => { if (comentando && texto.trim()) { editarComentario(chave(comentando), comentando.id, c.id, texto.trim()); setEditandoId(undefined) } }}
        onEnviar={(texto, respondendoA) => comentando && texto && adicionarComentario(chave(comentando), comentando.id, texto, respondendoA)} />
        </SideSheetModal>}
    <FolhaPainel aberto={!!opcoesDe} onFechar={() => setOpcoesDe(null)} rotulo="Opções do comentário">
      <FolhaOpcoesComentario cor={corDestaque} onFechar={() => setOpcoesDe(null)} onEditar={() => { setEditandoId(opcoesDe?.id); setOpcoesDe(null) }} onExcluir={() => { setExcluindo(opcoesDe); setOpcoesDe(null) }} />
    </FolhaPainel>
    <DialogoExcluir aberto={!!excluindo} titulo="Excluir" texto="Você deseja realmente excluir este comentário?" rotuloExcluir="Excluir" onFechar={() => setExcluindo(null)}
      onExcluir={() => { if (comentando && excluindo) excluirComentario(chave(comentando), comentando.id, excluindo.id); setExcluindo(null); avisar('Comentário excluído') }} />
    <FolhaPainel aberto={!!compartilhando} onFechar={() => setCompartilhando(null)} rotulo="Compartilhar">
      <FolhaCompartilhar cor={corDestaque} onFechar={() => setCompartilhando(null)} previa={compartilhando && publicacao(compartilhando, { semInteracoes: true, opcoesMais: undefined, className: 'border-b-0' })}
        onWhatsapp={() => { setCompartilhando(null); avisar('Abrindo o WhatsApp') }} onCopiar={() => { setCompartilhando(null); avisar('Link para postagem copiado!') }} />
    </FolhaPainel>
    <FolhaPainel aberto={!!reportando} onFechar={() => setReportando(null)} rotulo="Reportar publicação">
      <FolhaReportar cor={corDestaque} valor={motivo} onChange={setMotivo} onFechar={() => setReportando(null)} onEnviar={() => { setReportando(null); setReportado(true) }} />
    </FolhaPainel>
    <DialogoSucesso aberto={reportado} onFechar={() => setReportado(false)} titulo="Publicação reportada!" />
    {aviso && <div className="pointer-events-none fixed inset-x-4 bottom-[calc(5rem+var(--safe-bottom,0px))] z-[60] mx-auto flex max-w-[360px] justify-center"><SnackbarAgenda texto={aviso} /></div>}
  </>
  const tela = <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" rodape={busca ? undefined : <RodapeEstudante ativo="agenda" />}>
    {busca ? visaoBusca : <>
    {/* O topo fixo na cor da sessão: a faixa branca de cantos arredondados desenha o canto inferior do cabeçalho e a barra de status da casca herda a cor */}
    <div data-barra-topo className="sticky top-0 z-20" style={{ background: cor }}>
      <CabecalhoAgenda sessao={sessao} titulo={sessao === 'avisos' ? 'Recado' : undefined} dependente={dependente.foto} onDependente={() => setMenuAberto((v) => !v)}
        onSessao={(id) => setParams({ sessao: id }, { replace: true })} onSair={sair} onBusca={abrirBusca} onPilha={abrirMemorias} ponto={sessao !== 'avisos'} novo={sessao === 'avisos'} className="w-full rounded-none pb-7 shadow-none" />
      <div className="relative -mt-4 h-4 rounded-t-2xl bg-white" />
      {menuDependentes}
    </div>
    {abas && aba && !vazio && <div className="bg-white px-4 pb-3"><AbasAgenda abas={abas.map((a) => ({ ...a, aviso: temNova(a.id) }))} valor={aba} preencher rotulo="Abas da sessão" className="rounded-full bg-[#F2F4F6]"
      onChange={(id) => setAba((atual) => ({ ...atual, [sessao]: id }))} /></div>}
    <div className="min-h-[360px] bg-white">
      {feed}
    </div>
    </>}
    {sobreposicoes}
  </TelaMobile>
  // Desktop (app: digital_agenda_screen com isLg): página "Agenda digital"; no topo o CabecalhoAgendaDesktop (sessão e dependente),
  // as abas e o feed num cartão branco em 692; comentários em gaveta de 692 e compartilhar/reportar em diálogo (ModoDesktop).
  // Busca (?busca=1): página "Buscar publicações" com os filtros e os resultados
  if (!modoMobile) return <PaginaDesktop ativo="agendaDigital" titulo={busca ? 'Buscar publicações' : 'Agenda Digital'} largura={608} fundo="bg-white" onVoltar={busca ? fecharBusca : sair}
    acoes={busca ? undefined : <div className="flex items-center gap-3"><BotaoTituloAgenda rotulo="Memórias" icone={IconMemorias} selo={memoriasNovas} onClick={abrirMemorias} /><BotaoTituloAgenda rotulo="Buscar Publicações" icone={IconBusca} onClick={abrirBusca} /></div>}>
    {busca
      ? <>
          {buscando ? <PilulaBuscando /> : <div className="rounded-2xl border border-[#E1E7F8] bg-white p-4">{cartaoFiltros}</div>}
          {buscando ? <CarregandoBusca /> : <div className="overflow-hidden rounded-2xl bg-white">
            {resultados.length === 0
              ? <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 p-4"><Ilustracao nome="vazio-busca" tamanho={106} /><p className="text-sm leading-5 text-[#8B8B97]">Nenhuma publicação encontrada</p></div>
              : resultados.map((p) => <Fragment key={`${p.depId}:${p.id}`}>{publicacao(p, { categoria: categoriaPublicacao(p), dataHora: `${p.dia || 'Hoje'} • ${p.hora}`, onCompartilhar: undefined })}</Fragment>)}
          </div>}
          {seletorData}
        </>
      : <>
          <div className="relative">
            <CabecalhoAgendaDesktop sessao={sessao} nome={dependente.nome} dependente={dependente.foto} onDependente={() => setMenuAberto((v) => !v)} onSessao={(id) => setParams({ sessao: id }, { replace: true })} className="rounded-xl" />
            {menuDependentes}
          </div>
          {abas && aba && !vazio && <AbasAgenda abas={abas.map((a) => ({ ...a, aviso: temNova(a.id) }))} valor={aba} preencher rotulo="Abas da sessão" className="rounded-full bg-[#F2F4F6]"
            onChange={(id) => setAba((atual) => ({ ...atual, [sessao]: id }))} />}
          <div className="overflow-hidden">{feed}</div>
        </>}
    {sobreposicoes}
  </PaginaDesktop>
  return tela
}