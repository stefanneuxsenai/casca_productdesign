import { useState, type ReactNode } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { useNavigate, useSearchParams } from 'react-router-dom'
import IconCasa from '~icons/material-symbols/home-rounded'
import IconSino from '~icons/material-symbols/notifications-rounded'
import IconDoc from '~icons/material-symbols/description-rounded'
import IconCartao from '~icons/material-symbols/credit-card-rounded'
import IconGrafico from '~icons/material-symbols/bar-chart-rounded'
import IconAssina from '~icons/material-symbols/draw-rounded'
import IconAjuda from '~icons/material-symbols/help-rounded'
import IconMais from '~icons/material-symbols/more-vert-rounded'
import IconInfo from '~icons/material-symbols/info-rounded'
import IconEscola from '~icons/material-symbols/school-rounded'
import IconPessoa from '~icons/material-symbols/person-rounded'
import IconCalendario from '~icons/material-symbols/calendar-month-rounded'
import { BotaoIcone, FabFechar } from '../../design-system/componentes/acoes'
import { CabecalhoDesktop } from '../../design-system/componentes/cabecalhos'
import { CabecalhoDesempenhoDesktop } from '../../design-system/componentes/cabecalhos-produto'
import { AbasPrimarias, FolhaPeriodo, SeletorPeriodo, usePeriodo } from '../../design-system/componentes/desempenho'
import { Etiqueta, Paginacao } from '../../design-system/componentes/desempenho-conteudo'
import { BlocoCapacidades } from '../../design-system/componentes/desempenho-indice'
import { CartaoInstrumento } from '../../design-system/componentes/desempenho-regime'
import { DialogoCentral } from '../../design-system/componentes/assinaturas'
import { LinhaDoTempo } from '../../design-system/componentes/etapas'
import { NavTopoEE, type ItemTopo } from '../../design-system/componentes/nav-desktop'
import { IconeCirculo } from '../../design-system/icones/icone-educa'
import { rotasEstudante } from '../rotas-estudante'
import { AbaFrequencia, AbaBoletim, AbaPlano, useFiltroFrequencia } from './abas-tecnico'
import { ucsAprendiz } from './abas-aprendiz'
import { AbaNiveis, AbaRegistros } from './competencia'
import type { Cenario } from './dados'
import { useAbaNaUrl } from './use-aba-url'
import { complementares, descricaoCapacidade, historicoDoInstrumento, instrumentos, niveisDesempenho, significadoNiveis, ucsCompetencia, type Instrumento } from './dados-tecnico'
// Avaliação por competência (AI) na versão desktop (Figma ↳ Estudante › Desempenho › seção "Avaliação por competência AI"
// 98628:107088): barra do topo NavTopoEE (Desempenho ativo), coluna central de 692px sobre #F2F4F6 e, dentro dela, os mesmos
// componentes do mobile. É a versão mostrada quando o protótipo não está no modo mobile (`!modoMobile`).
//   CursoAprendizDesktop     = D1 Boletim, D2 Níveis de desempenho, Frequência, Plano de Ensino e Registros Pedagógicos
//                              (Registros por último): CabecalhoDesempenhoDesktop + o conteúdo de cada aba.
//   DesempenhoNiveisDesktop  = D3 UC: card da UC (situação, docentes, abas Instrumento Avaliativo /
//                              Complementar) e os instrumentos; "Visualizar" abre a página do instrumento (DesempenhoInstrumentoDesktop, 5 capacidades por
//                              página) e o botão de informação abre o diálogo "Informação importante".
const itensTopo: ItemTopo[] = [
  { id: 'inicio', rotulo: 'Início', icone: <IconCasa /> }, { id: 'notificacoes', rotulo: 'Notificações', icone: <IconSino />, aviso: true }, { id: 'requerimentos', rotulo: 'Requerimentos', icone: <IconDoc /> },
  { id: 'financeiro', rotulo: 'Financeiro', icone: <IconCartao /> }, { id: 'desempenho', rotulo: 'Desempenho', icone: <IconGrafico /> }, { id: 'assinaturas', rotulo: 'Assinaturas', icone: <IconAssina /> },
  { id: 'ajuda', rotulo: 'Ajuda', icone: <IconAjuda /> }, { id: 'mais', rotulo: 'Mais opções', icone: <IconMais /> },
]
const esquema = (nivel: string) => niveisDesempenho[nivel] ?? 'info'

/** Página desktop: NavTopoEE + coluna de 692px com o cabeçalho de página (voltar e título). */
function PaginaDesktop({ titulo, onVoltar, children }: { titulo: string; onVoltar: () => void; children: ReactNode }) {
  const navigate = useNavigate()
  const ir = (id: string) => { const rota = (rotasEstudante as Record<string, string>)[id]; if (rota) navigate(rota) }
  // Tela inteira do Espaço do Estudante: cobre o menu lateral e o topo do sistema (AppShell), como as telas com telaCheia;
  // as rotas são compartilhadas com os outros cursos, por isso não dá para marcar a rota inteira como telaCheia.
  return <div className="fixed inset-0 z-40 overflow-y-auto bg-[#F2F4F6]">
    <NavTopoEE itens={itensTopo} ativo="desempenho" onSelect={ir} />
    <main className="mx-auto flex w-[692px] max-w-full flex-col gap-4 pt-9 pb-12">
      <CabecalhoDesktop titulo={titulo} onVoltar={onVoltar} />
      {children}
    </main>
  </div>
}

const abasDesktop = [
  { id: 'boletim', rotulo: 'Boletim' }, { id: 'niveis', rotulo: 'Níveis de desempenho' }, { id: 'frequencia', rotulo: 'Frequência' },
  { id: 'plano', rotulo: 'Plano de Ensino' }, { id: 'registros', rotulo: 'Registros Pedagógicos' },
]

export function CursoAprendizDesktop({ cenario, abaInicial }: { cenario: Cenario; abaInicial?: string }) {
  const navigate = useNavigate()
  const [aba, setAba] = useAbaNaUrl('aba', abasDesktop.some((a) => a.id === abaInicial) ? abaInicial! : 'boletim', abasDesktop.map((a) => a.id))
  const periodo = usePeriodo()
  const frequencia = useFiltroFrequencia()
  const c = cenario.cabecalho
  const propsAba = { periodo: periodo.periodo, periodos: cenario.periodos.itens, onPeriodo: periodo.abrir }
  return <PaginaDesktop titulo="Desempenho" onVoltar={() => navigate(rotasEstudante.desempenho)}>
    {/* Card do curso: dados do CabecalhoDesempenhoDesktop e as mesmas abas (AbasPrimarias clara) do card da UC */}
    <section className="flex flex-col gap-3 rounded-2xl bg-white px-6 pt-6">
      <CabecalhoDesempenhoDesktop className="!p-0" situacao={c.situacao} curso={c.curso}
        linhas={[{ icone: <IconInfo />, texto: c.turma }, { icone: <IconEscola />, texto: c.tipo }, { icone: <IconPessoa />, texto: c.matricula }]} abas={[]} aba="" onAba={() => undefined} />
      <AbasPrimarias cor="clara" compacta abas={abasDesktop} valor={aba} onChange={setAba} rotulo="Seções do desempenho" />
    </section>
    {aba === 'boletim' && <AbaBoletim {...propsAba} rotuloBaixar="Baixar boletim do período" ucs={ucsAprendiz} desktop />}
    {aba === 'niveis' && <AbaNiveis {...propsAba} />}
    {aba === 'frequencia' && <AbaFrequencia {...propsAba} filtro={frequencia.filtro} />}
    {aba === 'plano' && <AbaPlano {...propsAba} />}
    {aba === 'registros' && <div className="flex flex-col gap-4"><SeletorPeriodo rotulo={periodo.periodo ?? 'Período'} onClick={periodo.abrir} /><AbaRegistros /></div>}
    {frequencia.folha}
    <FolhaPeriodo aberto={periodo.aberta} onFechar={periodo.fechar} titulo={cenario.periodos.titulo} periodos={cenario.periodos.itens} valor={periodo.periodo} onEscolher={periodo.escolher} />
  </PaginaDesktop>
}

const porPagina = 5

export function DesempenhoNiveisDesktop({ ucId }: { ucId: string | null }) {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const uc = ucsCompetencia.find((u) => u.id === ucId && u.desempenho) ?? ucsCompetencia[0]
  const [aba, setAba] = useAbaNaUrl('tipo', params.get('tipo') === 'complementar' ? 'complementar' : 'instrumentos', ['instrumentos', 'complementar'])
  const [info, setInfo] = useState(false)
  const lista = aba === 'instrumentos' ? instrumentos : complementares
  const voltarCurso = () => navigate(`${rotasEstudante.desempenhoCurso}?curso=jovem-aprendiz&aba=niveis`)
  return <PaginaDesktop titulo="Níveis de desempenho" onVoltar={voltarCurso}>
    <section className="flex flex-col gap-3 rounded-2xl bg-white px-6 pt-6">
      <div className="flex items-start gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{uc.nome}</h2>
          <Etiqueta tamanho="md" esquema={esquema(uc.desempenho ?? '')}>{uc.desempenho}</Etiqueta>
          <p className="flex items-center gap-2 text-sm leading-5 text-[#15161F]"><IconeCirculo icone={IconPessoa} estilo="secundario" tamanho="sm" />Docentes: {uc.docentes}</p>
        </div>
        <BotaoIcone rotulo="Informações importantes" tamanho="pequeno" onClick={() => setInfo(true)} icone={<IconInfo aria-hidden />} />
      </div>
      <AbasPrimarias cor="clara" compacta abas={[{ id: 'instrumentos', rotulo: `Instrumento Avaliativo (${instrumentos.length})` }, { id: 'complementar', rotulo: `Complementar (${complementares.length})` }]} valor={aba} onChange={setAba} rotulo="Tipos de avaliação" />
    </section>
    <div className="flex flex-col gap-2">
      {lista.map((i) => <CartaoInstrumento key={i.id} titulo={i.titulo} tipo={i.tipo} datas={[{ rotulo: 'Data', valor: i.data }]} onVisualizar={() => navigate(`${rotasEstudante.desempenhoInstrumento}?uc=${uc.id}&id=${i.id}`)} />)}
    </div>
    {/* Modal - Informação - niveis de desempenho (98642:120388): diálogo central de 570px, título e fechar, texto e o significado de cada nível */}
    <DialogoCentral aberto={info} onFechar={() => setInfo(false)} titulo="Informação importante" semTitulo className="w-[570px] max-w-[calc(100%-32px)] gap-0 rounded-2xl p-0">
      <div className="relative flex h-14 items-center border-b border-[#E1E7F8] px-4"><DialogPrimitive.Title className="text-base leading-6 !font-bold !text-[#15161F]">Informação importante</DialogPrimitive.Title><FabFechar className="absolute top-1.5 right-2" onClick={() => setInfo(false)} /></div>
      <div className="flex flex-col gap-3 p-4">
        <p className="text-[22px] leading-7 !font-bold text-[#15161F]">Os dados ainda podem ser atualizados até o encerramento da Unidade Curricular</p>
        <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">Em cada instrumento avaliativo ou complementar, você recebe um status para cada capacidade:</p>
        <ul className="list-disc pl-6 text-base leading-6 tracking-[0.5px] text-[#15161F]">{significadoNiveis.map((s) => <li key={s.nivel}><b>{s.nivel}:</b> {s.texto}</li>)}</ul>
      </div>
    </DialogoCentral>
  </PaginaDesktop>
}

// Níveis de desempenho do instrumento no desktop (Figma 98642:120411): card com o instrumento (título 22 Bold, tipo e
// "Data:" com ícone) e o histórico de status (recolhido, dentro de caixa com contorno); embaixo, as capacidades em página
// de 5 com Paginacao. Mesma rota do mobile (/desempenho/instrumento?uc=…&id=…).
export function DesempenhoInstrumentoDesktop({ instrumento, voltar }: { instrumento: Instrumento; voltar: () => void }) {
  const [pagina, setPagina] = useState(1)
  const capacidades = instrumento.capacidades
  const visiveis = capacidades.slice((pagina - 1) * porPagina, pagina * porPagina)
  return <PaginaDesktop titulo="Níveis de desempenho" onVoltar={voltar}>
    <section className="flex flex-col gap-3 rounded-2xl bg-white p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{instrumento.titulo}</h2>
        <p className="text-base leading-6 tracking-[0.5px] text-[#8B8B97]">{instrumento.tipo}</p>
      </div>
      <p className="flex items-center gap-2 text-sm leading-5 text-[#15161F]"><IconeCirculo icone={IconCalendario} estilo="secundario" tamanho="sm" />Data: {instrumento.data}</p>
      <div className="rounded-xl border border-[#E1E7F8] px-4 py-2"><LinhaDoTempo recolhivel linhaUnica rotulo="Histórico de status" itens={historicoDoInstrumento(instrumento)} /></div>
    </section>
    <div className="rounded-2xl bg-white p-3">
      <BlocoCapacidades plano total={capacidades.length} titulo="Capacidades avaliadas" capacidades={visiveis.map((c) => ({ titulo: c.titulo, situacao: c.nivel, esquema: esquema(c.nivel), texto: descricaoCapacidade, data: instrumento.data }))} />
    </div>
    {capacidades.length > porPagina && <Paginacao total={Math.ceil(capacidades.length / porPagina)} atual={pagina} onChange={setPagina} />}
  </PaginaDesktop>
}