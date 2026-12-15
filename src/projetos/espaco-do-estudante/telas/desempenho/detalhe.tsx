import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { EmptyState, PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { CartaoArquivoAac } from '../../design-system/componentes/desempenho-aac'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { PaginaDesktop } from '../pagina-desktop'
import { atividadesAac, avaliacoesGraduacao, ucsGraduacao } from './abas-graduacao'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { BlocoTexto, CartaoDisciplina, CartaoFrequencia, CartaoNota, ChipMes, Etiqueta, ItemInfo, ListaInfo, meses, Paginacao, PainelInfo, PercentualFaltas, SeletorMes } from '../../design-system/componentes/desempenho-conteudo'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { avaliacoes, avaliacoesConceito, capacidades, criteriosIndice, disciplinas, faltasUc, itensPlano, lorem, loremLongo, semestresIndice, type UcIndice } from './dados-tecnico'
import { FolhaModal } from '../../design-system/componentes/folha-modal'
import { BlocoCapacidades, CartaoHabilidade, PainelIndices } from '../../design-system/componentes/desempenho-indice'
import { TopoRegistro } from '../../design-system/componentes/desempenho-regime'
import IconEscola from '~icons/material-symbols/school-rounded'
import IconCracha from '~icons/material-symbols/id-card-rounded'
import { ListaFichas, ListaOcorrencias } from './abas-aprendiz'
// Telas internas do Desempenho, abertas entrando pela direita (barra do topo branca com o nome da UC; Voltar sai pela
// direita): aula do dia da falta (Habilidade H1 10613), frequência da UC (65562, com o seletor de mês "Month" 56563 e
// paginação), Competências Gerais do Curso (10620), Funções (10634) e Objetivos Gerais da UC (10627).
// Endereço: /desempenho/detalhe?tipo=aula|frequencia-uc|competencias|funcoes|objetivos&uc=<id da UC>
const abrev = (mes: number) => meses[mes].slice(0, 3)
export default function DesempenhoDetalhe() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const tipo = params.get('tipo') ?? 'aula'
  const status = useScreenStatus()
  const uc = disciplinas.find((d) => d.id === params.get('uc')) ?? disciplinas[0]
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(rotasEstudante.desempenho, 'sair'))
  const [mes, setMes] = useState(9)
  const [ano, setAno] = useState(2025)
  const [seletor, setSeletor] = useState(false)
  const [pagina, setPagina] = useState(1)
  const [folhaIndice, setFolhaIndice] = useState(false)
  const [ucIndice, setUcIndice] = useState<UcIndice | undefined>()
  const item = itensPlano.find((i) => i.id === tipo)
  let corpo
  let titulo = uc.nome
  if (tipo === 'avaliacao') {
    // Aluno conceito: Avaliação e habilidades (10901), topo branco com a avaliação, a disciplina e o docente
    const avaliacao = avaliacoesConceito[Number(params.get('avaliacao') ?? 0)] ?? avaliacoesConceito[0]
    titulo = 'Avaliação'
    corpo = <>
      <TopoRegistro titulo={avaliacao.titulo} espacoLinhas={12} linhas={[{ icone: IconEscola, rotulo: 'Disciplina:', valor: uc.nome }, { icone: IconCracha, rotulo: 'Docente:', valor: avaliacao.professor }]} />
      <div className="flex flex-col gap-4 p-4">
        <CartaoHabilidade rotuloConceito="Conceito 1" conceito="A*" texto={lorem} />
        <BlocoCapacidades capacidades={capacidades} />
      </div>
    </>
  } else if (tipo === 'indice') {
    // Índice - 1º semestre (10929): IA e IAA do semestre e as UCs, que abrem a folha Detalhamento disciplina (11238 / 11255)
    const semestre = semestresIndice.find((s) => s.id === params.get('semestre')) ?? semestresIndice[0]
    titulo = semestre.nome
    corpo = <div className="flex flex-col gap-4 p-4">
      <PainelIndices titulo="Índice Acadêmico" linhas={[{ titulo: 'Aproveitamento Semestral ', apoio: 'IA (Índice de Aproveitamento Semestral)', valor: semestre.ia }, { titulo: 'Aproveitamento Acumulado', apoio: 'IAA (Índice de Aproveitamento Acumulado)', valor: semestre.iaa }]} />
      <div className="flex flex-col gap-2">{semestre.ucs.map((u) => <CartaoDisciplina key={u.id} situacao={u.situacao} esquema={u.situacao === 'Aprovado' ? 'positivo' : 'perigo'} titulo={u.nome} onClick={() => { setUcIndice(u); setFolhaIndice(true) }} />)}</div>
      <FolhaModal aberto={folhaIndice} onFechar={() => setFolhaIndice(false)} titulo={semestre.nome} divisoria className="rounded-t-2xl">
        {ucIndice && <>
          <div className="flex items-center gap-4 border-b border-[#E1E7F8] px-4 py-3"><p className="min-w-0 flex-1 text-[22px] leading-7 text-[#15161F]">{ucIndice.nome}</p><Etiqueta esquema={ucIndice.situacao === 'Aprovado' ? 'positivo' : 'perigo'}>{ucIndice.situacao}</Etiqueta></div>
          <div className="p-4"><ListaInfo className="border border-[#E1E7F8]">{criteriosIndice(ucIndice).map((c) => <ItemInfo key={c.rotulo} titulo={c.rotulo} apoio={c.apoio} fim={<Etiqueta tamanho="md" esquema={c.valor === '-' ? 'neutro' : 'marca'}>{c.valor}</Etiqueta>} />)}</ListaInfo></div>
        </>}
      </FolhaModal>
    </div>
  } else if (tipo === 'notas') {
    // Desktop (app: GradesScreen): página com as notas da UC, no lugar da folha. Aluno conceito (&conceito=1): cada avaliação abre "Avaliação e habilidades".
    const ucNotas = [...disciplinas, ...ucsGraduacao].find((d) => d.id === params.get('uc')) ?? disciplinas[0]
    const conceito = params.get('conceito') === '1'
    const lista = conceito ? avaliacoesConceito : ucsGraduacao.some((d) => d.id === ucNotas.id) ? avaliacoesGraduacao : avaliacoes
    titulo = ucNotas.nome
    corpo = <div className="flex flex-col gap-2 p-4">
      <div className="flex items-center justify-between gap-4 pb-2"><p className="text-sm leading-5 tracking-[0.25px] text-[#444655]">Notas de {ucNotas.nome}</p><Etiqueta esquema={ucNotas.esquema}>{ucNotas.situacao}</Etiqueta></div>
      {status === 'notas-vazio' && !conceito
        ? <EmptyState semBorda ilustracao={<Ilustracao nome="vazio-arquivo" tamanho={140} />} title="Nenhuma nota foi cadastrada" />
        : lista.map((a, i) => <CartaoNota key={a.titulo + a.data + i} {...a} onAbrir={conceito ? () => navegar(`${rotasEstudante.desempenhoDetalhe}?tipo=avaliacao&uc=${ucNotas.id}&avaliacao=${i}`, 'entrar') : undefined} />)}
    </div>
  } else if (tipo === 'aac') {
    // Desktop (app: AacDetailScreen): atividades da AAC numa página, no lugar da folha
    titulo = 'Atividades Acadêmicas Complementares'
    corpo = <div className="flex flex-col gap-2 p-4">
      <div className="flex items-center justify-between gap-4 pb-2"><p className="text-[22px] leading-7 text-[#15161F]">AAC</p><Etiqueta>Em Andamento</Etiqueta></div>
      {atividadesAac.map((a, i) => <CartaoArquivoAac key={i} atividade={a} />)}
    </div>
  } else if (tipo === 'fichas' || tipo === 'ocorrencias') {
    // Jovem Aprendiz: Fichas Avaliativas (10464, conteúdo 6px abaixo da barra) e Ocorrências (10780, logo abaixo da barra)
    titulo = tipo === 'fichas' ? 'Fichas Avaliativas' : 'Ocorrências'
    corpo = <div className={tipo === 'fichas' ? 'mt-[6px] p-4' : 'p-4'}>{tipo === 'fichas' ? <ListaFichas /> : <ListaOcorrencias />}</div>
  } else if (tipo === 'frequencia-uc') {
    const porPagina = 10
    const lista = faltasUc.slice((pagina - 1) * porPagina, pagina * porPagina)
    corpo = <>
      <div className="mt-[5px] flex flex-col gap-2 bg-white p-4">
        <PercentualFaltas presenca={80} limite={75} />

      </div>
      <div className="flex flex-col gap-4 p-4">
        <div className="flex items-center justify-between gap-4"><h2 className="text-base leading-6 font-bold tracking-[0.2px] !text-[#15161F]">Faltas Registradas</h2><ChipMes rotulo={meses[mes]} onClick={() => setSeletor(true)} /></div>
        <div className="flex flex-col overflow-hidden rounded-xl bg-white [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-[#E1E7F8]">
          {lista.map((f) => <CartaoFrequencia key={f.id} dia={f.dia} semana={abrev(mes)} titulo="09h30 - 10h30" apoio={uc.nome} tipo={f.tipo} onClick={f.tipo === 'Falta' ? () => navegar(`${rotasEstudante.desempenhoDetalhe}?tipo=aula&uc=${uc.id}`, 'entrar') : undefined} />)}
        </div>
        <Paginacao total={3} atual={pagina} onChange={setPagina} />
      </div>
      <SeletorMes key={String(seletor)} aberto={seletor} onFechar={() => setSeletor(false)} mes={mes} ano={ano} onConfirmar={(m, a) => { setMes(m); setAno(a); setSeletor(false) }} />
    </>
  } else if (item) {
    corpo = <div className="mt-[6px] flex flex-col gap-4 p-4">
      <PainelInfo titulo={item.titulo}>
        {tipo === 'funcoes'
          ? [loremLongo + ' ' + lorem, lorem, loremLongo, loremLongo].map((texto, i) => <BlocoTexto key={i} titulo={`Função ${i + 1}`} pesoTitulo="bold">{texto}</BlocoTexto>)
          : <BlocoTexto>{tipo === 'competencias' ? `${loremLongo} ${loremLongo} ${lorem}` : `${loremLongo} ${lorem}`}</BlocoTexto>}
      </PainelInfo>
    </div>
  } else {
    // Aula do dia da falta (Card_Info_Details_Typesetting Type=Class Details)
    corpo = <div className="mt-[6px] flex flex-col gap-4 p-4">
      <PainelInfo titulo="Marketing" apoio={<p className="flex gap-1 text-xs leading-4 tracking-[0.4px] text-[#8B8B97]"><span>Luis Fernando Schwartz</span><span aria-hidden>•</span><span>01/05/2024</span></p>}>
        <BlocoTexto titulo="Objetos de Conhecimento" pesoTitulo="bold">{lorem}</BlocoTexto>
        <BlocoTexto titulo="Estratégia de Ensino" pesoTitulo="bold">{lorem}</BlocoTexto>
        <BlocoTexto titulo="Resultado Esperado" pesoTitulo="bold">{loremLongo}</BlocoTexto>
      </PainelInfo>
    </div>
  }
  // Desktop: página da área (coluna de 692, voltar e título); o conteúdo do mobile vai sem a margem lateral de 16px
  if (!modoMobile) return <PaginaDesktop ativo="desempenho" titulo={titulo} onVoltar={voltar}><div className="-mx-4 -mt-4 flex flex-col">{corpo}</div></PaginaDesktop>
  return <>
    {!modoMobile && <PageHeader title={titulo} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo={titulo} cor="branca" onVoltar={voltar} />
      {corpo}
    </TelaMobile>
  </>
}
