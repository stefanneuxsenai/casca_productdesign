import { useSyncExternalStore } from 'react'
import fotoMonitor from '../../design-system/ilustracoes/img/foto-estudante.png'
import type { AvisoMonitor, EstudanteAcompanhado } from '../../design-system/componentes/monitor'
// Dados fictícios do perfil Monitor (Figma ↳ Monitor): Felipe Araujo acompanha estudantes cotistas (Jovem Aprendiz) das turmas dele.
export const monitor = { nome: 'Felipe Araujo', email: 'felipe.araujo@sc.senai.br', foto: fotoMonitor }
export const avisosMonitor: AvisoMonitor[] = [
  { id: 'a1', texto: 'Você tem um novo aluno Jovem Aprendiz na turma T JOVE 2025/1' },
  { id: 'a2', texto: 'A ficha avaliativa de Larissa Enrico está disponível para preenchimento' },
  { id: 'a3', texto: 'Há uma ocorrência aguardando o seu registro de Carla Santana' },
  { id: 'a4', texto: 'O prazo da ficha avaliativa de Rafael Augusto Mendes termina em 3 dias' },
]
// Acompanhamento de cotista (Figma ↳ Monitor, seção "Acompanhamento de cotista"): cursos/turmas do Monitor, alunos de cada um, fichas e ocorrências.
export type CursoCotista = { id: string; nome: string; modalidade: string; empresa: string; turma: string }
export type FichaCotista = { id: string; titulo: string; periodo: string; preenchida: boolean }
export type MotivoOcorrencia = 'Atitude' | 'Aprendizagem' | 'Frequência'
export const motivosOcorrencia: MotivoOcorrencia[] = ['Atitude', 'Aprendizagem', 'Frequência']
/** Título da ocorrência na lista e no detalhe (Figma: o motivo "Atitude" aparece com a capacidade completa). */
export const tituloMotivo: Record<MotivoOcorrencia, string> = { Atitude: 'Atitude / Capacidade social, organizativa e metodológica', Aprendizagem: 'Aprendizagem', 'Frequência': 'Frequência' }
export type AnexoOcorrencia = { nome: string; tamanho: string }
export type OcorrenciaCotista = {
  id: string; motivo: MotivoOcorrencia; codigo: string
  /** Data e hora de criação, "dd/mm/aaaa às hh:mm". */
  criadaEm: string
  situacao: 'acompanhamento' | 'cancelada'
  descricao: string
  /** Acompanhamento pedagógico: um colaborador acompanha o caso e a ocorrência ganha uma segunda descrição. */
  acompanhamento: boolean; descricaoAcompanhamento: string
  /** Publicar a ocorrência no Espaço do Estudante. */
  publicar: boolean
  anexos: AnexoOcorrencia[]
  motivoCancelamento?: string
}
export type AlunoCotista = { id: string; curso: string; nome: string; matricula: string; fichas: FichaCotista[]; ocorrencias: OcorrenciaCotista[] }
export const cursosCotista: CursoCotista[] = [
  { id: 'processos-gestao', nome: 'Assistente em Processos de Gestão e Controle de Materiais', modalidade: 'Aprendizagem Industrial', empresa: 'Indústria Catarinense S.A.', turma: 'AI AIAC 2024/2 V1' },
  { id: 'servicos-alimentacao', nome: 'Assistente de Serviços de Alimentação', modalidade: 'Aprendizagem Industrial', empresa: 'Cozinha Industrial Sul Ltda.', turma: 'AI AIAC 2024/2 V1' },
]
const ficha = (id: string, versao: string, periodo: string, preenchida = false): FichaCotista => ({ id, titulo: `Ficha de Acompanhamento na Empresa - Jovem Aprendiz - ${versao}`, periodo, preenchida })
const descricoes: Record<MotivoOcorrencia, string> = {
  Atitude: 'O aprendiz demonstrou dificuldade de comunicação com a equipe durante a atividade em grupo e precisou ser orientado pelo supervisor.',
  Aprendizagem: 'O aprendiz teve dificuldade para aplicar os procedimentos de controle de estoque estudados em sala e pediu reforço dos conteúdos.',
  'Frequência': 'O aprendiz faltou a três dias de atividade na empresa na mesma semana, sem comunicar o monitor.',
}
const oc = (id: string, motivo: MotivoOcorrencia, criadaEm: string, extra: Partial<OcorrenciaCotista> = {}): OcorrenciaCotista =>
  ({ id, motivo, codigo: id.replace('o-', ''), criadaEm, situacao: 'acompanhamento', descricao: descricoes[motivo], acompanhamento: false, descricaoAcompanhamento: '', publicar: false, anexos: [], ...extra })
export const alunosCotista: AlunoCotista[] = [
  { id: 'anahi-taina', curso: 'processos-gestao', nome: 'Anahí Taina de Morais Lima', matricula: '2016590',
    fichas: [ficha('f-anahi-4', 'AI4.0', '21/10/2024 - 22/10/2024'), ficha('f-anahi-3', 'AI3.0', '09/09/2024 - 10/09/2024', true)],
    ocorrencias: [
      oc('o-692283', 'Atitude', '09/10/2024 às 14:46', { publicar: true, anexos: [{ nome: 'relatorio-ocorrencia.pdf', tamanho: '184 KB' }] }),
      oc('o-432679', 'Frequência', '15/10/2024 às 16:30', { acompanhamento: true, descricaoAcompanhamento: 'A coordenadora Marta Oliveira acompanha o caso e conversará com a empresa e com a família do aprendiz.', publicar: true }),
      oc('o-701145', 'Aprendizagem', '22/10/2024 às 09:12'),
    ] },
  { id: 'camila-nogueira', curso: 'processos-gestao', nome: 'Camila Nogueira Santos', matricula: '1028654', fichas: [ficha('f-camila-4', 'AI4.0', '21/10/2024 - 22/10/2024')], ocorrencias: [] },
  { id: 'rafael-augusto', curso: 'processos-gestao', nome: 'Rafael Augusto Mendes', matricula: '3456728',
    fichas: [ficha('f-rafael-4', 'AI4.0', '21/10/2024 - 22/10/2024')],
    ocorrencias: [
      oc('o-512208', 'Frequência', '03/10/2024 às 10:05'),
      oc('o-512844', 'Atitude', '10/10/2024 às 15:20'),
      oc('o-513090', 'Aprendizagem', '17/10/2024 às 11:40'),
    ] },
  { id: 'larissa-enrico', curso: 'servicos-alimentacao', nome: 'Larissa Enrico', matricula: '4021187', fichas: [ficha('f-larissa-4', 'AI4.0', '21/10/2024 - 22/10/2024')], ocorrencias: [] },
  { id: 'carla-santana', curso: 'servicos-alimentacao', nome: 'Carla Santana', matricula: '3987120', fichas: [ficha('f-carla-3', 'AI3.0', '09/09/2024 - 10/09/2024', true)],
    ocorrencias: [oc('o-698315', 'Frequência', '12/10/2024 às 08:55')] },
]
// Estado do protótipo (some ao recarregar a página): fichas preenchidas e ocorrências criadas, editadas ou canceladas. As telas assinam com useDadosMonitor().
const preenchidasAgora = new Set<string>()
const ocorrenciasPorAluno = new Map<string, OcorrenciaCotista[]>(alunosCotista.map((a) => [a.id, [...a.ocorrencias]]))
let proximoCodigo = 702000
const ouvintes = new Set<() => void>()
let versao = 0
const avisar = () => { versao += 1; ouvintes.forEach((o) => o()) }
export function useDadosMonitor() {
  return useSyncExternalStore((f) => (ouvintes.add(f), () => void ouvintes.delete(f)), () => versao)
}
export const fichaPreenchida = (f: FichaCotista) => f.preenchida || preenchidasAgora.has(f.id)
export const fichasPendentes = (a: AlunoCotista) => a.fichas.filter((f) => !fichaPreenchida(f)).length
export function marcarFichasPreenchidas(a: AlunoCotista) {
  a.fichas.forEach((f) => preenchidasAgora.add(f.id))
  avisar()
}
/** Todas as ocorrências do aluno (inclusive as canceladas). */
export const ocorrenciasDe = (alunoId: string) => ocorrenciasPorAluno.get(alunoId) ?? []
/** Ocorrências que contam nos contadores e nos filtros: as canceladas ficam só na lista "Canceladas". */
export const ocorrenciasAtivas = (alunoId: string) => ocorrenciasDe(alunoId).filter((o) => o.situacao !== 'cancelada')
export type DadosOcorrencia = Pick<OcorrenciaCotista, 'motivo' | 'descricao' | 'acompanhamento' | 'descricaoAcompanhamento' | 'publicar' | 'anexos'>
/** Cria a ocorrência (sem `id`) ou atualiza a existente; devolve o id. */
export function salvarOcorrencia(alunoId: string, dados: DadosOcorrencia, id?: string) {
  const lista = ocorrenciasDe(alunoId)
  const existente = lista.find((o) => o.id === id)
  if (existente) Object.assign(existente, dados)
  else {
    const n = proximoCodigo++
    const agora = new Date()
    const z = (v: number) => String(v).padStart(2, '0')
    const criada: OcorrenciaCotista = { id: `o-${n}`, codigo: String(n), criadaEm: `${z(agora.getDate())}/${z(agora.getMonth() + 1)}/${agora.getFullYear()} às ${z(agora.getHours())}:${z(agora.getMinutes())}`, situacao: 'acompanhamento', ...dados }
    ocorrenciasPorAluno.set(alunoId, [criada, ...lista])
    id = criada.id
  }
  avisar()
  return id as string
}
export function cancelarOcorrencia(alunoId: string, id: string, motivoCancelamento: string) {
  const o = ocorrenciasDe(alunoId).find((x) => x.id === id)
  if (o) { o.situacao = 'cancelada'; o.motivoCancelamento = motivoCancelamento; avisar() }
}const corFicha = '#BB6401'
const corOcorrencia = '#D41F1F'
// Três primeiros estudantes do bloco "Acompanhamento" da Home (Larissa e Rafael com ficha pendente, Carla com ocorrência)
export const estudantesAcompanhamentoHome: EstudanteAcompanhado[] = [
  { id: 'larissa-enrico', nome: 'Larissa Enrico', situacao: '1 Ficha avaliativa pendente', cor: corFicha },
  { id: 'rafael-augusto', nome: 'Rafael Augusto Mendes', situacao: '1 Ficha avaliativa pendente', cor: corFicha },
  { id: 'carla-santana', nome: 'Carla Santana', situacao: '1 Ocorrência pendente', cor: corOcorrencia },
]
