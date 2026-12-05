import { useEffect, useState } from 'react'
import { PageHeader, TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { useScreenStatus } from '@/hooks/use-screen-status'
import { useProfile } from '@/journey/profile'
import { profileOf } from '@/journey/profiles'
import { DialogoSucesso } from '../../design-system/componentes/assinaturas'
import { VisualizadorArquivo, type ArquivoVisualizado } from '../../design-system/componentes/documentos'
import { instituicaoDoTema } from '../../design-system/componentes/instituicao'
import { montarA4 } from '../../design-system/componentes/quadro-a4'
import { CabecalhoQuadro, CalendarioMes, DetalheAula, FolhaBaixarQuadro, FolhaCursosQuadro, GradeQuadro, type AulaQuadro, type VisualizacaoQuadro } from '../../design-system/componentes/quadro-horarios'
import { Ilustracao } from '../../design-system/ilustracoes/ilustracao'
import { rotasEstudante } from '../rotas-estudante'
import { useNavegarComTransicao } from '../transicao'
import { abreviacoesDia, aulasDoDia, cursosQuadro, nomesDia, nomesMes, type VersaoQuadro } from './dados'
import { FaixaContexto } from '../faixa-contexto'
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
  return <>
    {!modoMobile && <PageHeader title="Quadro de horários" />}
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
    <DetalheAula aula={aula} aberto={aberto} onFechar={() => setAberto(false)} onSegundaChamada={() => { setAberto(false); navegar(rotasEstudante.requerimentos, 'entrar') }} />
    <FolhaCursosQuadro aberto={folhaCursos} onFechar={() => setFolhaCursos(false)} cursos={cursos} selecionados={marcados} onChange={setEscolhidos} />
    <FolhaBaixarQuadro aberto={folhaBaixar} onFechar={() => setFolhaBaixar(false)} cursos={cursos} onSalvar={salvar} />
    <VisualizadorArquivo arquivo={arquivo} onFechar={() => setArquivo(undefined)} ajuste="contain" acao={{ rotulo: 'Enviar por e-mail', onClick: () => setAviso('Quadro de horário enviado por e-mail') }} aoBaixar={() => setAviso('Quadro de horário baixado')} />
    <DialogoSucesso aberto={!!aviso} onFechar={() => setAviso(undefined)} titulo={aviso ?? ''} />
  </>
}
