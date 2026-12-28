import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { BarraPesquisa, ConclusaoPesquisa } from '../../design-system/componentes/pesquisas'
import { CampoFicha, CartaoAlunoFicha, PerguntaEscalaFicha } from '../../design-system/componentes/monitor'
import { rotasEstudante } from '../rotas-estudante'
import { TelaMonitor } from './acompanhamento'
import { alunosCotista, cursosCotista, fichasPendentes, marcarFichasPreenchidas } from './dados'
// Responder fichas avaliativas (Figma ↳ Monitor, "Acompanhamento de cotista › Fichas Avaliativas", quadros "Respostas 1" e "Respostas 2" e "Respostas Feedback"):
// o Monitor avalia, um aluno por vez, os alunos do curso que têm ficha pendente (botão "Responder Fichas Avaliativas" do filtro de fichas).
//   Passo 1 "Atividades Desenvolvidas e Atitudes Demonstradas": setor de atuação e 5 perguntas com a escala de 4 emojis (barra em 25%).
//   Passo 2 "Perguntas Complementares": 3 respostas de texto (barra em 75%). Enviar conclui a ficha do aluno (passa a "Preenchido" na lista e no detalhe).
//   Conclusão: "Ficha avaliativa concluída!" com o aluno, a data e a hora; "Continuar avaliações" abre o próximo aluno da fila e "Sair" volta à lista de alunos.
// O contador "1/2" do cartão do aluno é a posição dele na fila. Cada passo só libera o Próximo com tudo respondido. Dados fictícios.
const atividades = [
  'Cumpre e registra a jornada de trabalho/aprendizagem conforme contrato de trabalho e legislação, informando seu superior em casos de eventuais atrasos, faltas ou outras situações pontuais.',
  'Cumpre as normas de saúde e segurança.',
  'Apresenta comportamento coerente com as diretrizes da empresa, respeitando os demais colaboradores.',
  'Interage com os demais colaboradores para execução de trabalhos em equipe.',
  'Participa da resolução de problemas propondo soluções, aplicando as capacidades técnicas desenvolvidas no curso.',
]
const complementares = [
  'Descreva as principais atividades realizadas pelo aprendiz no período:',
  'Descreva as oportunidades de melhoria do aprendiz com relação desempenho de suas funções e atitudes:',
  'Descreva os pontos fortes do aprendiz com relação ao desempenho de suas funções e atitudes:',
]
const vazia = () => ({ setor: '', notas: {} as Record<number, number>, textos: ['', '', ''] })
const z = (n: number) => String(n).padStart(2, '0')
export default function FichaAvaliativa() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const curso = cursosCotista.find((c) => c.id === params.get('curso')) ?? cursosCotista[0]
  // A fila é fixada ao abrir: os alunos do curso com ficha pendente (assim ela não encolhe quando uma ficha é concluída)
  const [fila] = useState(() => alunosCotista.filter((a) => a.curso === curso.id && fichasPendentes(a) > 0))
  const [i, setI] = useState(0)
  const [passo, setPasso] = useState<1 | 2 | 'fim'>(1)
  const [resp, setResp] = useState(vazia)
  const [concluidaEm, setConcluidaEm] = useState(() => new Date())
  const topo = useRef<HTMLDivElement>(null)
  useEffect(() => { // cada passo começa do topo
    for (let e = topo.current?.parentElement; e; e = e.parentElement) if (e.scrollHeight > e.clientHeight && /(auto|scroll)/.test(getComputedStyle(e).overflowY)) { e.scrollTop = 0; break }
  }, [i, passo])
  const aluno = fila[i]
  const voltarLista = () => navigate(`${rotasEstudante.acompanhamentoAlunos}?curso=${curso.id}&filtro=fichas`, { replace: true })
  if (!aluno) return <TelaMonitor titulo="Fichas Avaliativas" onVoltar={voltarLista}>
    <p className="mx-4 rounded-xl bg-white p-6 text-center text-sm leading-5 text-[#8B8B97]">Nenhuma ficha avaliativa pendente neste curso.</p>
    <div className="px-4"><Button size="lg" className="w-full rounded-full" onClick={voltarLista}>Voltar à lista de alunos</Button></div>
  </TelaMonitor>
  if (passo === 'fim') return <TelaMonitor titulo="Fichas Avaliativas" fundo="branco">
    <div ref={topo} />
    <ConclusaoPesquisa titulo="Ficha avaliativa concluída!" texto="Sua avaliação foi enviada!" resumo={aluno.nome}
      linhas={[['Data', `${z(concluidaEm.getDate())}/${z(concluidaEm.getMonth() + 1)}/${concluidaEm.getFullYear()}`], ['Hora', `${z(concluidaEm.getHours())}:${z(concluidaEm.getMinutes())} horas`]]}
      acaoPrimaria={i < fila.length - 1 ? { rotulo: 'Continuar avaliações', onClick: () => { setI(i + 1); setResp(vazia()); setPasso(1) } } : undefined}
      onSair={voltarLista} />
  </TelaMonitor>
  const completo1 = resp.setor.trim() !== '' && atividades.every((_, k) => resp.notas[k] !== undefined)
  const completo2 = resp.textos.every((t) => t.trim() !== '')
  const enviar = () => { marcarFichasPreenchidas(aluno); setConcluidaEm(new Date()); setPasso('fim') }
  return <TelaMonitor titulo="Fichas Avaliativas" fundo="branco" onVoltar={voltarLista} rodapePlano
    rodape={<BarraPesquisa progresso={passo === 1 ? 25 : 75} onAnterior={passo === 2 ? () => setPasso(1) : undefined} proximoDesativado={passo === 1 ? !completo1 : !completo2} onProximo={passo === 1 ? () => setPasso(2) : enviar} />}>
    <div ref={topo} className="flex flex-col gap-4 px-4 py-3 pb-6">
      <h2 className="text-[22px] leading-7 font-bold text-[#15161F]">{passo === 1 ? 'Atividades Desenvolvidas e Atitudes Demonstradas' : 'Perguntas Complementares'}</h2>
      <CartaoAlunoFicha nome={aluno.nome} matricula={aluno.matricula} posicao={`${i + 1}/${fila.length}`} />
      {passo === 1 && <>
        <CampoFicha negrito pergunta="Indique o setor de atuação" altura={56} valor={resp.setor} onChange={(v) => setResp((r) => ({ ...r, setor: v }))} />
        {atividades.map((q, k) => <PerguntaEscalaFicha key={k} pergunta={q} valor={resp.notas[k]} onChange={(v) => setResp((r) => ({ ...r, notas: { ...r.notas, [k]: v } }))} />)}
      </>}
      {passo === 2 && complementares.map((q, k) => <CampoFicha key={k} pergunta={q} valor={resp.textos[k]} onChange={(v) => setResp((r) => ({ ...r, textos: r.textos.map((t, n) => (n === k ? v : t)) }))} />)}
    </div>
  </TelaMonitor>
}
