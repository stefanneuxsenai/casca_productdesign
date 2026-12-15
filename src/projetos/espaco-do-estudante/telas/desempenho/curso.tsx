import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import IconInfo from '~icons/material-symbols/info-rounded'
import IconEscola from '~icons/material-symbols/school-rounded'
import IconPessoa from '~icons/material-symbols/person-rounded'
import { EmptyState, TelaMobile } from '@/components/wf'
import { CabecalhoDesempenhoDesktop } from '../../design-system/componentes/cabecalhos-produto'
import { PaginaDesktop } from '../pagina-desktop'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { Skeleton } from '@/components/ui/skeleton'
import { AbasPrimarias, BarraTopoApp, CabecalhoDesempenho, DialogoPeriodo, PeriodoContexto, SeletorPeriodo, usePeriodo } from '../../design-system/componentes/desempenho'
import { ErroCarregar } from '../../design-system/componentes/home-desktop'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { AbaBoletim, AbaFrequencia, AbaNotas, AbaPlano, useFiltroFrequencia } from './abas-tecnico'
import { AbaJovemAprendiz, ucsAprendiz } from './abas-aprendiz'
import { AbaAcompanhamento, AbaParecer, AbaPei, AbaRa, AbaRegime } from './abas-ensino-medio'
import { AbaIndice } from './abas-indice'
import { AbaNiveis, AbaRegistros } from './competencia'
import { CursoAprendizDesktop } from './competencia-desktop'
import { AbaAac, avaliacoesGraduacao, criteriosGraduacao, ucsGraduacao } from './abas-graduacao'
import { cenarios, type IdCenario } from './dados'
import { useAbaNaUrl } from './use-aba-url'
// Desempenho do curso (Figma ↳ Estudante › Desempenho: [local] Header Desempenho + abas de cada cenário). A barra do
// topo fica fixa na cor principal; Voltar sai pela direita para a lista. As abas trocam na hora (como no Figma).
// Barra "Cards Desempenho": seletor de período (menu suspenso do app; Figma: folha Período) e, no Boletim, "Baixar boletim do período" (abre o
// diálogo "Selecione o período"). O conteúdo de cada aba entra nas próximas fases do plano (docs/plano-desempenho.md).
// Endereço: /desempenho/curso?curso=tecnico|tecnico-conceito|ensino-medio|jovem-aprendiz|graduacao|indice&aba=…
// Os cursos vêm da lista (cursosDoPerfil, conforme o perfil na casca); o estado de preview só traz variações de tela.
// App (report_tab): o botão do boletim é "Acessar boletim" em todos os cursos (Figma: "Baixar boletim do período")
const rotuloBoletim = 'Acessar boletim'
// Recria a tela quando o curso ou o estado de preview mudam; a aba fica no endereço (useAbaNaUrl) para o Voltar das telas internas retornar à mesma aba
export default function DesempenhoCurso() {
  const [params] = useSearchParams()
  const status = useScreenStatus()
  return <DesempenhoCursoTela key={`${params.get('curso')}|${status}`} />
}
function DesempenhoCursoTela() {
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const status = useScreenStatus()
  const id: IdCenario = (params.get('curso') as IdCenario) in cenarios ? params.get('curso') as IdCenario : 'tecnico'
  const cenario = cenarios[id]
  const abas = cenario.abas
  // Cada curso abre na sua aba inicial (Figma: ensino médio no RA, Índice na própria aba, conceito nas Notas)
  const abaInicial = params.get('aba') ?? cenario.abaInicial ?? 'boletim'
  const [aba, setAba] = useAbaNaUrl('aba', abas.some((a) => a.id === abaInicial) ? abaInicial : abas[0].id, abas.map((a) => a.id))
  const atual = abas.find((a) => a.id === aba) ?? abas[0]
  const periodo = usePeriodo()
  const [baixar, setBaixar] = useState(false)
  const voltar = () => navegar(rotasEstudante.desempenho, 'sair')
  const textoBaixar = aba === 'boletim' ? rotuloBoletim : undefined
  // Abas já prototipadas (fase 2: Técnico). Boletim, Notas e Frequência do Técnico servem também ao ensino médio.
  const tecnico = id === 'tecnico' || id === 'tecnico-conceito' || id === 'ensino-medio' || id === 'indice'
  const propsAba = { periodo: periodo.periodo, periodos: cenario.periodos.itens, onPeriodo: periodo.abrir }
  const frequencia = useFiltroFrequencia()
  const graduacao = id === 'graduacao'
  const aprendiz = id === 'jovem-aprendiz'
  const medio = id === 'ensino-medio'
  const conteudo = (medio || id === 'graduacao') && aba === 'parecer' ? <AbaParecer />
    : medio && aba === 'ra' ? <AbaRa />
    : medio && aba === 'pei' ? <AbaPei periodo={periodo.periodo} onPeriodo={periodo.abrir} />
    : medio && aba === 'regime' ? <AbaRegime periodo={periodo.periodo} onPeriodo={periodo.abrir} />
    : id === 'indice' && aba === 'indice' ? <AbaIndice />
    : aprendiz && aba === 'niveis' ? <AbaNiveis {...propsAba} />
    : aprendiz && aba === 'registros' ? <AbaRegistros />
    : medio && aba === 'acompanhamento' ? <AbaAcompanhamento periodo={periodo.periodo} onPeriodo={periodo.abrir} />
    : aprendiz && aba === 'boletim' ? <AbaBoletim {...propsAba} rotuloBaixar={textoBaixar} ucs={ucsAprendiz} />
    : aprendiz && aba === 'frequencia' ? <AbaFrequencia {...propsAba} filtro={frequencia.filtro} />
    : aprendiz && aba === 'jovem-aprendiz' ? <AbaJovemAprendiz />
    : graduacao && aba === 'boletim' ? <AbaBoletim {...propsAba} rotuloBaixar={textoBaixar} ucs={ucsGraduacao} criteriosUc={criteriosGraduacao} />
    : graduacao && aba === 'notas' ? <AbaNotas {...propsAba} ucs={ucsGraduacao} avaliacoesUc={avaliacoesGraduacao} ucsSemNotas={new Set()} />
    : graduacao && aba === 'frequencia' ? <AbaFrequencia {...propsAba} filtro={frequencia.filtro} filtroNoTopo />
    : graduacao && aba === 'aac' ? <AbaAac />
    : tecnico && aba === 'boletim' ? <AbaBoletim {...propsAba} rotuloBaixar={textoBaixar} />
    : tecnico && aba === 'notas' ? <AbaNotas {...propsAba} conceito={id === 'tecnico-conceito'} />
    : tecnico && aba === 'frequencia' ? <AbaFrequencia {...propsAba} filtro={frequencia.filtro} />
    : (id === 'tecnico' || id === 'tecnico-conceito') && aba === 'plano' ? <AbaPlano {...propsAba} />
    : null
  // Avaliação por competência (AI) no desktop: página própria (Figma 98628:107088), com os mesmos componentes do mobile
  if (!modoMobile && aprendiz) return <CursoAprendizDesktop cenario={cenario} abaInicial={aba} />
  const barraFiltrar = conteudo && !graduacao && aba === 'frequencia' && mostraBarraFiltrar(status) ? frequencia.barra : undefined
  const corpo = status === 'carregando' ? <div role="status" aria-label="Carregando" className="flex flex-col gap-2">{[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-16 w-full rounded-xl bg-[#DADBDD]" />)}</div>
    : status === 'erro' ? <ErroCarregar className="p-8" />
    : conteudo ?? <>
      <div className="flex h-8 items-center justify-between gap-4">
        <SeletorPeriodo rotulo={periodo.periodo ?? 'Período'} onClick={periodo.abrir} />
        {textoBaixar && <Button variant="outline" size="sm" onClick={() => setBaixar(true)} className="shrink-0">{textoBaixar}</Button>}
      </div>
      <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-registro" tamanho={88} />} title={`${atual.rotulo}: em construção`}
        description={<>Conteúdo desta aba na fase {atual.fase} do plano, a partir do Figma: <strong>{atual.figma}</strong>.</>} />
    </>
  const sobreposicoes = <>
    {frequencia.folha}
    <DialogoPeriodo aberto={baixar} onFechar={() => setBaixar(false)} periodos={cenario.periodos.itens} onEscolher={() => setBaixar(false)} />
  </>
  const contextoPeriodo = { periodo: periodo.periodo, periodos: cenario.periodos.itens, escolher: periodo.escolher }
  // Desktop (app: performance_details_screen + performance_appbar com !isXs): página da área com o cartão branco do curso
  // (situação, curso, Turma, Modalidade, Matrícula) e as abas; o conteúdo da aba vem embaixo, com o comportamento Desktop do app
  if (!modoMobile) {
    const c = cenario.cabecalho
    return <PeriodoContexto.Provider value={contextoPeriodo}>
      <PaginaDesktop ativo="desempenho" titulo="Desempenho" onVoltar={voltar}>
        <section className="flex flex-col gap-3 rounded-2xl bg-white px-6 pt-6">
          <CabecalhoDesempenhoDesktop className="!p-0" situacao={c.situacao} curso={c.curso} abas={[]} aba="" onAba={() => undefined}
            linhas={[{ icone: <IconInfo />, texto: c.turma }, { icone: <IconEscola />, texto: c.tipo }, { icone: <IconPessoa />, texto: c.matricula }]} />
          <AbasPrimarias cor="clara" abas={abas} valor={aba} onChange={setAba} rotulo="Seções do desempenho" />
        </section>
        {corpo}
        {sobreposicoes}
      </PaginaDesktop>
    </PeriodoContexto.Provider>
  }
  return <PeriodoContexto.Provider value={contextoPeriodo}>
    <TelaMobile key={id} barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]" rodape={barraFiltrar}>
      <BarraTopoApp titulo="Desempenho" cor="inversa" onVoltar={voltar} />
      <CabecalhoDesempenho curso={cenario.cabecalho} abas={abas} aba={aba} onAba={setAba} abasCompactas={aprendiz} />
      <div className="flex flex-col gap-4 p-4">{corpo}</div>
    </TelaMobile>
    {sobreposicoes}
  </PeriodoContexto.Provider>
}
// A barra fixa "Filtrar" aparece na frequência por dia (no estado inicial o botão fica no cartão; por UC não há filtro)
function mostraBarraFiltrar(status: string) { return status !== 'frequencia-inicial' && status !== 'frequencia-por-uc' }
