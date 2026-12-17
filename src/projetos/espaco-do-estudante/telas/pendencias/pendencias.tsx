import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { AbasPilula } from '../../design-system/componentes/abas'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { CabecalhoCursoDoc, CabecalhoTela, CartaoCursoPendencia, CartaoDocumento } from '../../design-system/componentes/pendencias'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import iconePendencia from '../../design-system/ilustracoes/img/pendencias/pendencia-documentacao.svg'
import { rotasEstudante } from '../rotas-estudante'
import { comTransicao, useNavegarComTransicao } from '../transicao'
import { contar, cursosPendencia, todosAprovados } from './dados'
import { FaixaContexto } from '../faixa-contexto'
import { PaginaDesktop } from '../pagina-desktop'
import IconPessoa from '~icons/material-symbols/person-rounded'
import IconEscola from '~icons/material-symbols/school-rounded'
// Pendência de Documentação (Figma ↳ Estudante › Pendência de Documentação - NOVO): lista (1 77124, Em análise 77139,
// vazio 207600) e documentos do curso (Doc Pendente 1 77155). Fundo #F2F4F6, Voltar sai pela direita para a Home; abas
// em pílula com as contagens (trocam na hora); o curso entra pela direita nos documentos, que entram no detalhe.
// Endereço: /pendencia-documentacao?aba=pendente|analise|aprovada · estado de preview "vazio": sem documentos.
const abas = ['pendente', 'analise', 'aprovada'] as const
type Aba = (typeof abas)[number]
export default function PendenciaDocumentacao() {
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const vazio = useScreenStatus() === 'vazio'
  const [aba, setAba] = useState<Aba>((abas as readonly string[]).includes(params.get('aba') ?? '') ? params.get('aba') as Aba : 'pendente')
  const cursos = vazio ? [] : cursosPendencia
  const pend = cursos.reduce((n, c) => n + contar(c, 'Pendente'), 0)
  const anal = cursos.reduce((n, c) => n + contar(c, 'Em análise'), 0)
  const lista = aba === 'pendente' ? cursos.filter((c) => contar(c, 'Pendente')).map((c) => ({ c, situacao: `Pendente (${contar(c, 'Pendente')})`, esquema: 'aviso' as const }))
    : aba === 'analise' ? cursos.filter((c) => contar(c, 'Em análise')).map((c) => ({ c, situacao: `Em análise (${contar(c, 'Em análise')})`, esquema: 'info' as const }))
    : cursos.filter(todosAprovados).map((c) => ({ c, situacao: 'Aprovada', esquema: 'positivo' as const }))
  const abasPilula = [{ id: 'pendente', rotulo: vazio ? 'Pendente' : `Pendente (${pend})` }, { id: 'analise', rotulo: vazio ? 'Em análise' : `Em análise (${anal})` }, { id: 'aprovada', rotulo: 'Aprovada' }]
  // Desktop (Figma 96934:163997, "Pendência de Documentação - 1/2"): página com a barra do topo, descrição sob o título, abas em pílula e cartões
  // do curso (na aba Pendente a etiqueta fica à direita do curso; nas outras, acima dele)
  if (!modoMobile) return <PaginaDesktop ativo="pendencias" titulo="Pendência de Documentação" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')}>
    <div className="flex flex-col gap-6 pt-2">
    <p className="text-base leading-6 tracking-[0.5px] text-[#15161F]">Envie os documentos solicitados e acompanhe o fluxo.</p>
    <AbasPilula rotulo="Situação dos documentos" valor={aba} onChange={(id) => setAba(id as Aba)} abas={abasPilula} />
    {lista.length
      ? <div className="flex flex-col gap-2">{lista.map(({ c, situacao, esquema }) => <CartaoCursoPendencia key={c.id} etiquetaAoLado={aba === 'pendente'} situacao={situacao} esquema={esquema} curso={c.curso} matricula={c.matricula} onClick={() => navegar(`${rotasEstudante.pendenciasCurso}?curso=${c.id}`, 'entrar')} />)}</div>
      : <div className="flex flex-col items-center gap-4 p-8"><Ilustracao nome="vazio-registro" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum documento {aba === 'pendente' ? 'pendente' : aba === 'analise' ? 'em análise' : 'aprovado'}</p></div>}
    </div>
  </PaginaDesktop>
  return <>
    {!modoMobile && <PageHeader title="Pendência de Documentação" />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo="" cor="clara" onVoltar={() => navegar(rotasEstudante.inicio, 'sair')} />
      <FaixaContexto />
      <CabecalhoTela icone={iconePendencia} titulo="Pendência de Documentação" descricao="Envie os documentos solicitados e acompanhe o fluxo." />
      <div className="flex flex-col gap-4 p-4">
        <AbasPilula rotulo="Situação dos documentos" valor={aba} onChange={(id) => setAba(id as Aba)} className="-mx-4 px-4"
          abas={[{ id: 'pendente', rotulo: vazio ? 'Pendente' : `Pendente (${pend})` }, { id: 'analise', rotulo: vazio ? 'Em análise' : `Em análise (${anal})` }, { id: 'aprovada', rotulo: 'Aprovada' }]} />
        {lista.length
          ? <div className="flex flex-col gap-2">{lista.map(({ c, situacao, esquema }) => <CartaoCursoPendencia key={c.id} situacao={situacao} esquema={esquema} curso={c.curso} matricula={c.matricula} onClick={() => navegar(`${rotasEstudante.pendenciasCurso}?curso=${c.id}`, 'entrar')} />)}</div>
          : <div className="flex flex-col items-center gap-4 p-8"><Ilustracao nome="vazio-registro" tamanho={106} /><p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhum documento {aba === 'pendente' ? 'pendente' : aba === 'analise' ? 'em análise' : 'aprovado'}</p></div>}
      </div>
    </TelaMobile>
  </>
}

/** Documentos do curso (Doc Pendente 1 77155): topo na cor principal com o curso, "Documentos solicitados" e a lista. */
export function PendenciaCurso() {
  const navigate = useNavigate()
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const c = cursosPendencia.find((x) => x.id === params.get('curso')) ?? cursosPendencia[0]
  const voltar = () => (history.length > 1 ? comTransicao('sair', () => navigate(-1)) : navegar(rotasEstudante.pendencias, 'sair'))
  // Desktop (Figma "Doc Pendente 1"): cartão branco com o curso, a matrícula e o tipo; cartão "Documentos solicitados" com a lista
  if (!modoMobile) return <PaginaDesktop ativo="pendencias" titulo="Pendência de Documentação" onVoltar={voltar}>
    <section className="flex flex-col gap-2 rounded-2xl bg-white p-6 text-[#15161F]">
      <h2 className="text-[22px] leading-7 !font-bold !text-[#15161F]">{c.curso}</h2>
      {[{ icone: <IconPessoa />, texto: c.matriculaCabecalho }, { icone: <IconEscola />, texto: c.tipo }].map((l) => <span key={l.texto} className="flex items-center gap-2 text-sm leading-5 tracking-[0.25px]">
        <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-[#FFE0EE] text-[#F86EAB] [&_svg]:size-4">{l.icone}</span>{l.texto}</span>)}
    </section>
    <section className="flex flex-col gap-3 rounded-2xl bg-white p-4">
      <div className="flex flex-col gap-1"><h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Documentos solicitados</h2><p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Selecione os tipos de documentos para enviar os arquivos solicitados</p></div>
      {c.documentos.map((d) => <CartaoDocumento key={d.id} desktop titulo={d.titulo} situacao={d.situacao} reprovacoes={d.reprovacoes} onClick={() => navegar(`${rotasEstudante.pendenciasDocumento}?curso=${c.id}&doc=${d.id}`, 'entrar')} />)}
    </section>
  </PaginaDesktop>
  return <>
    {!modoMobile && <PageHeader title={`Pendência de Documentação · ${c.curso}`} />}
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white">
      <BarraTopoApp titulo="Pendência de Documentação" cor="inversa" onVoltar={voltar} />
      <CabecalhoCursoDoc curso={c.curso} matricula={c.matriculaCabecalho} tipo={c.tipo} />
      <div className="flex flex-col gap-3 px-4 py-3">
        <div className="flex flex-col gap-1"><h2 className="text-base leading-6 !font-bold tracking-[0.5px] !text-[#15161F]">Documentos solicitados</h2><p className="text-sm leading-5 tracking-[0.25px] text-[#15161F]">Selecione os tipos de documentos para enviar os arquivos solicitados</p></div>
        {c.documentos.map((d) => <CartaoDocumento key={d.id} titulo={d.titulo} situacao={d.situacao} reprovacoes={d.reprovacoes} onClick={() => navegar(`${rotasEstudante.pendenciasDocumento}?curso=${c.id}&doc=${d.id}`, 'entrar')} />)}
      </div>
    </TelaMobile>
  </>
}
