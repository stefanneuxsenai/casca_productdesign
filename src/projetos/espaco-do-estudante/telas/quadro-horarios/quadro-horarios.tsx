import { useEffect, useState } from 'react'
import IconAnterior from '~icons/material-symbols/chevron-left-rounded'
import IconProximo from '~icons/material-symbols/chevron-right-rounded'
import IconSetaBaixo from '~icons/material-symbols/arrow-drop-down-rounded'
import IconBaixarArquivo from '~icons/material-symbols/download-rounded'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { useProfile } from '@/journey/profile'
import { profileOf } from '@/journey/profiles'
import { DialogoSucesso } from '../../design-system/componentes/assinaturas'
import { VisualizadorArquivo, type ArquivoVisualizado } from '../../design-system/componentes/documentos'
import { instituicaoDoTema } from '../../design-system/componentes/instituicao'
import { montarA4 } from '../../design-system/componentes/quadro-a4'
import { CabecalhoQuadro, CalendarioMes, DetalheAula, FolhaBaixarQuadro, FolhaCursosQuadro, GradeMesQuadro, GradeQuadro, GradeSemanaQuadro, MenuCursosQuadro, type AulaQuadro, type VisualizacaoQuadro } from '../../design-system/componentes/quadro-horarios'
import { BotaoSegmentado } from '../../design-system/componentes/selecao'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { abreviacoesDia, aulasDoDia, cursosQuadro, nomesDia, nomesMes, type VersaoQuadro } from './dados'
import { FaixaContexto } from '../faixa-contexto'
import { PaginaDesktop } from '../pagina-desktop'
// Quadro de horários (Figma ↳ Estudante › Quadro de horários, nó 96862:7667): quadro do dia (96862:7668; Unisenai
// 97574:95002), dia sem aula (7710) e sem matrícula (7755, só como estado de preview). Hoje é a data e a hora reais: a
// faixa mostra a semana do dia escolhido, a linha vermelha segue o relógio no dia de hoje e tocar noutro dia da faixa troca
// o dia (com aulas ou "Sem aula"). Tocar numa aula abre os detalhes; "Solicitar segunda chamada" leva a Requerimentos.
// A seta da data abre o calendário do mês (tocar no dia escolhe e fecha); "Cursos" filtra as aulas (sempre há um curso
// marcado); baixar abre "Baixar quadro de horário" e Salvar mostra o A4 (semanal ou mensal, montado com os dados do quadro)
// com baixar e "Enviar por e-mail", ambos com confirmação. Voltar sai pela direita para a Home.
const inicioDoDia = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const mesmoDia = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
const minutoAgora = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes() }
export default function QuadroHorarios() {
  const navegar = useNavegarComTransicao()
  const semMatricula = useScreenStatus() === 'sem-matricula'
  const versao: VersaoQuadro = instituicaoDoTema(profileOf(useProfile()).tema) === 'unisenai' ? 'unisenai' : 'principal'
  const cursos = cursosQuadro[versao]
  const [hoje] = useState(() => inicioDoDia(new Date()))
  const [data, setData] = useState(hoje)
  const [agora, setAgora] = useState(minutoAgora)
  const [aula, setAula] = useState<AulaQuadro>()
  const [aberto, setAberto] = useState(false)
  const [escolhidos, setEscolhidos] = useState<string[]>()
  const [folhaCursos, setFolhaCursos] = useState(false)
  const [folhaBaixar, setFolhaBaixar] = useState(false)
  const [expandido, setExpandido] = useState(false)
  const [mes, setMes] = useState(() => new Date(hoje.getFullYear(), hoje.getMonth(), 1))
  const [arquivo, setArquivo] = useState<ArquivoVisualizado>()
  const [aviso, setAviso] = useState<string>()
  useEffect(() => { const t = setInterval(() => setAgora(minutoAgora()), 30000); return () => clearInterval(t) }, [])
  const selecionados = (escolhidos ?? cursos.map((c) => c.id)).filter((id) => cursos.some((c) => c.id === id))
  const marcados = selecionados.length ? selecionados : cursos.slice(0, 1).map((c) => c.id)
  const doDia = (d: Date, ids = marcados) => aulasDoDia(versao, d.getDay()).filter((a) => ids.includes(a.curso))
  const domingo = new Date(data.getFullYear(), data.getMonth(), data.getDate() - data.getDay())
  const dias = Array.from({ length: 7 }, (_, i) => ({ data: new Date(domingo.getFullYear(), domingo.getMonth(), domingo.getDate() + i), abreviacao: abreviacoesDia[i] }))
  const titulo = `${nomesDia[data.getDay()]} ${data.getDate()} de ${nomesMes[data.getMonth()]}`
  const aulas = semMatricula ? [] : doDia(data)
  const voltar = () => navegar(rotasEstudante.inicio, 'sair')
  const abrir = (a: AulaQuadro) => { setAula(a); setAberto(true) }
  const alternarCalendario = () => { if (!expandido) setMes(new Date(data.getFullYear(), data.getMonth(), 1)); setExpandido(!expandido) }
  const salvar = (cursoId: string, visualizacao: VisualizacaoQuadro) => {
    const curso = cursos.find((c) => c.id === cursoId)
    const imagem = montarA4({ tipo: visualizacao === 'Mensal' ? 'mensal' : 'semanal', nome: 'Talya Fernandes', curso: curso?.titulo ?? '', unidade: 'Unidade Florianópolis', referencia: data, aulasDoDia: (i) => aulasDoDia(versao, i).filter((a) => a.curso === cursoId) })
    setFolhaBaixar(false)
    setArquivo({ titulo: 'Quadro de Horários', imagem, nomeDownload: `quadro-de-horarios-${visualizacao.toLowerCase()}.svg` })
  }
  // Desktop (app: schedule_screen com isXl): coluna de 900; embaixo do título as setas, o período (abre o calendário do mês),
  // Semana | Mês, Cursos (menu suspenso) e Baixar; semana inteira em 7 colunas ou o mês (só no Desktop); aula em diálogo
  const [visao, setVisao] = useState<'semana' | 'mes'>('semana')
  const [calendarioDesktop, setCalendarioDesktop] = useState(false)
  const sobreposicoes = <>
    <DetalheAula aula={aula} aberto={aberto} onFechar={() => setAberto(false)} onSegundaChamada={() => { setAberto(false); navegar(rotasEstudante.requerimentos, 'entrar') }} />
    <FolhaCursosQuadro aberto={folhaCursos} onFechar={() => setFolhaCursos(false)} cursos={cursos} selecionados={marcados} onChange={setEscolhidos} />
    <FolhaBaixarQuadro aberto={folhaBaixar} onFechar={() => setFolhaBaixar(false)} cursos={cursos} onSalvar={salvar} />
    <VisualizadorArquivo arquivo={arquivo} onFechar={() => setArquivo(undefined)} ajuste="contain" acao={{ rotulo: 'Enviar por e-mail', onClick: () => setAviso('Quadro de horário enviado por e-mail') }} aoBaixar={() => setAviso('Quadro de horário baixado')} />
    <DialogoSucesso aberto={!!aviso} onFechar={() => setAviso(undefined)} titulo={aviso ?? ''} />
  </>
  if (!modoMobile) {
    const mesAtual = new Date(data.getFullYear(), data.getMonth(), 1)
    const passo = (n: number) => setData(visao === 'semana' ? new Date(data.getFullYear(), data.getMonth(), data.getDate() + 7 * n) : new Date(data.getFullYear(), data.getMonth() + n, 1))
    const fim = dias[6].data
    const periodo = visao === 'semana'
      ? (dias[0].data.getMonth() === fim.getMonth() ? `${dias[0].data.getDate()} a ${fim.getDate()} de ${nomesMes[fim.getMonth()]} ${fim.getFullYear()}` : `${dias[0].data.getDate()} de ${nomesMes[dias[0].data.getMonth()]} a ${fim.getDate()} de ${nomesMes[fim.getMonth()]} ${fim.getFullYear()}`)
      : `${nomesMes[data.getMonth()]} ${data.getFullYear()}`
    const seta = 'grid size-8 place-items-center rounded-full text-[var(--edu-p-600)] hover:bg-[var(--edu-p-100)]'
    const barra = (
      <div aria-disabled={semMatricula || undefined} className={`flex flex-wrap items-center gap-3${semMatricula ? ' pointer-events-none opacity-50' : ''}`}>
        <button type="button" aria-label={visao === 'semana' ? 'Semana anterior' : 'Mês anterior'} onClick={() => passo(-1)} className={seta}><IconAnterior className="size-6" aria-hidden /></button>
        <button type="button" aria-label={visao === 'semana' ? 'Próxima semana' : 'Próximo mês'} onClick={() => passo(1)} className={seta}><IconProximo className="size-6" aria-hidden /></button>
        <button type="button" aria-expanded={calendarioDesktop} onClick={() => { setMes(mesAtual); setCalendarioDesktop(!calendarioDesktop) }} className="flex h-8 items-center gap-1 rounded-full border border-[#757687] bg-white pr-2 pl-3 text-sm leading-5 font-medium tracking-[0.1px] text-[#15161F] hover:bg-[#F2F4F6]">{periodo}<IconSetaBaixo className="size-5 text-[var(--edu-p-600)]" aria-hidden /></button>
        <BotaoSegmentado className="w-[240px]" pequeno rotulo="Visualização" segmentos={[{ id: 'semana', rotulo: 'Semana' }, { id: 'mes', rotulo: 'Mês' }]} valor={visao} onChange={(v) => setVisao(v as 'semana' | 'mes')} />
        <span className="flex-1" />
        <MenuCursosQuadro cursos={cursos} selecionados={marcados} onChange={setEscolhidos} />
        <button type="button" onClick={() => setFolhaBaixar(true)} className="flex h-8 items-center gap-1 rounded-full border border-[#757687] bg-white px-3 text-sm leading-5 font-medium tracking-[0.1px] text-[var(--edu-p-600)] hover:bg-[var(--edu-p-100)]"><IconBaixarArquivo className="size-[18px]" aria-hidden />Baixar</button>
      </div>
    )
    return <PaginaDesktop ativo="quadro" titulo="Quadro de horários" onVoltar={voltar} largura={900}>
      <FaixaContexto />
      {barra}
      {semMatricula
        ? <div className="flex flex-col items-center gap-3 px-8 py-10 text-center">
            <Ilustracao nome="vazio-calendario" className="h-[120px] w-auto" />
            <p className="text-sm leading-5 tracking-[0.25px] text-[#444655]">Nenhuma matrícula com status Matriculado/Regular disponível</p>
          </div>
        : <>
            {calendarioDesktop && <div className="w-[360px] rounded-2xl bg-white pb-3"><CalendarioMes mes={mes} selecionado={data} hoje={hoje} eventosDoDia={(d) => doDia(d).length} onMes={setMes} onSelecionar={(d) => { setData(d); setCalendarioDesktop(false) }} onFechar={() => setCalendarioDesktop(false)} /></div>}
            {visao === 'semana'
              ? <GradeSemanaQuadro dias={dias.map((d) => ({ data: d.data, aulas: doDia(d.data) }))} hoje={hoje} agora={agora} onAula={abrir} />
              : <GradeMesQuadro mes={mesAtual} hoje={hoje} aulasDoDia={(d) => doDia(d)} onDia={(d) => { setData(d); setVisao('semana') }} />}
          </>}
      {sobreposicoes}
    </PaginaDesktop>
  }
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-white">
      {semMatricula
        ? <>
            <CabecalhoQuadro onVoltar={voltar} dias={[]} semMatricula />
            <div className="flex flex-col items-center gap-3 px-8 pt-6 text-center">
              <Ilustracao nome="vazio-calendario" className="h-[120px] w-auto" />
              <p className="text-sm leading-5 tracking-[0.25px] text-[#8B8B97]">Nenhuma matrícula com status Matriculado/Regular disponível</p>
            </div>
          </>
        : <>
            <CabecalhoQuadro titulo={titulo} dias={dias} selecionado={data.getDay()} onSelecionar={(i) => setData(dias[i].data)} onVoltar={voltar} cursosTexto={versao === 'unisenai'}
              onCursos={() => setFolhaCursos(true)} onBaixar={() => setFolhaBaixar(true)} onExpandir={alternarCalendario}
              calendario={expandido ? <CalendarioMes mes={mes} selecionado={data} hoje={hoje} eventosDoDia={(d) => doDia(d).length} onMes={setMes} onSelecionar={(d) => { setData(d); setExpandido(false) }} onFechar={() => setExpandido(false)} /> : undefined} />
            <FaixaContexto />
            <GradeQuadro aulas={aulas} agora={mesmoDia(data, hoje) ? agora : undefined} onAula={abrir} />
          </>}
    </TelaMobile>
    {sobreposicoes}
  </>
}

