import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { TelaMobile } from '@/components/wf'
import { modoMobile } from '@/hooks/use-mobile'
import { BarraTopoApp } from '../../design-system/componentes/desempenho'
import { VisualizadorArquivo } from '../../design-system/componentes/documentos'
import { CartaoRespostaFeedback } from '../../design-system/componentes/pesquisas'
import resultados from '../../design-system/ilustracoes/img/pesquisas/resultados.svg'
import { rotasEstudante } from '../rotas-estudante'
import { PaginaDesktop } from '../pagina-desktop'
import { useNavegarComTransicao } from '../transicao'
import { pesquisas } from './dados'

// Resposta ao feedback (Figma ↳ Estudante › Pesquisas de satisfação, 7639): fundo #F2F4F6, barra branca com Voltar e o
// nome da pesquisa; um cartão por resposta da equipe, que abre e fecha na seta (o primeiro já vem aberto, como no
// Figma). O anexo "Resultados" abre o visualizador de arquivo (decisão do plano; no Figma a ligação ia para uma folha do
// Desempenho). O lorem ipsum virou texto de resposta plausível.
const respostas = [
  { id: 'andre', nome: 'André Henrique Carlos de Souza', data: '05/07/2025', texto: [
    'Olá! Obrigado por participar da pesquisa de satisfação SESI. Recebemos as suas respostas e, junto com as dos outros estudantes, elas mostraram que o atendimento da secretaria precisava de mais horários.',
    'A partir de agosto, a secretaria passa a atender das 7h às 20h, de segunda a sexta. Também vamos ampliar o acervo digital da biblioteca e reformar os laboratórios no próximo semestre. O resultado completo está no arquivo abaixo.',
  ], anexo: { nome: 'Resultados', tamanho: '100 KB' } },
  { id: 'luisa', nome: 'Luísa Fernandes de Moura', data: '02/07/2025', texto: [
    'Olá! Sua sugestão sobre a recepção foi encaminhada para a coordenação da unidade. Em breve teremos um novo canal de atendimento pelo Espaço do Estudante.',
  ] },
]

export default function RespostasFeedback() {
  const navegar = useNavegarComTransicao()
  const [params] = useSearchParams()
  const pesquisa = pesquisas.find((p) => p.id === params.get('pesquisa')) ?? pesquisas.find((p) => p.id === 'satisfacao-sesi')!
  const [abertos, setAbertos] = useState<string[]>(['andre'])
  const [arquivo, setArquivo] = useState(false)
  const alternar = (id: string) => setAbertos((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]))
  const voltar = () => navegar(rotasEstudante.pesquisas, 'sair')
  const lista = respostas.map((r) => <CartaoRespostaFeedback key={r.id} nome={r.nome} data={r.data} texto={r.texto} anexo={r.anexo}
    aberto={abertos.includes(r.id)} onAlternar={() => alternar(r.id)} onAnexo={() => setArquivo(true)} />)
  const visualizador = <VisualizadorArquivo arquivo={arquivo ? { titulo: 'Resultados', imagem: resultados, nomeDownload: 'Resultados.svg' } : undefined} onFechar={() => setArquivo(false)} ajuste="contain" />
  // Desktop (app: survey_feedback_screen, acordeão em 692)
  if (!modoMobile) return <PaginaDesktop ativo="pesquisas" titulo={pesquisa.titulo} onVoltar={voltar}>{lista}{visualizador}</PaginaDesktop>
  return <>
    <TelaMobile barraSuperior={false} semMargem alturaClassName="h-[720px]" conteudoClassName="bg-[#F2F4F6]">
      <BarraTopoApp titulo={pesquisa.titulo} cor="branca" onVoltar={voltar} />
      <div className="flex flex-col gap-4 p-4">{lista}</div>
    </TelaMobile>
    {visualizador}
  </>
}
