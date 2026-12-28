import { useState, type ReactNode } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { TelaMobile } from '@/components/wf'
import { Button } from '@/components/ui/button'
import { modoMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import IconEscola from '~icons/material-symbols/school-rounded'
import { AbasM3 } from '../../design-system/componentes/abas-m3'
import { CabecalhoApp, CabecalhoDesktop } from '../../design-system/componentes/cabecalhos'
import { CartaoFichaCotista, CartaoResumoCotista } from '../../design-system/componentes/cotistas'
import { CampoBuscaCotista, CartaoCursoCotista, CartaoOcorrenciaCotista, FiltroCotista } from '../../design-system/componentes/monitor'
import { NavTopoEE, RodapeInstitucional } from '../../design-system/componentes/nav-desktop'
import { itensTopoMonitor } from '../itens-topo-desktop'
import { RodapeEstudante } from '../navegacao-estudante'
import { rotasEstudante } from '../rotas-estudante'
import { TelaCheiaDesktop } from '../tela-cheia-desktop'
import { alunosCotista, cursosCotista, fichaPreenchida, fichasPendentes, monitor, ocorrenciasAtivas, ocorrenciasDe, tituloMotivo, useDadosMonitor, type AlunoCotista } from './dados'
// Acompanhamento de cotista do Monitor (Figma ↳ Monitor, seção "Acompanhamento de cotista", mobile 96800:108078 e desktop 96799:19725). Três telas:
//   Cursos   (/acompanhamento)         = "Acompanhamento do Jovem Aprendiz": um card por curso/turma.
//   Alunos   (/acompanhamento/alunos)  = busca por nome ou matrícula, filtros Todos / Fichas avaliativas / Ocorrências (ponto vermelho com pendências) e um
//                                        card por aluno com os contadores; no filtro de fichas, o botão "Responder Fichas Avaliativas".
//   Detalhe  (/acompanhamento/aluno)   = nome, matrícula e as abas Fichas Avaliativas (Sem preenchimento / Preenchido + "Ver arquivo") e Ocorrências (filtros
//                                        e "Nova ocorrência"). O preenchimento da ficha está em ficha-avaliativa.tsx e as ocorrências (nova, editar, detalhe e cancelar) em ocorrencia.tsx.
// No mobile cada tela é um quadro de 360px com Voltar; no desktop, a mesma coluna (720px) sob o menu do topo. Dados fictícios.
const doisDigitos = (n: number) => String(n).padStart(2, '0')
const semAcento = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
type Filtro = 'todos' | 'fichas' | 'ocorrencias'
/** Moldura das telas do Monitor: mobile (TelaMobile 360x800 com Voltar) ou desktop (menu do topo e coluna de 720px). `fundo="branco"` e `rodapePlano` servem à ficha avaliativa. */
export function TelaMonitor({ titulo, onVoltar, comAbas, rodape, rodapePlano, fundo = 'cinza', children }: { titulo: string; onVoltar?: () => void; comAbas?: boolean; rodape?: ReactNode; rodapePlano?: boolean; fundo?: 'cinza' | 'branco'; children: ReactNode }) {
  const navigate = useNavigate()
  const branco = fundo === 'branco'
  if (modoMobile) return <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" classeTopo={branco ? 'bg-white text-foreground' : 'bg-[#F2F4F6] text-foreground'} conteudoClassName={branco ? 'bg-white' : 'bg-[#F2F4F6]'}
    rodape={comAbas ? <RodapeEstudante ativo="acompanhamento" /> : rodape ? (rodapePlano ? rodape : <div className="bg-[#F2F4F6] px-4 pt-2 pb-2">{rodape}</div>) : undefined}>
    <CabecalhoApp titulo={titulo} inicio={onVoltar ? 'voltar' : undefined} onInicio={onVoltar} alinhamento={onVoltar ? undefined : 'centro'} className="pt-2" />
    {children}
  </TelaMobile>
  const ir = (id: string) => { const rota = (rotasEstudante as Record<string, string>)[id]; if (rota) navigate(rota) }
  return <TelaCheiaDesktop>
    <NavTopoEE itens={itensTopoMonitor} ativo="acompanhamento" onSelect={ir} onLogo={() => navigate(rotasEstudante.inicio)} onSair={() => navigate(rotasEstudante.entrar)}
      usuario={{ nome: monitor.nome, src: monitor.foto, onClick: () => navigate(rotasEstudante.perfil) }} />
    <main className="mx-auto flex w-full max-w-[720px] flex-col gap-4 px-6 py-8">
      <CabecalhoDesktop titulo={titulo} onVoltar={onVoltar} />
      <div className={cn('flex flex-col gap-4', branco && 'overflow-hidden rounded-2xl bg-white')}>{children}{branco && rodape}</div>
      {!branco && rodape}
    </main>
    <RodapeInstitucional variante="claro" />
  </TelaCheiaDesktop>
}
/** Cursos e turmas do Monitor. */
export function AcompanhamentoCursos() {
  const navigate = useNavigate()
  return <TelaMonitor titulo="" onVoltar={() => navigate(rotasEstudante.inicio)} comAbas>
    <div className="flex flex-col items-center gap-2 px-4 pt-2 pb-4 text-center">
      <span className="grid size-12 place-items-center rounded-xl text-[var(--edu-p-600)] [&_svg]:size-10"><IconEscola aria-hidden /></span>
      <h1 className="text-2xl leading-8 !font-normal !text-[#15161F]">Acompanhamento do<br />Jovem Aprendiz</h1>
      <p className="text-xs leading-4 text-[#15161F]">Acompanhe e avalie os alunos</p>
    </div>
    <ul className="flex flex-col gap-4 px-4 pb-6">
      {cursosCotista.map((c) => <li key={c.id}><CartaoCursoCotista nome={c.nome} modalidade={c.modalidade} empresa={c.empresa} turma={c.turma} onClick={() => navigate(`${rotasEstudante.acompanhamentoAlunos}?curso=${c.id}`)} /></li>)}
    </ul>
  </TelaMonitor>
}
/** Alunos de um curso, com busca e filtros. */
export function AcompanhamentoAlunos() {
  useDadosMonitor()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const curso = cursosCotista.find((c) => c.id === params.get('curso')) ?? cursosCotista[0]
  const [filtro, setFiltro] = useState<Filtro>((params.get('filtro') as Filtro) || 'todos')
  const [busca, setBusca] = useState('')
  const doCurso = alunosCotista.filter((a) => a.curso === curso.id)
  const q = semAcento(busca.trim())
  const lista = doCurso.filter((a) => (!q || semAcento(a.nome).includes(q) || a.matricula.includes(q)) && (filtro === 'todos' || (filtro === 'fichas' ? fichasPendentes(a) > 0 : ocorrenciasAtivas(a.id).length > 0)))
  const temFichas = doCurso.some((a) => fichasPendentes(a) > 0)
  const temOcorrencias = doCurso.some((a) => ocorrenciasAtivas(a.id).length > 0)
  const abrir = (a: AlunoCotista) => navigate(`${rotasEstudante.acompanhamentoAluno}?curso=${curso.id}&aluno=${a.id}`)
  const responder = filtro === 'fichas' && lista.length > 0 ? <Button size="lg" className="w-full rounded-full" onClick={() => navigate(`${rotasEstudante.fichaAvaliativa}?curso=${curso.id}`)}>Responder Fichas Avaliativas</Button> : undefined
  return <TelaMonitor titulo={curso.nome} onVoltar={() => navigate(rotasEstudante.acompanhamento)} rodape={responder}>
    <div className="flex flex-col gap-3 bg-white px-4 pt-2 pb-4">
      <CampoBuscaCotista valor={busca} onChange={setBusca} />
      <div role="group" aria-label="Filtros" className="flex gap-2 overflow-x-auto">
        <FiltroCotista rotulo="Todos" selecionado={filtro === 'todos'} onClick={() => setFiltro('todos')} />
        <FiltroCotista rotulo="Fichas avaliativas" selecionado={filtro === 'fichas'} aviso={temFichas} onClick={() => setFiltro('fichas')} />
        <FiltroCotista rotulo="Ocorrências" selecionado={filtro === 'ocorrencias'} aviso={temOcorrencias} onClick={() => setFiltro('ocorrencias')} />
      </div>
    </div>
    <ul className={cn('flex flex-col gap-3 p-4', responder && 'pb-4')}>
      {lista.length === 0 && <li className="rounded-xl bg-white p-6 text-center text-sm leading-5 text-[#8B8B97]">Nenhum aluno encontrado</li>}
      {lista.map((a) => <li key={a.id}><button type="button" onClick={() => abrir(a)} className="block w-full rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--edu-p-600)] active:opacity-90">
        <CartaoResumoCotista nome={a.nome} matricula={a.matricula} contadores={[{ rotulo: 'Ficha Avaliativa', valor: fichasPendentes(a) }, { rotulo: 'Ocorrências', valor: ocorrenciasAtivas(a.id).length }].filter((c) => c.valor > 0).map((c) => ({ ...c, valor: doisDigitos(c.valor) }))} />
      </button></li>)}
    </ul>
  </TelaMonitor>
}
/** Detalhe do aluno: fichas avaliativas e ocorrências. */
export function AcompanhamentoAluno() {
  useDadosMonitor()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const curso = cursosCotista.find((c) => c.id === params.get('curso')) ?? cursosCotista[0]
  const aluno = alunosCotista.find((a) => a.id === params.get('aluno')) ?? alunosCotista[0]
  const [aba, setAba] = useState(params.get('aba') === 'ocorrencias' ? 'ocorrencias' : 'fichas')
  const [filtro, setFiltro] = useState<'todas' | 'acompanhamento' | 'cancelada'>('todas')
  const ocorrencias = ocorrenciasDe(aluno.id).filter((o) => (filtro === 'todas' || o.situacao === filtro))
  const nova = aba === 'ocorrencias' ? <Button size="lg" className="w-full rounded-full" onClick={() => navigate(`${rotasEstudante.novaOcorrencia}?curso=${curso.id}&aluno=${aluno.id}`)}>Nova ocorrência</Button> : undefined
  return <TelaMonitor titulo={curso.nome} onVoltar={() => navigate(`${rotasEstudante.acompanhamentoAlunos}?curso=${curso.id}`)} rodape={nova}>
    <div className="flex flex-col gap-2 px-4 pt-2 pb-2">
      <h1 className="text-[22px] leading-7 font-bold !text-[#15161F]">{aluno.nome}</h1>
      <p className="flex items-center gap-2 text-xs leading-4 text-[#15161F]"><span aria-hidden className="grid size-6 place-items-center rounded-full bg-[#F9E0F1] text-[#8F0041] [&>svg]:size-3.5"><IconEscola /></span>Matrícula {aluno.matricula}</p>
    </div>
    <AbasM3 rotulo="Acompanhamento do aluno" valor={aba} onChange={setAba} abas={[{ id: 'fichas', rotulo: 'Fichas Avaliativas', aviso: fichasPendentes(aluno) > 0 }, { id: 'ocorrencias', rotulo: 'Ocorrências', aviso: ocorrenciasAtivas(aluno.id).length > 0 }]} />
    <div className="flex flex-col gap-3 p-4">
      {aba === 'fichas' && <ul className="flex flex-col gap-2">
        {aluno.fichas.length === 0 && <li className="rounded-xl bg-white p-6 text-center text-sm leading-5 text-[#8B8B97]">Nenhuma ficha avaliativa</li>}
        {aluno.fichas.map((f) => <li key={f.id}><CartaoFichaCotista etiqueta={fichaPreenchida(f) ? 'Preenchido' : 'Sem preenchimento'} esquema={fichaPreenchida(f) ? 'positivo' : 'perigo'} titulo={f.titulo} periodo={f.periodo} acao={fichaPreenchida(f) ? 'Ver arquivo' : undefined} /></li>)}
      </ul>}
      {aba === 'ocorrencias' && <>
        <div role="group" aria-label="Filtros" className="flex gap-2 overflow-x-auto">
          <FiltroCotista rotulo="Todas" selecionado={filtro === 'todas'} onClick={() => setFiltro('todas')} />
          <FiltroCotista rotulo="Em acompanhamento" selecionado={filtro === 'acompanhamento'} onClick={() => setFiltro('acompanhamento')} />
          <FiltroCotista rotulo="Canceladas" selecionado={filtro === 'cancelada'} onClick={() => setFiltro('cancelada')} />
        </div>
        <ul className="flex flex-col gap-2">
          {ocorrencias.length === 0 && <li className="rounded-xl bg-white p-6 text-center text-sm leading-5 text-[#8B8B97]">Nenhuma ocorrência</li>}
          {ocorrencias.map((o) => <li key={o.id}><CartaoOcorrenciaCotista titulo={tituloMotivo[o.motivo]} data={o.criadaEm.split(' às ')[0]} codigo={o.codigo} cancelada={o.situacao === 'cancelada'} onClick={() => navigate(`${rotasEstudante.ocorrencia}?curso=${curso.id}&aluno=${aluno.id}&id=${o.id}`)} /></li>)}
        </ul>
      </>}
    </div>
  </TelaMonitor>
}
