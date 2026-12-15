import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useState, type ReactNode } from 'react'
import { CartaoUcColapsavel } from '../../design-system/componentes/desempenho-cards'
import { useModoDesktop } from '../../design-system/componentes/modo-desktop'
import { EmptyState } from '@/components/wf'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { DialogoPeriodo, SeletorPeriodo } from '../../design-system/componentes/desempenho'
import { BarraAcoes, BotaoCheio, BotaoContorno, CampoSelecao, CartaoDisciplina, CartaoFrequencia, CartaoNota, CartaoUcProfessor, Etiqueta, IconFiltro, ItemInfo, ListaInfo, ResumoFrequencia, VisualizadorBoletim } from '../../design-system/componentes/desempenho-conteudo'
import { ChipFiltro } from '../../design-system/componentes/chips'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import imagemBoletim from '../../design-system/ilustracoes/img/desempenho/boletim.png'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { avaliacoes, avaliacoesConceito, criterios, disciplinas, indices, itensPlano, mesesFiltro, registros, registrosMundo, semNotas, type Disciplina, type Registro } from './dados-tecnico'
// Abas do cenário Técnico (Figma ↳ Estudante › Desempenho): Boletim (10108, 11273), Notas (10123, folha 10214,
// vazio 10765), Frequência (10136, 10152, 10176, filtro 10728, por UC 65421) e Plano de Ensino (10693, 10704).
// Telas internas (aula da falta, frequência da UC, competências, funções, objetivos) abrem em /desempenho/detalhe,
// entrando pela direita; as folhas sobem da base.
type PropsAba = { periodo: string | undefined; periodos: string[]; onPeriodo: () => void }
const detalhe = (tipo: string, uc: string) => `${rotasEstudante.desempenhoDetalhe}?tipo=${tipo}&uc=${uc}`

/** Linha do topo do conteúdo: seletor de período e, à direita, uma ação (ex.: baixar). */
function LinhaPeriodo({ periodo, onPeriodo, acao }: { periodo?: string; onPeriodo: () => void; acao?: React.ReactNode }) {
  return <div className={acao ? 'flex h-8 items-center justify-between gap-4' : 'flex h-5 items-center'}><SeletorPeriodo rotulo={periodo ?? 'Período'} onClick={onPeriodo} />{acao}</div>
}

// ── Boletim ──
export function AbaBoletim({ periodo, periodos, onPeriodo, rotuloBaixar = 'Acessar boletim', ucs = disciplinas, criteriosUc = criterios, desktop }: PropsAba & { /** Layout desktop das linhas de UC (CartaoDisciplina desktop). */ desktop?: boolean; rotuloBaixar?: string; ucs?: Disciplina[]; criteriosUc?: { rotulo: string; valor: string }[] }) {
  const comIndices = useScreenStatus() === 'boletim-indices'
  // App no Desktop (uc_performance_list_widget): a UC expande na própria lista em vez de abrir a folha. O layout `desktop`
  // (Avaliação por competência, Figma) continua com a folha.
  const expandir = useModoDesktop() && !desktop
  const [expandida, setExpandida] = useState<string | null>(null)
  const [aberta, setAberta] = useState<Disciplina | null>(null)
  const [ultima, setUltima] = useState<Disciplina>(ucs[0])
  const [escolher, setEscolher] = useState(false)
  const [passo, setPasso] = useState<'tipos' | 'trimestres'>('tipos')
  const [boletim, setBoletim] = useState<string | null>(null)
  // App (report_tab): "Acessar boletim" baixa e abre o PDF. Com trimestres, o diálogo "Selecione o período" oferece
  // Boletim Detalhado (que abre os trimestres) e Boletim Simplificado; sem trimestres abre direto.
  const trimestral = periodos.some((p) => /trimestre/i.test(p))
  const abrirBoletim = (titulo: string) => { toast.success('Baixando boletim', { description: 'Aguarde o download ser concluído' }); setTimeout(() => setBoletim(titulo), 600) }
  const acessar = () => { if (trimestral) { setPasso('tipos'); setEscolher(true) } else abrirBoletim(periodo ?? 'Boletim') }
  const escolhido = (p: string) => {
    if (passo === 'tipos' && p === 'Boletim Detalhado') { setPasso('trimestres'); return }
    setEscolher(false)
    abrirBoletim(passo === 'tipos' ? p : `Boletim Detalhado - ${p}`)
  }
  return <div className="flex flex-col gap-4">
    <LinhaPeriodo periodo={periodo} onPeriodo={onPeriodo} acao={<Button variant="outline" size="sm" onClick={acessar} className="shrink-0">{rotuloBaixar}</Button>} />
    {comIndices && <div className="flex flex-col overflow-hidden rounded-xl border border-[#E1E7F8] bg-white [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">
      {indices.map((i) => <div key={i.rotulo} className="flex items-center gap-4 px-4 py-3"><span className="min-w-0 flex-1 text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F]">{i.rotulo}</span><Etiqueta tamanho="md">{i.valor}</Etiqueta></div>)}
    </div>}
    {expandir
      ? <div className="flex flex-col gap-2">{ucs.map((d) => <CartaoUcColapsavel key={d.id} titulo={d.nome} situacao={d.situacao} esquema={d.esquema} aberto={expandida === d.id} onAlternar={() => setExpandida(expandida === d.id ? null : d.id)}>
          <ListaInfo className="border border-[#E1E7F8]">{criteriosUc.map((c) => <ItemInfo key={c.rotulo} titulo={c.rotulo} fim={<Etiqueta tamanho="md" esquema={c.valor === '-' ? 'neutro' : 'marca'}>{c.valor}</Etiqueta>} />)}</ListaInfo>
        </CartaoUcColapsavel>)}</div>
      : <div className="flex flex-col gap-2">{ucs.map((d) => <CartaoDisciplina key={d.id} desktop={desktop} situacao={d.situacao} esquema={d.esquema} titulo={d.nome} onClick={() => { setUltima(d); setAberta(d) }} />)}</div>}
    {/* Modal sheet - Detalhamento disciplina (10198): só a alça no topo; título e situação; critérios com valores */}
    <FolhaModal aberto={!!aberta} onFechar={() => setAberta(null)} semFechar rotulo={ultima.nome} className="rounded-t-2xl">
      <div className="flex items-center gap-4 border-y border-[#E1E7F8] px-4 py-3"><p className="min-w-0 flex-1 text-[22px] leading-7 text-[#15161F]">{ultima.nome}</p><Etiqueta esquema={ultima.esquema}>{ultima.situacao}</Etiqueta></div>
      <div className="p-4"><ListaInfo className="border border-[#E1E7F8]">{criteriosUc.map((c) => <ItemInfo key={c.rotulo} titulo={c.rotulo} fim={<Etiqueta tamanho="md" esquema={c.valor === '-' ? 'neutro' : 'marca'}>{c.valor}</Etiqueta>} />)}</ListaInfo></div>
    </FolhaModal>
    <DialogoPeriodo aberto={escolher} onFechar={() => setEscolher(false)} periodos={passo === 'tipos' ? ['Boletim Detalhado', 'Boletim Simplificado'] : periodos} onEscolher={escolhido} />
    <VisualizadorBoletim aberto={!!boletim} onFechar={() => setBoletim(null)} titulo={boletim ?? ''} imagem={imagemBoletim} />
  </div>
}

// ── Notas ──
export function AbaNotas({ periodo, onPeriodo, ucs = disciplinas, avaliacoesUc = avaliacoes, ucsSemNotas = semNotas, conceito }: PropsAba & { ucs?: Disciplina[]; avaliacoesUc?: typeof avaliacoes; ucsSemNotas?: Set<string>; /** Aluno conceito (11187): avaliações com seta que abrem Avaliação e habilidades. */ conceito?: boolean }) {
  const status = useScreenStatus()
  const vazio = status === 'notas-vazio'
  const [aberta, setAberta] = useState(false)
  const [uc, setUc] = useState<Disciplina>(ucs[0])
  // App no Desktop (grades_tab): a UC abre a página das notas (GradesScreen) em vez da folha
  const desktop = useModoDesktop()
  const navegar = useNavegarComTransicao()
  if (conceito) return <NotasConceito periodo={periodo} onPeriodo={onPeriodo} ucs={ucs} />
  const abrir = (d: Disciplina) => (desktop ? navegar(detalhe('notas', d.id), 'entrar') : (setUc(d), setAberta(true)))
  return <div className="flex flex-col gap-4">
    <LinhaPeriodo periodo={periodo} onPeriodo={onPeriodo} />
    <ListaInfo>{ucs.map((d) => ucsSemNotas.has(d.id)
      ? <ItemInfo key={d.id} titulo={d.nome} apoio="Nenhum registro encontrado" desativado />
      : <ItemInfo key={d.id} titulo={d.nome} onClick={() => abrir(d)} />)}</ListaInfo>
    {/* Modal sheet - notas (10214): raio 28, só a alça; título e situação; avaliações que rolam */}
    <FolhaModal aberto={aberta} onFechar={() => setAberta(false)} semFechar rotulo={`Notas de ${uc.nome}`}>
      <div className="flex items-center gap-4 border-y border-[#E1E7F8] px-4 py-3"><p className="min-w-0 flex-1 text-[22px] leading-7 text-[#15161F]">{uc.nome}</p><Etiqueta esquema={uc.esquema}>{uc.situacao}</Etiqueta></div>
      <div className="flex max-h-[498px] flex-col gap-2 overflow-y-auto p-4">
        {vazio
          ? <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-arquivo" tamanho={140} />} title="Nenhuma nota foi cadastrada" />
          : avaliacoesUc.map((a) => <CartaoNota key={a.titulo + a.data} {...a} />)}
      </div>
    </FolhaModal>
  </div>
}

// ── Frequência ──
/** Notas do aluno conceito (11187, folha 11200): todas as UCs abrem a folha, que tem fechar; cada avaliação tem seta e
 *  entra pela direita em "Avaliação e habilidades" (10901). */
function NotasConceito({ periodo, onPeriodo, ucs }: { periodo?: string; onPeriodo: () => void; ucs: Disciplina[] }) {
  const navegar = useNavegarComTransicao()
  const [aberta, setAberta] = useState(false)
  const [uc, setUc] = useState<Disciplina>(ucs[0])
  const abrir = (i: number) => { setAberta(false); navegar(`${rotasEstudante.desempenhoDetalhe}?tipo=avaliacao&uc=${uc.id}&avaliacao=${i}`, 'entrar') }
  const desktop = useModoDesktop()
  const abrirUc = (d: Disciplina) => (desktop ? navegar(`${detalhe('notas', d.id)}&conceito=1`, 'entrar') : (setUc(d), setAberta(true)))
  return <div className="flex flex-col gap-4">
    <LinhaPeriodo periodo={periodo} onPeriodo={onPeriodo} />
    <ListaInfo>{ucs.map((d) => <ItemInfo key={d.id} titulo={d.nome} onClick={() => abrirUc(d)} />)}</ListaInfo>
    <FolhaModal aberto={aberta} onFechar={() => setAberta(false)} rotulo={`Notas de ${uc.nome}`}>
      <span aria-hidden className="block h-[52px] shrink-0 border-b border-[#E1E7F8]" />
      <div className="flex items-center gap-4 border-b border-[#E1E7F8] px-4 py-3"><p className="min-w-0 flex-1 text-[22px] leading-7 text-[#15161F]">{uc.nome}</p><Etiqueta esquema={uc.esquema}>{uc.situacao}</Etiqueta></div>
      <div className="flex max-h-[472px] flex-col gap-2 overflow-y-auto p-4">
        {avaliacoesConceito.map((a, i) => <CartaoNota key={a.titulo + a.data} {...a} onAbrir={() => abrir(i)} />)}
      </div>
    </FolhaModal>
  </div>
}
export function AbaFrequencia({ periodo, onPeriodo, filtro, filtroNoTopo }: PropsAba & { filtro: FiltroFrequencia; filtroNoTopo?: boolean }) {
  const navegar = useNavegarComTransicao()
  const status = useScreenStatus()
  // App no Desktop (presence_tab, shouldAutoFilter): os filtros ficam no topo e aplicam na hora, sem a folha "Filtrar"
  const painel = useModoDesktop() ? filtro.painel : undefined
  const resumo = <ResumoFrequencia titulo={`Resumo ${periodo ?? 'do período'}`} presencas={33} faltas={33} justificadas={33} />
  if (status === 'frequencia-por-uc') return <div className="flex flex-col gap-3">
    <LinhaPeriodo periodo={periodo} onPeriodo={onPeriodo} />
    <ListaInfo>{disciplinas.map((d) => <ItemInfo key={d.id} titulo={d.nome} onClick={() => navegar(detalhe('frequencia-uc', d.id), 'entrar')} />)}</ListaInfo>
  </div>
  const inicial = status === 'frequencia-inicial' && !filtro.aplicado
  const lista: Registro[] = filtro.uc === 'Mundo do Trabalho' ? registrosMundo : registros.filter((r) => (filtro.uc === 'Todos' || filtro.uc === 'Todas Unidades Curriculares' || r.uc === filtro.uc) && (filtro.mes === 'Todos' || r.mes === filtro.mes))
  const visiveis = lista.filter((r) => filtro.exibir === 'Todos' || r.tipo === filtro.exibir)
  // Graduação (10308): "Filtrar" é um link ao lado do período, em vez da barra fixa embaixo
  const linkFiltrar = filtroNoTopo && !painel ? <Button variant="link" onClick={filtro.abrir} className="h-5 gap-1 px-0 hover:no-underline"><IconFiltro className="size-[18px]" aria-hidden />Filtrar</Button> : undefined
  return <div className="flex flex-col gap-6">
    <div className="flex h-5 items-center justify-between gap-6"><SeletorPeriodo rotulo={periodo ?? 'Período'} onClick={onPeriodo} />{linkFiltrar}</div>
    {painel}
    {resumo}
    {inicial
      ? <div className="flex flex-col items-center gap-4 rounded-xl bg-white px-4 py-3">
          <div className="flex w-full flex-col gap-1 text-center"><p className="text-sm leading-5 font-bold tracking-[0.3px] text-[#15161F]">Sua frequência</p><p className="px-4 py-3 text-sm leading-5 tracking-[0.3px] text-[#8B8B97]">Use os filtros para visualizar</p></div>
          {!painel && <BotaoContorno className="w-full" icone={<IconFiltro aria-hidden />} onClick={filtro.abrir}>Filtrar</BotaoContorno>}
        </div>
      : visiveis.length
        ? <div className="flex flex-col overflow-hidden rounded-xl bg-white [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">
            {visiveis.map((r) => <CartaoFrequencia key={r.id} dia={r.dia} semana={r.semana} titulo={r.uc} apoio={r.horario} tipo={r.tipo} prova={r.prova}
              onClick={() => navegar(detalhe('aula', 'mundo-do-trabalho'), 'entrar')}
              onSegundaChamada={() => navegar(rotasEstudante.requerimentos, 'entrar')} />)}
          </div>
        : <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-calendario" tamanho={96} />} title="Nenhum registro de frequência" description="Troque os filtros para ver outros registros." />}
  </div>
}

export type FiltroFrequencia = { exibir: string; uc: string; mes: string; aplicado: boolean; abrir: () => void; /** Filtros no topo (Desktop), aplicando na hora. */ painel?: ReactNode }
const ucsFiltro = ['Todas Unidades Curriculares', ...disciplinas.map((d) => d.nome)]
/** Estado do filtro de frequência + folha "Filtrar" (ModalSheet - Filter 10728) e a barra fixa com o botão Filtrar. */
export function useFiltroFrequencia() {
  const [aberto, setAberto] = useState(false)
  const [valor, setValor] = useState({ exibir: 'Todos', uc: 'Todas Unidades Curriculares', mes: 'Todos', aplicado: false })
  const [rascunho, setRascunho] = useState(valor)
  const abrir = () => { setRascunho(valor); setAberto(true) }
  const limpo = rascunho.exibir === 'Todos' && rascunho.uc === ucsFiltro[0] && rascunho.mes === 'Todos'
  const folha = <FolhaModal aberto={aberto} onFechar={() => setAberto(false)} titulo="Filtrar" divisoria className="rounded-t-2xl"
    rodape={<BarraAcoes><BotaoContorno disabled={limpo} onClick={() => setRascunho({ ...rascunho, exibir: 'Todos', uc: ucsFiltro[0], mes: 'Todos' })}>Limpar Filtro</BotaoContorno><BotaoCheio onClick={() => { setValor({ ...rascunho, aplicado: true }); setAberto(false) }}>Aplicar</BotaoCheio></BarraAcoes>}>
    <div className="flex flex-col gap-4 p-4">
      <fieldset className="flex flex-col gap-3"><legend className="mb-3 text-base leading-6 font-bold tracking-[0.5px] text-[#15161F]">Exibir</legend>
        <div className="flex flex-wrap gap-3">{['Todos', 'Presença', 'Falta', 'Justificada'].map((e) => <ChipFiltro key={e} rotulo={e} selecionado={rascunho.exibir === e} onChange={() => setRascunho({ ...rascunho, exibir: e })} />)}</div>
      </fieldset>
      <CampoSelecao rotulo="Unidade Curricular" valor={rascunho.uc === ucsFiltro[0] ? 'Todos' : rascunho.uc} opcoes={ucsFiltro} onChange={(uc) => setRascunho({ ...rascunho, uc })} />
      <CampoSelecao rotulo="Mês" valor={rascunho.mes} opcoes={mesesFiltro} onChange={(mes) => setRascunho({ ...rascunho, mes })} />
    </div>
  </FolhaModal>
  const barra = <BarraAcoes><BotaoContorno icone={<IconFiltro aria-hidden />} onClick={abrir}>Filtrar</BotaoContorno></BarraAcoes>
  // Desktop: mesmos filtros num cartão no topo, cada troca aplica na hora
  const aplicar = (parcial: Partial<typeof valor>) => setValor({ ...valor, ...parcial, aplicado: true })
  const painel = <section aria-label="Filtros de frequência" className="flex flex-col gap-4 rounded-xl bg-white p-4">
    <div className="flex flex-wrap gap-3">{['Todos', 'Presença', 'Falta', 'Justificada'].map((e) => <ChipFiltro key={e} rotulo={e} selecionado={valor.exibir === e} onChange={() => aplicar({ exibir: e })} />)}</div>
    <div className="grid grid-cols-2 gap-3">
      <CampoSelecao abrirPara="baixo" rotulo="Unidade Curricular" valor={valor.uc === ucsFiltro[0] ? 'Todos' : valor.uc} opcoes={ucsFiltro} onChange={(uc) => aplicar({ uc })} />
      <CampoSelecao abrirPara="baixo" rotulo="Mês" valor={valor.mes} opcoes={mesesFiltro} onChange={(mes) => aplicar({ mes })} />
    </div>
  </section>
  return { filtro: { ...valor, abrir, painel } satisfies FiltroFrequencia, folha, barra }
}

// ── Plano de Ensino ──
export function AbaPlano({ periodo, onPeriodo }: PropsAba) {
  const navegar = useNavegarComTransicao()
  // UC aberta fica no endereço (?uc=…, sem nova entrada no histórico): o Voltar das Competências/Funções/Objetivos retorna ao detalhe da UC
  const [params, setParams] = useSearchParams()
  const ucsPlano = [disciplinas[0], disciplinas[2]]
  const uc = ucsPlano.find((d) => d.id === params.get('uc')) ?? null
  const setUc = (d: Disciplina | null) => setParams((atual) => { const p = new URLSearchParams(atual); if (d) p.set('uc', d.id); else p.delete('uc'); return p }, { replace: true })
  if (!uc) return <div className="flex flex-col gap-4">
    <LinhaPeriodo periodo={periodo} onPeriodo={onPeriodo} />
    <ListaInfo>{ucsPlano.map((d) => <ItemInfo key={d.id} titulo={d.nome} onClick={() => setUc(d)} />)}</ListaInfo>
  </div>
  return <div className="flex flex-col gap-4">
    <LinhaPeriodo periodo={periodo} onPeriodo={onPeriodo} acao={<Button variant="outline" size="sm" className="shrink-0">Baixar Plano</Button>} />
    <div className="flex flex-col gap-2">
      <CartaoUcProfessor uc={uc.nome} professor={disciplinas[0].professor} />
      <ListaInfo>{itensPlano.map((i) => <ItemInfo key={i.id} titulo={i.titulo} onClick={() => navegar(detalhe(i.id, uc.id), 'entrar')} />)}</ListaInfo>
    </div>
    <div className="pt-[13px]"><BotaoContorno onClick={() => setUc(null)}>Voltar</BotaoContorno></div>
  </div>
}
